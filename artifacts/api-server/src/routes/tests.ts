import { Router, type IRouter } from "express";
import { db, testSessionsTable, testQuestionsTable } from "@workspace/db";
import { CreateTestBody, SubmitTestBody, GetTestParams, SubmitTestParams } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";
import { eq, and, desc } from "drizzle-orm";
import { checkTestLimit, incrementTestCount } from "./subscription";
import { awardCoins } from "./coins";

const router: IRouter = Router();

function buildTestSystemPrompt(
  subject: string | null | undefined,
  grade: number | null | undefined,
  difficulty: string | null | undefined,
  isNEA: boolean | null | undefined,
): string {
  const gradeText = grade ? `for a grade ${grade} student (approximately age ${grade + 5}-${grade + 6})` : "for a student";
  const subjectText = subject && subject !== "general" ? `The subject is ${subject}.` : "";

  const difficultyMap: Record<string, string> = {
    easy: `
DIFFICULTY LEVEL: EASY
- Use basic, foundational questions that test recall and simple understanding.
- Vocabulary and concepts should be at or below the student's grade level.
- Multiple choice distractors should be clearly different from the correct answer.
- Avoid multi-step problems. Focus on one concept per question.
- Short answer questions should have simple, one-word or one-number answers.`,
    medium: `
DIFFICULTY LEVEL: MEDIUM
- Use a balanced mix of recall, comprehension, and simple application questions.
- Questions should be at the student's expected grade level.
- Multiple choice distractors should be plausible but distinguishable with solid understanding.
- Include some two-step problems that combine related concepts.`,
    hard: `
DIFFICULTY LEVEL: HARD
- Use challenging questions that test deep understanding, analysis, and application.
- Include multi-step problems that require combining multiple concepts.
- Multiple choice distractors should be very plausible — designed to catch common advanced mistakes.
- Include questions that require reasoning, not just memorization.
- Short answer questions may require brief explanations or multi-part answers.`,
    exam: `
DIFFICULTY LEVEL: EXAM (standardized test level)
- Questions should match the rigor of official standardized exams and national assessments.
- Use the exact format, style, and difficulty of real examination questions.
- Include complex multi-step problems, analytical questions, and application-based scenarios.
- All 4 multiple choice options must be extremely plausible — only deep knowledge reveals the correct one.
- Questions should test higher-order thinking: analysis, synthesis, evaluation.
- Time-appropriate: each question should be solvable in 2-3 minutes by a well-prepared student.`,
  };

  const difficultyText = difficultyMap[difficulty ?? "medium"] ?? difficultyMap.medium;

  const neaText = isNEA && grade && [4, 7, 10, 12].includes(grade) ? `

CRITICAL INSTRUCTION — НВО / ДЗИ EXAM SIMULATION MODE:
You are generating ACTUAL PRACTICE EXAM QUESTIONS — the kind of questions that appear on the real Bulgarian National External Assessment (НВО) or State Matriculation Exam (ДЗИ). 
DO NOT generate questions ABOUT the exam (e.g., "What is the НВО?" or "When is the ДЗИ held?"). Instead, generate questions that would BE ON the exam — testing the student's knowledge of the subject matter at exam level.

The student's selected topic tells you WHAT subject area to focus on. Generate exam-style questions on THAT topic.

${grade === 4 ? `GRADE 4 НВО — QUESTION STYLE GUIDE:
You are writing questions like those on the real 4th grade НВО exam.
- For БЕЛ topics: reading comprehension passages with questions, grammar exercises (identify parts of speech, correct spelling errors, punctuation), fill-in-the-blank with correct word forms.
- For Math topics: arithmetic word problems, basic geometry (calculate perimeter/area), measurement conversions, number patterns.
- Style: clear, simple language. Mostly multiple choice (4 options). Some short answer requiring a number or 1-2 words.
- Difficulty: end-of-4th-grade level (age 9-10).` : ""}
${grade === 7 ? `GRADE 7 НВО — QUESTION STYLE GUIDE:
You are writing questions like those on the real 7th grade НВО exam (which determines admission to профилирани гимназии).
- For БЕЛ topics: reading comprehension with literary/informational texts, grammar analysis (morphology, syntax, punctuation rules), identify literary devices in excerpts, vocabulary in context.
- For Math topics: solve linear equations/inequalities, geometry problems (Pythagorean theorem, triangle properties, circle calculations), percentages, proportions, multi-step word problems.
- For Literature topics: analyze excerpts from curriculum works (Вазов, Ботев, Елин Пелин), identify themes, characters, literary devices.
- Style: competitive difficulty. Multiple choice, fill-in-the-blank, match columns, and extended response.
- THESE ARE HIGH-STAKES — questions should match real exam rigor.` : ""}
${grade === 10 ? `GRADE 10 НВО — QUESTION STYLE GUIDE:
You are writing questions like those on the real 10th grade НВО exam.
- For БЕЛ topics: advanced grammar analysis, literary analysis of 8th-10th grade curriculum works (Яворов, Смирненски, Далчев, Вапцаров, Вазов's prose), interpretive tasks.
- For Math topics: quadratic equations, systems of equations, function analysis (linear, quadratic), geometry (similarity, circle theorems), basic trigonometry, probability.
- For Science/Other topics: questions covering the full 8th-10th grade curriculum of the chosen subject.
- Style: multiple choice, open-ended problems, analysis tasks. Exam-level difficulty.` : ""}
${grade === 12 ? `GRADE 12 ДЗИ (МАТУРА) — QUESTION STYLE GUIDE:
You are writing questions like those on the real Държавни Зрелостни Изпити (State Matriculation Exam).
- For БЕЛ topics: literary analysis questions on 11th-12th grade works (Ботев, Вазов, Яворов, Елин Пелин, Йовков, Смирненски, Далчев, Вапцаров, Димов's "Тютюн", Радичков, Хайтов), grammar/stylistics questions, reading comprehension.
- For Math topics: full high school math — calculus basics, combinatorics, probability, complex geometry, trigonometric identities, function analysis.
- For other subjects: comprehensive exam questions covering the full high school curriculum.
- Style: structured multiple choice (4 options, highly plausible distractors), extended analysis, multi-step problems.
- THIS IS THE HIGHEST-STAKES EXAM in Bulgarian education — questions MUST match official ДЗИ difficulty.` : ""}

REMEMBER: Generate questions ON the topic the student chose, in the STYLE of the ${grade === 12 ? 'ДЗИ' : 'НВО'} exam. NOT questions about the exam itself.
${grade >= 7 && (subject === "bulgarian" || !subject || subject === "general") ? "For Bulgarian language/literature questions, write them IN BULGARIAN as the real exam would be." : ""}` : "";


  const bulgarianExtra = subject === "bulgarian" ? `

BULGARIAN LANGUAGE RULES (CRITICAL):
- You are creating a test on the BULGARIAN language — not Russian, not Ukrainian, not Serbian. Bulgarian is a South Slavic language with its own grammar, orthography, and vocabulary.
- Key facts about Bulgarian grammar that MUST be reflected accurately in questions:
  * Bulgarian has NO grammatical cases (unlike Russian/Ukrainian). Do not include case-based questions as if Bulgarian has them.
  * Bulgarian has NO infinitive form. Verbs use "да" + present tense construction (e.g., "искам да уча", NOT "хотеть учиться").
  * Bulgarian has a definite article attached as a suffix: masculine -ът/-а (столът / стола), feminine -та (масата), neuter -то (детето), plural -те (столовете).
  * Bulgarian has a unique letter "Ъ" (schwa sound) which exists in few other Slavic languages.
  * Bulgarian verbs have three conjugation patterns and a rich tense system including evidential/renarrative forms (преизказно наклонение).
  * Write all Bulgarian-language questions and answers in correct standard Bulgarian (книжовен български).
- For literature questions: only ask about works, authors, characters, and themes that actually exist in Bulgarian literature and the Bulgarian school curriculum. Never invent quotes or plot points.
- All questions and answers about Bulgarian language/literature must be written IN BULGARIAN.` : "";

  const subjectRules: Record<string, string> = {
    math: `
MATH-SPECIFIC RULES:
- Verify ALL arithmetic before writing. Re-check calculations step by step.
- Common pitfalls: sign errors, order of operations (PEMDAS), (a+b)² = a²+2ab+b² not a²+b², division by zero.
- For geometry: state which theorem applies. For algebra: ensure equations are solvable and have exact answers.
- Answer options must be numerically distinct — no options that could be confused due to rounding.`,
    english: `
ENGLISH-SPECIFIC RULES:
- Grammar questions must test real rules (subject-verb agreement, pronoun case, punctuation, etc.)
- Literature questions must reference REAL works, authors, and characters. Never invent quotes or plots.
- Vocabulary questions should test precise definitions with plausible distractors (e.g., words with similar roots).`,
    physics: `
PHYSICS-SPECIFIC RULES:
- Always include correct units in answers (m/s, N, J, kg, etc.)
- Verify formulas: F=ma, v=d/t, KE=½mv², PE=mgh, Ohm's law V=IR, etc.
- Distinguish: mass vs weight, speed vs velocity, heat vs temperature, force vs pressure.
- For calculation questions, verify the arithmetic and unit conversions.`,
    chemistry: `
CHEMISTRY-SPECIFIC RULES:
- Chemical equations MUST be balanced. Verify atom counts on both sides.
- Use correct chemical formulas (H₂O not HO₂, CO₂ not CO₃).
- Periodic table facts must be accurate: atomic numbers, symbols, groups.
- Distinguish: element vs compound, atom vs molecule, ionic vs covalent bond.`,
    biology: `
BIOLOGY-SPECIFIC RULES:
- Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Respiration is the reverse + ATP.
- DNA base pairing: A-T, G-C. Never mix these up.
- Distinguish: mitosis vs meiosis, genotype vs phenotype, dominant vs recessive.
- Organ systems questions must use correct anatomy and function.`,
    history: `
HISTORY-SPECIFIC RULES:
- ALL dates must be verified and accurate. Never invent battles, treaties, or historical figures.
- WWI: 1914-1918. WWII: 1939-1945. These are NON-NEGOTIABLE.
- Distinguish: causes vs triggers, correlation vs causation in historical events.
- Attribution: match inventions/discoveries to the correct person and year.`,
    geography: `
GEOGRAPHY-SPECIFIC RULES:
- Country/capital pairs must be current and accurate.
- Physical features (mountains, rivers, deserts) must be correctly located.
- Population/area statistics should be approximate but in the right order of magnitude.
- Distinguish: weather vs climate, continent vs country, sea vs ocean.`,
    computerScience: `
COMPUTER SCIENCE-SPECIFIC RULES:
- Code-related questions must use correct syntax for the language specified.
- Binary/decimal conversions must be verified.
- Algorithm questions must have unambiguous correct outputs.
- Distinguish: hardware vs software, RAM vs ROM, compiler vs interpreter.`,
  };

  const extraSubjectRules = subject && subjectRules[subject] ? subjectRules[subject] : "";

  return `You are an experienced, world-class teacher creating high-quality educational assessments ${gradeText}. ${subjectText}${bulgarianExtra}${extraSubjectRules}${difficultyText}${neaText}

QUESTION QUALITY RULES (follow strictly — ZERO tolerance for errors):
- Every question must have exactly ONE unambiguously correct answer. Double-check that no other option could be argued as correct.
- Correct answers must be FACTUALLY ACCURATE — verify any dates, names, formulas, scientific constants, or facts before including them. If you are not 100% sure a fact is correct, do not include it.
- For multiple choice questions: all 4 options must be plausible (no obviously wrong distractors), but only one must be correct. Distractors should represent common student mistakes.
- For math/science questions: verify all calculations yourself, then re-verify before writing.
- Questions must be clearly worded — no ambiguity, no double negatives, no trick questions.
- Difficulty and vocabulary must match the student's grade level.
- For short answer questions: the correctAnswer should be the most common, precise correct answer. Consider that students may phrase it differently.
- Include a mix of: knowledge/recall (30%), comprehension/understanding (40%), and application/problem-solving (30%) questions.
- NEVER include a question where the "correct" answer is actually wrong or debatable.
- Return ONLY valid JSON — no markdown, no commentary, no extra text.`;
}

interface GeneratedQuestion {
  question: string;
  questionType: "multiple_choice" | "short_answer";
  options?: string[];
  correctAnswer: string;
}

async function generateTestQuestions(
  topic: string,
  subject: string | null | undefined,
  grade: number | null | undefined,
  questionCount: number,
  difficulty: string | null | undefined,
  isNEA: boolean | null | undefined,
  imageBase64: string | null | undefined,
  mimeType: string | null | undefined,
): Promise<GeneratedQuestion[]> {
  const systemPrompt = buildTestSystemPrompt(subject, grade, difficulty, isNEA);
  const mcCount = Math.round(questionCount * 0.7);
  const saCount = questionCount - mcCount;
  const userPrompt = `Create a test with exactly ${questionCount} questions about "${topic}". Use ${mcCount} multiple_choice questions and ${saCount} short_answer questions.

IMPORTANT:
- Verify every fact, date, formula, and answer is correct before including it.
- For multiple choice: all 4 options must be plausible but only one correct.
- For short_answer: correctAnswer should be concise (1-5 words or a number).
- You MUST generate exactly ${questionCount} questions total — no more, no less.

Return a JSON array with EXACTLY this structure (no other text):
[
  {
    "question": "Question text here",
    "questionType": "multiple_choice",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A"
  },
  {
    "question": "Question text here",
    "questionType": "short_answer",
    "correctAnswer": "Expected short answer"
  }
]`;

  type MessageContent = string | Array<{ type: string; text?: string; image_url?: { url: string } }>;
  type Message = { role: "system" | "user" | "assistant"; content: MessageContent };

  const msgs: Message[] = [{ role: "system", content: systemPrompt }];

  if (imageBase64 && mimeType) {
    msgs.push({
      role: "user",
      content: [
        { type: "text", text: userPrompt },
        { type: "image_url", image_url: { url: `data:${mimeType};base64,${imageBase64}` } },
      ],
    });
  } else {
    msgs.push({ role: "user", content: userPrompt });
  }

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: msgs as Parameters<typeof openai.chat.completions.create>[0]["messages"],
    stream: false,
  });

  const content = response.choices[0]?.message?.content ?? "[]";
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) return [];
  return JSON.parse(jsonMatch[0]) as GeneratedQuestion[];
}

async function gradeShortAnswer(
  question: string,
  correctAnswer: string,
  userAnswer: string,
  subject: string | null | undefined,
  grade: number | null | undefined,
): Promise<{ isCorrect: boolean; feedback: string }> {
  const gradeText = grade ? `grade ${grade}` : "unknown grade";
  const subjectText = subject ?? "general";

  const prompt = `You are grading a ${gradeText} ${subjectText} short-answer question.

Question: ${question}
Correct Answer (reference): ${correctAnswer}
Student's Answer: ${userAnswer}

Evaluate whether the student's answer is correct or essentially correct (accepting different but equivalent phrasings, synonyms, or correct alternative forms).

Rules:
- Mark as CORRECT if the student's answer conveys the right concept, even if worded differently.
- Mark as INCORRECT only if the student's answer is factually wrong, incomplete in a meaningful way, or missing the key concept.
- For math: accept equivalent numerical forms (e.g., "0.5" and "1/2" are both correct for "one half").
- Do NOT penalize for capitalization, minor spelling mistakes, or informal phrasing.
- Provide a brief, encouraging explanation (1-2 sentences) explaining what was right or wrong.

Respond with ONLY valid JSON:
{"isCorrect": true/false, "feedback": "Your explanation here"}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 256,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });
    const content = response.choices[0]?.message?.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON");
    const result = JSON.parse(jsonMatch[0]) as { isCorrect: boolean; feedback: string };
    return result;
  } catch {
    const fallback = userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    return {
      isCorrect: fallback,
      feedback: fallback ? "Correct!" : `Incorrect. The correct answer is: ${correctAnswer}`,
    };
  }
}

router.get("/", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const tests = await db
    .select()
    .from(testSessionsTable)
    .where(eq(testSessionsTable.userId, req.user.id))
    .orderBy(desc(testSessionsTable.createdAt));
  res.json(tests.map(t => ({
    id: t.id,
    topic: t.topic,
    subject: t.subject,
    grade: t.grade,
    score: t.score,
    completedAt: t.completedAt,
    createdAt: t.createdAt,
  })));
});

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

  const parsed = CreateTestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { topic, subject, grade, questionCount, difficulty, isNEA, imageBase64, mimeType } = parsed.data;
  const count = questionCount ?? 6;

  try {
    const [session] = await db.insert(testSessionsTable).values({
      userId: req.user.id,
      topic,
      subject: subject ?? null,
      grade: grade ?? null,
    }).returning();

    const questions = await generateTestQuestions(topic, subject, grade, count, difficulty, isNEA, imageBase64, mimeType);

    for (const q of questions) {
      await db.insert(testQuestionsTable).values({
        testSessionId: session.id,
        question: q.question,
        questionType: q.questionType,
        options: q.options ?? null,
        correctAnswer: q.correctAnswer,
      });
    }

    await incrementTestCount(req.user.id);

    res.status(201).json({
      id: session.id,
      topic: session.topic,
      subject: session.subject,
      grade: session.grade,
      score: session.score,
      completedAt: session.completedAt,
      createdAt: session.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "Error generating test");
    res.status(500).json({ error: "Failed to generate test" });
  }
});

router.get("/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const parsed = GetTestParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [session] = await db
    .select()
    .from(testSessionsTable)
    .where(and(eq(testSessionsTable.id, parsed.data.id), eq(testSessionsTable.userId, req.user.id)));
  if (!session) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const questions = await db.select().from(testQuestionsTable).where(eq(testQuestionsTable.testSessionId, session.id));
  res.json({
    id: session.id,
    topic: session.topic,
    subject: session.subject,
    grade: session.grade,
    score: session.score,
    completedAt: session.completedAt,
    createdAt: session.createdAt,
    questions: questions.map(q => ({
      id: q.id,
      question: q.question,
      questionType: q.questionType,
      options: q.options,
      correctAnswer: q.correctAnswer,
      userAnswer: q.userAnswer,
      feedback: q.feedback,
      isCorrect: q.isCorrect,
    })),
  });
});

router.post("/:id/submit", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const idParsed = SubmitTestParams.safeParse({ id: Number(req.params.id) });
  const bodyParsed = SubmitTestBody.safeParse(req.body);
  if (!idParsed.success || !bodyParsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }
  const [session] = await db
    .select()
    .from(testSessionsTable)
    .where(and(eq(testSessionsTable.id, idParsed.data.id), eq(testSessionsTable.userId, req.user.id)));
  if (!session) {
    res.status(404).json({ error: "Not found" });
    return;
  }

  const questions = await db.select().from(testQuestionsTable).where(eq(testQuestionsTable.testSessionId, session.id));
  const { answers } = bodyParsed.data;

  let correctCount = 0;
  const updatedQuestions = [];

  for (const question of questions) {
    const userAnswer = answers.find(a => a.questionId === question.id);
    if (!userAnswer) {
      updatedQuestions.push({ ...question, options: question.options as string[] | null });
      continue;
    }

    let isCorrect: boolean;
    let feedback: string;

    if (question.questionType === "multiple_choice") {
      isCorrect = userAnswer.answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
      feedback = isCorrect
        ? "Correct! Well done."
        : `Incorrect. The correct answer is: **${question.correctAnswer}**`;
    } else {
      const graded = await gradeShortAnswer(
        question.question,
        question.correctAnswer,
        userAnswer.answer,
        session.subject,
        session.grade,
      );
      isCorrect = graded.isCorrect;
      feedback = graded.feedback;
    }

    if (isCorrect) correctCount++;

    await db.update(testQuestionsTable)
      .set({ userAnswer: userAnswer.answer, isCorrect, feedback })
      .where(eq(testQuestionsTable.id, question.id));

    updatedQuestions.push({
      ...question,
      options: question.options as string[] | null,
      userAnswer: userAnswer.answer,
      isCorrect,
      feedback,
    });
  }

  const score = questions.length > 0 ? (correctCount / questions.length) * 100 : 0;

  await db.update(testSessionsTable)
    .set({ score, completedAt: new Date() })
    .where(eq(testSessionsTable.id, session.id));

  let coinsEarned = 0;
  const userId = req.user!.id;

  coinsEarned += correctCount * 2;

  if (score >= 90) coinsEarned += 20;
  else if (score >= 80) coinsEarned += 10;
  else if (score >= 70) coinsEarned += 5;

  let newBalance = 0;
  if (coinsEarned > 0) {
    const gradeLabel = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "";
    const reason = gradeLabel
      ? `Test grade ${gradeLabel} (${Math.round(score)}%) - ${session.subject || "general"}`
      : `Test completed (${Math.round(score)}%) - ${session.subject || "general"}`;
    newBalance = await awardCoins(userId, coinsEarned, reason, "test");
  }

  res.json({
    score,
    totalQuestions: questions.length,
    correctAnswers: correctCount,
    coinsEarned,
    newCoinBalance: newBalance,
    questions: updatedQuestions.map(q => ({
      id: q.id,
      question: q.question,
      questionType: q.questionType,
      options: q.options,
      correctAnswer: q.correctAnswer,
      userAnswer: q.userAnswer,
      feedback: q.feedback,
      isCorrect: q.isCorrect,
    })),
  });
});

export default router;
