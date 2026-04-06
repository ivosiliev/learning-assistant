import { Router, type IRouter } from "express";
import { db, testSessionsTable, testQuestionsTable } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import { eq, and } from "drizzle-orm";
import { checkTestLimit, incrementTestCount } from "./subscription";
import { awardCoins } from "./coins";

const router: IRouter = Router();

const NVO_BEL_LITERATURE = `
ИЗУЧАВАНИ ТВОРБИ (V–VII клас):
• „Хайдути" – Хр. Ботев
• „Хубава си, моя горо" – Л. Каравелов
• „Отечество любезно, как хубаво си ти!" – Ив. Вазов
• „Косачи" – Елин Пелин
• „Художник" – В. Ханчев
• Из „Под игото": „Представлението" и „Радини вълнения" – Ив. Вазов
• „Братчетата на Гаврош" – Хр. Смирненски
• „Серафим" – Й. Йовков
• „Стани, стани, юнак балкански" и „Вятър ечи, Балкан стене" – Д. Чинтулов
• „На прощаване в 1868 г." – Хр. Ботев
• Из „Немили-недраги" (I, II, III, V, X глава, епилог) – Ив. Вазов
• „Една българка" – Ив. Вазов
• „Опълченците на Шипка" – Ив. Вазов
• „Българският език" – Ив. Вазов
• Из „До Чикаго и назад" – Ал. Константинов
• „Бай Ганьо пътува" – Ал. Константинов
• „Неразделни" – П. Славейков
• „Заточеници" – П. Яворов
• „По жътва" – Елин Пелин
• „По жицата" – Й. Йовков`;

const NVO_BEL_LANGUAGE = `
ЕЗИКОВИ ТЕМИ (V–VII клас):
1. Текстът в общуването – разговорен, научен, медиен, художествен текст
2. Извличане и обработване на информация от различни видове текстове
3. Звукови промени: подвижно Ъ, непостоянно Ъ, променливо Я, думи с несъответствие между изговор и правопис
4. Видове думи според речниковото значение и звуковия им състав (синоними, антоними, омоними, пароними, многозначни думи)
5. Думата като лексикално средство в текста
6. Причастия (сег., мин. св., мин. несв.) и деепричастие
7. Видове местоимения (лично, възвратно лично, притежателно, възвратно притежателно, показателно, въпросително, относително, отрицателно, обобщително, неопределително)
8. Глаголни времена: минало свършено, минало несвършено, минало неопределено, минало предварително, бъдеще в миналото
9. Наклонение на глагола; преизказни (преразказни) глаголни форми
10. Съвместна употреба на времена и наклонения
11. Неизменяеми части на речта: наречие, предлог, съюз, междуметие, частица
12. Главни и второстепенни части на простото изречение
13. Еднородни части и обособени части в простото изречение
14. Сложно съчинено, сложно съставно и сложно смесено изречение
15. Пряко, непряко и полупряко предаване на чужда реч`;

async function generatePart1(): Promise<any[]> {
  const prompt = `Ти си специалист по НВО по Български език и литература за VII клас. Генерирай ТОЧНО 24 задачи за ПЪРВА ЧАСТ на изпита.

СТРУКТУРА:
– Задачи 1–18: с избираем отговор (4 варианта А/Б/В/Г, само 1 верен) – по 2 точки всяка
– Задачи 19–24: с кратък свободен отговор – по 3 точки всяка

РАЗПРЕДЕЛЕНИЕ НА ЗАДАЧИ 1–18:
– Задачи 1–5: четене с разбиране (включи 1 текст от 5–8 изречения в самата задача 1, след него въпроси 1–5)
– Задачи 6–10: литературни въпроси (само от изброените творби)
– Задачи 11–18: езикови задачи (правопис, морфология, синтаксис, лексика)

РАЗПРЕДЕЛЕНИЕ НА ЗАДАЧИ 19–24 (кратък свободен отговор):
– Задача 19: преобразуване на обособена част в подчинено изречение
– Задача 20: преобразуване на деепричастие в подчинено изречение
– Задача 21: намиране на еднородни части в изречение
– Задача 22: правопис – попълване на буква/дума
– Задача 23: морфологичен разбор (определяне на вид местоимение или глаголна форма)
– Задача 24: синонимна замяна на дума/израз от текст

${NVO_BEL_LITERATURE}
${NVO_BEL_LANGUAGE}

ИЗИСКВАНИЯ:
– Всички въпроси НА КНИЖОВЕН БЪЛГАРСКИ ЕЗИК
– За четивото: включи го директно в текста на задача 1 ("Прочетете текста и отговорете на въпроси 1–5:\n[ТЕКСТ]")
– Литературните въпроси: САМО за изброените творби, САМО верни твърдения
– Граматическите въпроси: СТРОГО по правилата на книжовния български
– Вариантите за отговор: с А), Б), В), Г) в началото
– Верният отговор в correctAnswer да съвпада ТОЧНО с един от вариантите

Върни САМО валиден JSON масив с точно 24 обекта:
[
  {
    "task": 1,
    "question": "Прочетете текста и отговорете на въпроси 1–5:\\n\\n[ТЕКСТ ОТ 5-8 ИЗРЕЧЕНИЯ]\\n\\nКоя е основната тема на текста?",
    "questionType": "multiple_choice",
    "options": ["А) ...", "Б) ...", "В) ...", "Г) ..."],
    "correctAnswer": "А) ...",
    "pointsMax": 2
  },
  ...задачи 2–18 (multiple_choice)...,
  {
    "task": 19,
    "question": "Преобразувайте обособената част в подчинено изречение и запишете САМО него в листа за отговори.\\n[Изречение с обособена част]",
    "questionType": "short_answer",
    "correctAnswer": "Верният вид на подчиненото изречение",
    "pointsMax": 3
  },
  ...задачи 20–24 (short_answer)...
]`;

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: [
      { role: "system", content: "Ти генерираш НВО изпитни задачи. Отговаряш САМО с валиден JSON масив. Никакъв друг текст." },
      { role: "user", content: prompt },
    ],
    stream: false,
  });
  const content = response.choices[0]?.message?.content ?? "[]";
  const match = content.match(/\[[\s\S]*\]/);
  if (!match) return [];
  return JSON.parse(match[0]);
}

async function generatePart2(): Promise<any[]> {
  const prompt = `Ти си специалист по НВО по Български език и литература за VII клас. Генерирай ТОЧНО 2 задачи за ВТОРА ЧАСТ на изпита.

СТРУКТУРА:
– Задача 25: разширен свободен отговор (3–4 изречения за внушение на цитат) – 6 точки
– Задача 26: за създаване на текст (подробен преразказ на непознат текст) – 40 точки

ЗАДАЧА 25:
– Избери РЕАЛЕН цитат (2–4 изречения или стиха) от ИЗУЧАВАНА творба
– Формулировка: "Запишете в текст от 3 – 4 изречения какво е внушението на [думите/стиховете] от [творба]:"
– В correctAnswer: запиши ключовите идеи, внушения и образи, които трябва да присъстват в образцовия отговор (за целите на оценяване)

ЗАДАЧА 26 (МНОГО ВАЖНО):
– Напиши ОРИГИНАЛЕН, НЕПОЗНАТ художествен текст (неизучавана творба) с:
  * Заглавие (оригинално)
  * Автор: "Непознат автор" 
  * Обем: 220–260 думи
  * Жанр: кратък разказ с ясен сюжет, 1–2 главни героя с имена, конкретна ситуация
  * Езиков стил: художествен, подходящ за VII клас
– Дидактическата задача: "Прочетете текста и напишете подробен преразказ от името на неутрален разказвач / от името на [ИМЕ НА КОНКРЕТЕН ГЕРОЙ ОТ ТЕКСТА]."
– В correctAnswer: запиши JSON с ключовите елементи на текста (за оценяване на преразказа)

${NVO_BEL_LITERATURE}

Върни САМО валиден JSON масив с точно 2 обекта:
[
  {
    "task": 25,
    "question": "Запишете в текст от 3 – 4 изречения какво е внушението на думите на [Герой] от [творба]:\\n\\\"[ЦИТАТ]\\\"",
    "questionType": "extended_answer",
    "correctAnswer": "Ключови идеи за оценяване: [изброени 3-5 ключови внушения, образи и идеи]",
    "pointsMax": 6
  },
  {
    "task": 26,
    "question": "[ЗАГЛАВИЕ]\\n(Непознат автор)\\n\\n[ПЪЛЕН ТЕКСТ 220-260 ДУМИ]\\n\\nДидактическа задача: Прочетете текста и напишете подробен преразказ от името на неутрален разказвач / от името на [ИМЕ НА ГЕРОЙ].",
    "questionType": "creative_writing",
    "correctAnswer": "{\\\"keyPlotPoints\\\": [\\\"точка 1\\\", \\\"точка 2\\\", \\\"точка 3\\\", \\\"точка 4\\\", \\\"точка 5\\\"], \\\"mainCharacters\\\": [\\\"Герой 1\\\", \\\"Герой 2\\\"], \\\"setting\\\": \\\"Кратко описание на мястото и времето\\\"}",
    "pointsMax": 40
  }
]`;

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 4096,
    messages: [
      { role: "system", content: "Ти генерираш НВО изпитни задачи. Отговаряш САМО с валиден JSON масив. Никакъв друг текст." },
      { role: "user", content: prompt },
    ],
    stream: false,
  });
  const content = response.choices[0]?.message?.content ?? "[]";
  const match = content.match(/\[[\s\S]*\]/);
  if (!match) return [];
  return JSON.parse(match[0]);
}

async function gradeShortAnswerNVO(question: string, correctAnswer: string, userAnswer: string): Promise<{ pointsEarned: number; feedback: string }> {
  const prompt = `Оценяваш задача с кратък свободен отговор от НВО по БЕЛ за VII клас (максимум 3 точки).

Задача: ${question}
Верен отговор: ${correctAnswer}
Отговор на ученика: ${userAnswer}

Критерии:
– 3 т.: напълно верен отговор (точна трансформация / правилно намерени части / пълно и точно)
– 2 т.: почти верен – незначителна грешка, основното е правилно
– 1 т.: частично верен – схваната е основната идея, но с грешки
– 0 т.: грешен или пропуснат отговор

Отговори САМО с валиден JSON:
{"pointsEarned": [0-3], "feedback": "Кратък коментар на български (1-2 изречения)"}`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 256,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });
    const m = res.choices[0]?.message?.content?.match(/\{[\s\S]*\}/);
    if (!m) throw new Error();
    return JSON.parse(m[0]);
  } catch {
    const exact = userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    return { pointsEarned: exact ? 3 : 0, feedback: exact ? "Верен отговор!" : `Грешен отговор. Верният е: ${correctAnswer}` };
  }
}

async function gradeExtendedAnswer(question: string, keyPoints: string, userAnswer: string): Promise<{ pointsEarned: number; feedback: string }> {
  const prompt = `Оценяваш задача с разширен свободен отговор от НВО по БЕЛ за VII клас (максимум 6 точки).

Задача: ${question}
Ключови идеи за образцов отговор: ${keyPoints}
Отговор на ученика: ${userAnswer}

Критерии за оценяване (6 точки):
– 6 т.: Пълен, задълбочен отговор – ясно изразено внушение/идея, подходящи аргументи/примери, правилен книжовен език, 3–4 изречения
– 4–5 т.: Верен, но непълен отговор – присъства основната идея, но липсват аргументи или има 1–2 езикови грешки
– 2–3 т.: Повърхностен отговор – допирателен до темата, но без конкретно внушение или с много грешки
– 0–1 т.: Грешен отговор или само преразказ без тълкуване

Отговори САМО с валиден JSON:
{"pointsEarned": [0-6], "feedback": "Подробна обратна връзка на български (2-3 изречения) – посочи конкретно какво е добро и какво липсва"}`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 512,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });
    const m = res.choices[0]?.message?.content?.match(/\{[\s\S]*\}/);
    if (!m) throw new Error();
    return JSON.parse(m[0]);
  } catch {
    return { pointsEarned: 0, feedback: "Грешка при оценяване. Моля опитайте отново." };
  }
}

async function gradeCreativeWriting(question: string, correctAnswerJson: string, userAnswer: string): Promise<{ pointsEarned: number; breakdown: Record<string, number>; feedback: string }> {
  let rubricInfo = "Ключови сюжетни моменти, герои и обстановка от текста";
  try {
    const parsed = JSON.parse(correctAnswerJson);
    rubricInfo = `Ключови сюжетни точки: ${(parsed.keyPlotPoints ?? []).join("; ")}. Герои: ${(parsed.mainCharacters ?? []).join(", ")}. Обстановка: ${parsed.setting ?? ""}`;
  } catch { /* use default */ }

  const textPreview = question.length > 800 ? question.substring(0, 800) + "..." : question;

  const prompt = `Оценяваш задача за създаване на текст (подробен преразказ) от НВО по БЕЛ за VII клас (максимум 40 точки).

ЗАДАЧА И ТЕКСТ:
${textPreview}

РУБРИКА ЗА ОЦЕНЯВАНЕ (по официалните критерии на НВО):
${rubricInfo}

ПРЕРАЗКАЗ НА УЧЕНИКА:
${userAnswer}

КРИТЕРИИ (40 точки общо):

A. СЪДЪРЖАНИЕ (20 точки):
1. Фактологична точност и пълнота (0–10 т.):
   – 9–10 т.: Включени са всички основни моменти от текста, без фактически грешки, правилна гледна точка
   – 6–8 т.: Пропуснати са 1–2 момента или има малки неточности
   – 3–5 т.: Пропуснати са съществени моменти или има фактически грешки
   – 0–2 т.: Преразказът е непълен в голяма степен или не отговаря на текста

2. Смислово и структурно изграждане (0–10 т.):
   – 9–10 т.: Логична последователност, ясно изразена гледна точка на разказвача, добре изграден текст
   – 6–8 т.: Основно логична структура, но с малки пропуски
   – 3–5 т.: Прекъсване на логиката или липса на ясна гледна точка
   – 0–2 т.: Хаотична структура или объркана гледна точка

Б. ЕЗИКОВА ГРАМОТНОСТ (20 точки):
3. Правопис, граматика и пунктуация (0–10 т.):
   – 9–10 т.: Почти без грешки (допустими 1–2 несъществени)
   – 6–8 т.: До 5 грешки
   – 3–5 т.: 6–10 грешки
   – 0–2 т.: Над 10 грешки

4. Речникова употреба (0–10 т.):
   – 9–10 т.: Богат и точен речник, подходящ за художествен текст
   – 6–8 т.: Достатъчен речник, предимно точна употреба
   – 3–5 т.: Ограничен речник или чести неточни употреби
   – 0–2 т.: Беден речник или неподходящи думи

ВАЖНО: Ако преразказът е под 80 думи, намали точките за съдържание наполовина.
ВАЖНО: Ако текстът не е преразказ (а анализ, съчинение или нещо друго), дай 0 за фактологична точност.

Отговори САМО с валиден JSON:
{
  "breakdown": {
    "factualAccuracy": [0-10],
    "structuralCoherence": [0-10],
    "languageCorrectness": [0-10],
    "vocabulary": [0-10]
  },
  "pointsEarned": [сбор от breakdown, 0-40],
  "feedback": "Подробна обратна връзка на български (4–6 изречения): конкретни силни страни, конкретни слабости, препоръки за подобрение"
}`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });
    const m = res.choices[0]?.message?.content?.match(/\{[\s\S]*\}/);
    if (!m) throw new Error();
    const result = JSON.parse(m[0]);
    const sum = Object.values(result.breakdown as Record<string, number>).reduce((a, b) => a + b, 0);
    result.pointsEarned = Math.min(40, Math.max(0, sum));
    return result;
  } catch {
    return { pointsEarned: 0, breakdown: { factualAccuracy: 0, structuralCoherence: 0, languageCorrectness: 0, vocabulary: 0 }, feedback: "Грешка при оценяване. Моля опитайте отново." };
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

  try {
    const [session] = await db.insert(testSessionsTable).values({
      userId: req.user.id,
      topic: "НВО – Български език и литература след VII клас",
      subject: "bulgarian",
      grade: 7,
      examType: "nvo_bel",
    }).returning();

    const [part1Questions, part2Questions] = await Promise.all([
      generatePart1(),
      generatePart2(),
    ]);

    const allQuestions = [...part1Questions, ...part2Questions];

    for (const q of allQuestions) {
      await db.insert(testQuestionsTable).values({
        testSessionId: session.id,
        question: q.question ?? "",
        questionType: q.questionType ?? "multiple_choice",
        options: q.options ?? null,
        correctAnswer: q.correctAnswer ?? "",
        pointsMax: q.pointsMax ?? null,
        taskNumber: q.task ?? null,
      });
    }

    await incrementTestCount(req.user.id);

    res.status(201).json({
      id: session.id,
      topic: session.topic,
      examType: session.examType,
      createdAt: session.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "Error generating NVO BEL exam");
    res.status(500).json({ error: "Failed to generate exam" });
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
  if (!session) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const questions = await db
    .select()
    .from(testQuestionsTable)
    .where(eq(testQuestionsTable.testSessionId, session.id));

  res.json({
    id: session.id,
    topic: session.topic,
    examType: session.examType,
    score: session.score,
    completedAt: session.completedAt,
    createdAt: session.createdAt,
    questions: questions.map(q => ({
      id: q.id,
      taskNumber: q.taskNumber,
      question: q.question,
      questionType: q.questionType,
      options: q.options,
      correctAnswer: q.completedAt ? q.correctAnswer : (q.questionType === "multiple_choice" ? q.correctAnswer : undefined),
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
  if (!session) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (session.completedAt) {
    res.status(400).json({ error: "Already submitted" });
    return;
  }

  const questions = await db
    .select()
    .from(testQuestionsTable)
    .where(eq(testQuestionsTable.testSessionId, session.id));

  const { answers } = body;
  let totalPoints = 0;
  let totalMaxPoints = 0;
  const updatedQuestions = [];

  for (const question of questions) {
    const userAnswerObj = answers.find(a => a.questionId === question.id);
    const userAnswer = userAnswerObj?.answer ?? "";
    const maxPts = question.pointsMax ?? 2;
    totalMaxPoints += maxPts;

    let pointsEarned = 0;
    let feedback = "";
    let isCorrect = false;

    if (!userAnswer.trim()) {
      feedback = "Не е даден отговор.";
      pointsEarned = 0;
    } else if (question.questionType === "multiple_choice") {
      isCorrect = userAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
      pointsEarned = isCorrect ? maxPts : 0;
      feedback = isCorrect ? "Верен отговор!" : `Грешен отговор. Верният е: **${question.correctAnswer}**`;
    } else if (question.questionType === "short_answer") {
      const result = await gradeShortAnswerNVO(question.question, question.correctAnswer, userAnswer);
      pointsEarned = result.pointsEarned;
      feedback = result.feedback;
      isCorrect = result.pointsEarned >= maxPts;
    } else if (question.questionType === "extended_answer") {
      const result = await gradeExtendedAnswer(question.question, question.correctAnswer, userAnswer);
      pointsEarned = result.pointsEarned;
      feedback = result.feedback;
      isCorrect = result.pointsEarned >= Math.floor(maxPts * 0.7);
    } else if (question.questionType === "creative_writing") {
      const result = await gradeCreativeWriting(question.question, question.correctAnswer, userAnswer);
      pointsEarned = result.pointsEarned;
      const bd = result.breakdown;
      feedback = JSON.stringify({ breakdown: bd, text: result.feedback });
      isCorrect = result.pointsEarned >= Math.floor(maxPts * 0.5);
    }

    totalPoints += pointsEarned;

    await db.update(testQuestionsTable)
      .set({ userAnswer, isCorrect, feedback, pointsEarned })
      .where(eq(testQuestionsTable.id, question.id));

    updatedQuestions.push({ ...question, userAnswer, isCorrect, feedback, pointsEarned });
  }

  const score = totalMaxPoints > 0 ? (totalPoints / totalMaxPoints) * 100 : 0;
  const nvoScore = Math.round(totalPoints);

  await db.update(testSessionsTable)
    .set({ score: nvoScore, completedAt: new Date() })
    .where(eq(testSessionsTable.id, session.id));

  let coinsEarned = 0;
  if (nvoScore >= 91) coinsEarned = 50;
  else if (nvoScore >= 76) coinsEarned = 35;
  else if (nvoScore >= 56) coinsEarned = 20;
  else if (nvoScore >= 31) coinsEarned = 10;
  else coinsEarned = 5;

  if (coinsEarned > 0) {
    await awardCoins(req.user.id, coinsEarned, `НВО БЕЛ изпит – ${nvoScore}/100 точки`).catch(() => {});
  }

  res.json({
    id: session.id,
    score: nvoScore,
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
