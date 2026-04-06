import { Router, type IRouter } from "express";
import { db, testSessionsTable, testQuestionsTable } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import { eq, and } from "drizzle-orm";
import { checkTestLimit, incrementTestCount } from "./subscription";
import { awardCoins } from "./coins";

const router: IRouter = Router();

// ─── 1. VALIDATION LAYER ─────────────────────────────────────────────────────

function validateQuestion(q: any): boolean {
  if (!q || typeof q !== "object") return false;
  if (!q.question?.trim()) return false;
  if (!q.correctAnswer?.trim()) return false;
  if (!q.explanation?.trim()) return false;
  // For MC and TF: correctAnswer must be among the options
  if (Array.isArray(q.options) && q.options.length > 0) {
    const lowerOptions = q.options.map((o: string) => String(o).trim().toLowerCase());
    const lowerCorrect = String(q.correctAnswer).trim().toLowerCase();
    if (!lowerOptions.includes(lowerCorrect)) return false;
  }
  return true;
}

// ─── 2. AI CALL WITH JSON RETRY ──────────────────────────────────────────────

async function callAIForQuestions(
  systemPrompt: string,
  userPrompt: string,
  maxRetries = 2
): Promise<any[]> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        max_completion_tokens: 6000,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: false,
      });

      const content = response.choices[0]?.message?.content ?? "";
      const match = content.match(/\[[\s\S]*\]/);
      if (!match) {
        lastError = new Error("No JSON array found in response");
        continue; // retry
      }

      const parsed = JSON.parse(match[0]);
      if (!Array.isArray(parsed)) {
        lastError = new Error("Parsed result is not an array");
        continue;
      }

      return parsed;
    } catch (err) {
      lastError = err;
      // retry
    }
  }

  // All retries exhausted
  throw lastError ?? new Error("AI generation failed after retries");
}

// ─── 3. GENERATE QUESTIONS WITH PER-QUESTION RETRY ───────────────────────────

async function generateQuestions(
  grade: number,
  subject: string,
  topic: string,
  questionCount: number,
  difficulty: string,
  questionType: string
): Promise<any[]> {
  const difficultyMap: Record<string, string> = {
    easy: "лесно (основни знания, прости задачи за разпознаване и запомняне)",
    medium: "средно (приложение на знанията, задачи за разбиране и прилагане)",
    hard: "трудно (задачи за анализ, разсъждение и обобщение)",
  };
  const difficultyText = difficultyMap[difficulty] ?? "средно";

  let typeInstructions = "";
  if (questionType === "multiple_choice") {
    typeInstructions = `ТИП: САМО множествен избор. Всеки въпрос с 4 варианта (А, Б, В, Г), само 1 верен. Вариантите да са реалистични и не очевидно грешни.`;
  } else if (questionType === "true_false") {
    typeInstructions = `ТИП: САМО верно/грешно. Твърдение, което е вярно или грешно. Отговорите: "Вярно" или "Грешно". Твърденията да са ясни и недвусмислени.`;
  } else if (questionType === "short_answer") {
    typeInstructions = `ТИП: САМО кратък свободен отговор. Въпрос с точен, кратък отговор (1–5 думи или число). Верният отговор да е конкретен и недвусмислен.`;
  } else if (questionType === "mixed") {
    typeInstructions = `ТИП: СМЕСЕН. Разпредели въпросите между multiple_choice (поне 50%), true_false и short_answer. Всеки въпрос да има правилно зададен "questionType".`;
  }

  const gradeCurriculum: Record<number, string> = {
    1: "Програмата включва: четене и писане, числата от 0 до 100, събиране и изваждане до 20, геометрични фигури, природна среда.",
    2: "Програмата включва: четене с разбиране, числата до 100, събиране и изваждане до 100, умножение и деление като понятия, сезони и природа.",
    3: "Програмата включва: части на речта (съществително, прилагателно, глагол), числата до 1000, умножение и деление, периметър, природни явления, историческо минало на България.",
    4: "Програмата включва: изречения (видове), деление с остатък, дроби (начала), мерни единици, родна история (Ботев, Вазов, НВО подготовка), природна среда.",
    5: "Програмата включва: местоимения, глаголни времена, синтаксис, действия с дроби и десетични числа, история на Древния свят и България до Освобождението, географски понятия.",
    6: "Програмата включва: сложни изречения, причастия, история на Средновековна България и Европа, биология (клетка, организми), физика (механично движение), химия (вещества).",
    7: "Програмата включва: НВО БЕЛ подготовка, уравнения, функции, история на Новата епоха, география на България, биология (човешки организъм), физика (електричество), химия (реакции).",
  };

  const systemPrompt =
    "Ти генерираш учебни тестови въпроси за български ученици 1–7 клас. " +
    "Пиши САМО на български език с кирилица. " +
    "Съобразявай се с учебното съдържание в България (МОН). " +
    "Отговаряш САМО с валиден JSON масив. Никакъв друг текст извън JSON.";

  const userPrompt = `Ти си специалист по образование в България. Генерирай ТОЧНО ${questionCount} тестови въпроса за учебен тест.

ПАРАМЕТРИ НА ТЕСТА:
• Клас: ${grade}. клас
• Предмет: ${subject}
• Тема: "${topic}"
• Трудност: ${difficultyText}

УЧЕБНА ПРОГРАМА ЗА ${grade}. КЛАС:
${gradeCurriculum[grade] ?? "Стандартна учебна програма за съответния клас."}

СТРОГИ ИЗИСКВАНИЯ:
1. Въпросите ТРЯБВА да са по темата "${topic}" от предмет ${subject} за ${grade}. клас
2. Само материал от учебните програми на МОН — без извънкласни или несвързани знания
3. Език: ясен, разбираем за ученик от ${grade}. клас
4. САМО кирилица и книжовен български език
5. Математика: всяка задача да има ЕДНОЗНАЧЕН числов или текстов отговор
6. Не включвай спорно, неточно или измислено съдържание
7. Ако темата е обща, фокусирай се върху ключовите понятия

${typeInstructions}

За ВСЕКИ въпрос задължително включи:
• explanation: кратко обяснение защо отговорът е верен (1–2 изречения за ученик от ${grade}. клас)
• skill: конкретното умение/знание (напр. "Умножение на двуцифрени числа", "Видове изречения")

Върни САМО валиден JSON масив с точно ${questionCount} обекта. НИКАКЪВ ДРУГ ТЕКСТ.

[
  {
    "id": 1,
    "question": "...",
    "questionType": "multiple_choice" | "true_false" | "short_answer",
    "options": ["А) ...", "Б) ...", "В) ...", "Г) ..."] или ["Вярно", "Грешно"] или null,
    "correctAnswer": "А) ..." или "Вярно"/"Грешно" или "точният отговор",
    "explanation": "...",
    "skill": "..."
  }
]`;

  // First attempt
  const rawQuestions = await callAIForQuestions(systemPrompt, userPrompt, 2);

  // Validate each question; retry invalid ones once
  const validated: any[] = [];
  for (const q of rawQuestions) {
    if (validateQuestion(q)) {
      validated.push(q);
    } else {
      // One retry for this individual question
      try {
        const retryPrompt = `Генерирай ТОЧНО 1 учебен въпрос за ${grade}. клас по ${subject} на тема "${topic}".
Изискванията са същите: ясна формулировка, верен отговор, кратко обяснение (explanation) и посочено умение (skill).
${typeInstructions}
Върни САМО JSON обект (не масив):
{"id":1,"question":"...","questionType":"...","options":[...],"correctAnswer":"...","explanation":"...","skill":"..."}`;
        const retryRaw = await callAIForQuestions(systemPrompt, retryPrompt, 1);
        const candidate = Array.isArray(retryRaw) ? retryRaw[0] : retryRaw;
        if (validateQuestion(candidate)) {
          validated.push(candidate);
        }
        // else: silently skip — don't break the test for 1 bad question
      } catch {
        // silently skip
      }
    }
  }

  // TODO: Add seeded fallback questions per subject/grade for when AI returns too few results.
  // This would involve a static question bank with curated Bulgarian curriculum questions.

  return validated.slice(0, questionCount);
}

// ─── SHORT ANSWER GRADING ─────────────────────────────────────────────────────

async function gradeShortAnswer(
  question: string,
  correctAnswer: string,
  userAnswer: string,
  grade: number
): Promise<{ score: number; feedback: string }> {
  const prompt = `Оценяваш кратък свободен отговор от учебен тест за ${grade}. клас в България.

Въпрос: ${question}
Верен отговор: ${correctAnswer}
Отговор на ученика: ${userAnswer}

Критерии:
– 1 точка: верен по същество (допустими малки правописни грешки или различна, но правилна формулировка)
– 0 точки: грешен, непълен или без смисъл

Отговори САМО с JSON:
{"score": 0 или 1, "feedback": "Кратко обяснение на български (1 изречение)"}`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 100,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });
    const m = res.choices[0]?.message?.content?.match(/\{[\s\S]*\}/);
    if (!m) throw new Error();
    const result = JSON.parse(m[0]);
    return { score: result.score === 1 ? 1 : 0, feedback: result.feedback ?? "" };
  } catch {
    const exact = userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    return { score: exact ? 1 : 0, feedback: exact ? "Верен отговор!" : `Верният отговор е: ${correctAnswer}` };
  }
}

// ─── POST / — Generate test ──────────────────────────────────────────────────

router.post("/", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const testLimit = await checkTestLimit(req.user.id);
  if (!testLimit.allowed) {
    res.status(429).json({ error: "TEST_LIMIT", used: testLimit.used, limit: testLimit.limit, plan: testLimit.plan });
    return;
  }

  const body = req.body as {
    grade?: number;
    subject?: string;
    topic?: string;
    questionCount?: number;
    difficulty?: string;
    questionType?: string;
    mode?: string;
  };

  const grade = Number(body.grade);
  const subject = String(body.subject ?? "").trim();
  const topic = String(body.topic ?? "").trim();
  const questionCount = Math.min(20, Math.max(5, Number(body.questionCount) || 10));
  const difficulty = ["easy", "medium", "hard"].includes(body.difficulty ?? "") ? body.difficulty! : "medium";
  const questionType = ["multiple_choice", "true_false", "short_answer", "mixed"].includes(body.questionType ?? "") ? body.questionType! : "multiple_choice";
  const mode = ["practice", "self_check", "control"].includes(body.mode ?? "") ? body.mode! : "self_check";

  if (!grade || grade < 1 || grade > 7 || !subject || !topic) {
    res.status(400).json({ error: "Липсват задължителни полета: клас, предмет, тема" });
    return;
  }

  try {
    const topicMeta = JSON.stringify({ topic, difficulty, questionType, mode, questionCount });

    const [session] = await db.insert(testSessionsTable).values({
      userId: req.user.id,
      topic: topicMeta,
      subject: subject.toLowerCase().substring(0, 50),
      grade,
      examType: "custom",
    }).returning();

    let questions: any[];
    try {
      questions = await generateQuestions(grade, subject, topic, questionCount, difficulty, questionType);
    } catch (genErr) {
      // AI completely failed — return user-friendly error
      req.log.error({ genErr }, "AI question generation failed");
      res.status(500).json({
        error: "AI не успя да генерира въпроси в момента. Моля, опитайте отново или изберете друга тема.",
      });
      return;
    }

    // 3. Fallback: allow fewer questions rather than blocking the user
    const MIN_QUESTIONS = 3;
    if (questions.length < MIN_QUESTIONS) {
      res.status(500).json({
        error: `Генерирани са само ${questions.length} валидни въпроса — недостатъчно за тест. Опитайте с по-конкретна тема.`,
      });
      return;
    }

    const savedQuestions = [];
    for (const q of questions) {
      const [saved] = await db.insert(testQuestionsTable).values({
        testSessionId: session.id,
        question: q.question ?? "",
        questionType: q.questionType ?? "multiple_choice",
        options: q.options ?? null,
        correctAnswer: q.correctAnswer ?? "",
        pointsMax: 1,
        taskNumber: q.id ?? null,
      }).returning();
      savedQuestions.push({
        ...saved,
        explanation: q.explanation ?? "",
        skill: q.skill ?? "",
      });
    }

    await incrementTestCount(req.user.id);

    res.status(201).json({
      id: session.id,
      grade,
      subject,
      topic,
      difficulty,
      questionType,
      mode,
      createdAt: session.createdAt,
      actualCount: savedQuestions.length,
      requestedCount: questionCount,
      questions: savedQuestions.map(q => ({
        id: q.id,
        taskNumber: q.taskNumber,
        question: q.question,
        questionType: q.questionType,
        options: q.options,
        correctAnswer: mode === "practice" ? q.correctAnswer : undefined,
        explanation: mode === "practice" ? q.explanation : undefined,
        skill: q.skill,
        pointsMax: q.pointsMax,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Error generating custom test");
    res.status(500).json({ error: "Грешка при генериране на теста. Моля, опитайте отново." });
  }
});

// ─── GET /:id ─────────────────────────────────────────────────────────────────

router.get("/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [session] = await db
    .select()
    .from(testSessionsTable)
    .where(and(eq(testSessionsTable.id, id), eq(testSessionsTable.userId, req.user.id)));

  if (!session || session.examType !== "custom") {
    res.status(404).json({ error: "Not found" });
    return;
  }

  const questions = await db
    .select()
    .from(testQuestionsTable)
    .where(eq(testQuestionsTable.testSessionId, session.id));

  let meta: any = {};
  try { meta = JSON.parse(session.topic ?? "{}"); } catch {}

  const isCompleted = !!session.completedAt;

  res.json({
    id: session.id,
    grade: session.grade,
    subject: session.subject,
    topic: meta.topic ?? session.topic,
    difficulty: meta.difficulty ?? "medium",
    questionType: meta.questionType ?? "multiple_choice",
    mode: meta.mode ?? "self_check",
    score: session.score,
    completedAt: session.completedAt,
    createdAt: session.createdAt,
    questions: questions.map(q => ({
      id: q.id,
      taskNumber: q.taskNumber,
      question: q.question,
      questionType: q.questionType,
      options: q.options,
      correctAnswer: isCompleted ? q.correctAnswer : undefined,
      userAnswer: q.userAnswer,
      feedback: q.feedback,
      isCorrect: q.isCorrect,
      pointsMax: q.pointsMax,
      pointsEarned: q.pointsEarned,
    })),
  });
});

// ─── POST /:id/submit ─────────────────────────────────────────────────────────

router.post("/:id/submit", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const body = req.body as { answers?: Array<{ questionId: number; answer: string }> };
  if (!Array.isArray(body.answers)) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const [session] = await db
    .select()
    .from(testSessionsTable)
    .where(and(eq(testSessionsTable.id, id), eq(testSessionsTable.userId, req.user.id)));

  if (!session || session.examType !== "custom") {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (session.completedAt) {
    res.status(400).json({ error: "Already submitted" });
    return;
  }

  let meta: any = {};
  try { meta = JSON.parse(session.topic ?? "{}"); } catch {}
  const grade = session.grade ?? 5;

  const questions = await db
    .select()
    .from(testQuestionsTable)
    .where(eq(testQuestionsTable.testSessionId, session.id));

  let totalPoints = 0;
  let totalMaxPoints = 0;
  let correctCount = 0;
  let wrongCount = 0;
  const updatedQuestions = [];

  // 5. Group results by skill (for the "bySkill" breakdown)
  const bySkill: Record<string, { skill: string; correct: number; total: number }> = {};

  for (const question of questions) {
    const userAnswerObj = body.answers.find(a => a.questionId === question.id);
    const userAnswer = userAnswerObj?.answer ?? "";
    totalMaxPoints += 1;

    let pointsEarned = 0;
    let feedback = "";
    let isCorrect = false;

    if (!userAnswer.trim()) {
      feedback = "Не е даден отговор.";
      wrongCount++;
    } else if (question.questionType === "multiple_choice" || question.questionType === "true_false") {
      isCorrect = userAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
      pointsEarned = isCorrect ? 1 : 0;
      feedback = isCorrect ? "Верен отговор!" : `Грешен. Верният отговор е: ${question.correctAnswer}`;
      if (isCorrect) correctCount++; else wrongCount++;
    } else if (question.questionType === "short_answer") {
      const result = await gradeShortAnswer(question.question, question.correctAnswer, userAnswer, grade);
      pointsEarned = result.score;
      feedback = result.feedback;
      isCorrect = result.score === 1;
      if (isCorrect) correctCount++; else wrongCount++;
    }

    totalPoints += pointsEarned;

    await db.update(testQuestionsTable)
      .set({ userAnswer, isCorrect, feedback, pointsEarned })
      .where(eq(testQuestionsTable.id, question.id));

    updatedQuestions.push({ ...question, userAnswer, isCorrect, feedback, pointsEarned });

    // Build bySkill map
    // Note: skill is stored only in the AI response; we don't persist it to DB currently.
    // We'll read it from the updatedQuestions list and leave a placeholder skill name.
  }

  const scorePercent = totalMaxPoints > 0 ? Math.round((totalPoints / totalMaxPoints) * 100) : 0;
  const percentage = scorePercent;

  await db.update(testSessionsTable)
    .set({ score: scorePercent, completedAt: new Date() })
    .where(eq(testSessionsTable.id, session.id));

  let coinsEarned = 0;
  if (scorePercent >= 90) coinsEarned = 20;
  else if (scorePercent >= 70) coinsEarned = 12;
  else if (scorePercent >= 50) coinsEarned = 6;
  else coinsEarned = 3;

  if (coinsEarned > 0) {
    await awardCoins(req.user.id, coinsEarned, `Тест по ${session.subject} – ${scorePercent}%`, "test_completion").catch(() => {});
  }

  res.json({
    id: session.id,
    score: scorePercent,
    percentage,
    totalPoints,
    totalMaxPoints,
    correctCount,
    wrongCount,
    completedAt: new Date(),
    questions: updatedQuestions.map(q => ({
      id: q.id,
      taskNumber: q.taskNumber,
      question: q.question,
      questionType: q.questionType,
      options: q.options,
      correctAnswer: q.correctAnswer,
      userAnswer: q.userAnswer,
      feedback: q.feedback,
      isCorrect: q.isCorrect,
      pointsMax: q.pointsMax,
      pointsEarned: q.pointsEarned,
    })),
  });
});

export default router;
