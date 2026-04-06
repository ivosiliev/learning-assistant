import { Router, type IRouter } from "express";
import { db, testSessionsTable, testQuestionsTable } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import { eq, and } from "drizzle-orm";
import { checkTestLimit, incrementTestCount } from "./subscription";
import { awardCoins } from "./coins";

const router: IRouter = Router();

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

  const prompt = `Ти си специалист по образование в България. Генерирай ТОЧНО ${questionCount} тестови въпроса за учебен тест.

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
3. Език: ясен, разбираем за ученик от ${grade}. клас (не използвай сложна терминология за малки класове)
4. САМО кирилица и книжовен български език
5. Математика: всяка задача да има ЕДНОЗНАЧЕН числов или текстов отговор
6. Не включвай спорно, неточно или измислено съдържание
7. Ако темата е твърде обща, фокусирай се върху ключовите понятия

${typeInstructions}

За ВСЕКИ въпрос задължително включи:
• explanation: кратко обяснение защо отговорът е верен (1–2 изречения, написани за ученик от ${grade}. клас)
• skill: конкретното умение/знание, което се проверява (например: "Умножение на двуцифрени числа", "Видове изречения", "Части на растението")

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

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 6000,
    messages: [
      {
        role: "system",
        content: "Ти генерираш учебни тестови въпроси за български ученици 1–7 клас. Отговаряш САМО с валиден JSON масив. Никакъв друг текст извън JSON.",
      },
      { role: "user", content: prompt },
    ],
    stream: false,
  });

  const content = response.choices[0]?.message?.content ?? "[]";
  const match = content.match(/\[[\s\S]*\]/);
  if (!match) return [];
  try {
    const questions = JSON.parse(match[0]);
    return questions
      .filter((q: any) => q.question?.trim() && q.correctAnswer?.trim())
      .slice(0, questionCount);
  } catch {
    return [];
  }
}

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
– 1 точка: отговорът е по същество верен (допустими малки правописни грешки или различна, но правилна формулировка)
– 0 точки: отговорът е грешен, непълен или без смисъл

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

    const questions = await generateQuestions(grade, subject, topic, questionCount, difficulty, questionType);

    if (questions.length === 0) {
      res.status(500).json({ error: "Не успя да генерира въпроси. Моля, опитайте с друга тема." });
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
    res.status(500).json({ error: "Грешка при генериране на теста" });
  }
});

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
  const updatedQuestions = [];

  for (const question of questions) {
    const userAnswerObj = body.answers.find(a => a.questionId === question.id);
    const userAnswer = userAnswerObj?.answer ?? "";
    totalMaxPoints += 1;

    let pointsEarned = 0;
    let feedback = "";
    let isCorrect = false;

    if (!userAnswer.trim()) {
      feedback = "Не е даден отговор.";
    } else if (question.questionType === "multiple_choice" || question.questionType === "true_false") {
      isCorrect = userAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
      pointsEarned = isCorrect ? 1 : 0;
      feedback = isCorrect ? "Верен отговор!" : `Грешен. Верният отговор е: ${question.correctAnswer}`;
    } else if (question.questionType === "short_answer") {
      const result = await gradeShortAnswer(question.question, question.correctAnswer, userAnswer, grade);
      pointsEarned = result.score;
      feedback = result.feedback;
      isCorrect = result.score === 1;
    }

    totalPoints += pointsEarned;

    await db.update(testQuestionsTable)
      .set({ userAnswer, isCorrect, feedback, pointsEarned })
      .where(eq(testQuestionsTable.id, question.id));

    updatedQuestions.push({ ...question, userAnswer, isCorrect, feedback, pointsEarned });
  }

  const scorePercent = totalMaxPoints > 0 ? Math.round((totalPoints / totalMaxPoints) * 100) : 0;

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
    totalPoints,
    totalMaxPoints,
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
