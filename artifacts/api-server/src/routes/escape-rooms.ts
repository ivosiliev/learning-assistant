import { Router, type Request, type Response } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

// ─── Types ────────────────────────────────────────────────────────────────────

interface EscapeQuestion {
  id: number;
  contextPrompt: string;
  question: string;
  questionType: "multiple_choice";
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface EscapeRoomData {
  scenarioTitle: string;
  story: string;
  questions: EscapeQuestion[];
}

// ─── Grade config ─────────────────────────────────────────────────────────────

const STORY_STYLE: Record<string, string> = {
  "1-2": "приказен стил за малки деца — вълшебен свят с феи, животни, магия и забавни герои",
  "3-4": "приключенски стил — изследователи, тайни карти, джунгли, пещери и приятели в опасност",
  "5-7": "мистерия и логически свят — учени, космически станции, тайни организации, шифри",
};

function storyStyle(grade: number): string {
  if (grade <= 2) return STORY_STYLE["1-2"];
  if (grade <= 4) return STORY_STYLE["3-4"];
  return STORY_STYLE["5-7"];
}

const MATH_CURRICULUM: Record<number, string> = {
  1: "числата 0–20, събиране и изваждане до 20, броене, сравняване на числа",
  2: "числата 0–100, събиране и изваждане до 100, умножение (таблица до 5), деление",
  3: "числата до 1000, умножение и деление (таблица до 10), периметър на фигури, прости уравнения",
  4: "четирицифрени числа, деление с остатък, дроби (части от цяло), мерни единици (km, kg, l)",
  5: "отрицателни числа, обикновени и десетични дроби, проценти (начала), изрази с променливи",
  6: "цели числа, действия с дроби, пропорции, прости уравнения, периметър и лице на фигури",
  7: "линейни уравнения и системи, функции (линейна функция), степени, квадратен корен, проценти",
};

function questionCount(grade: number): number {
  if (grade <= 2) return 5;
  if (grade <= 4) return 7;
  return 10;
}

// ─── Fallback questions per grade ────────────────────────────────────────────

const FALLBACK: Record<number, EscapeQuestion[]> = {
  1: [
    { id: 1, contextPrompt: "За да отключиш вратата на замъка, реши:", question: "Колко е 5 + 7?", questionType: "multiple_choice", options: ["А) 10", "Б) 11", "В) 12", "Г) 13"], correctAnswer: "В) 12", explanation: "5 + 7 = 12. Броим от 5 нагоре: 6, 7, 8, 9, 10, 11, 12." },
    { id: 2, contextPrompt: "Кодът на тайния сандък е:", question: "Колко е 15 - 8?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "15 - 8 = 7. Отброяваме назад: 14, 13, 12, 11, 10, 9, 8, 7." },
    { id: 3, contextPrompt: "Магическото число отваря следващата врата:", question: "Колко е 3 + 3 + 3?", questionType: "multiple_choice", options: ["А) 6", "Б) 7", "В) 8", "Г) 9"], correctAnswer: "Г) 9", explanation: "3 + 3 = 6, а 6 + 3 = 9. Три пъти по три е девет." },
    { id: 4, contextPrompt: "За да намериш изхода, изчисли:", question: "Колко е 20 - 5?", questionType: "multiple_choice", options: ["А) 13", "Б) 14", "В) 15", "Г) 16"], correctAnswer: "В) 15", explanation: "20 - 5 = 15. Ако имаш 20 ябълки и вземеш 5, остават 15." },
    { id: 5, contextPrompt: "Финалният шифър е сумата:", question: "Колко е 8 + 9?", questionType: "multiple_choice", options: ["А) 15", "Б) 16", "В) 17", "Г) 18"], correctAnswer: "В) 17", explanation: "8 + 9 = 17. Осем плюс девет е седемнадесет." },
  ],
  2: [
    { id: 1, contextPrompt: "Кодът на пещерата е:", question: "Колко е 34 + 25?", questionType: "multiple_choice", options: ["А) 57", "Б) 58", "В) 59", "Г) 60"], correctAnswer: "В) 59", explanation: "34 + 25: Събираме единиците (4+5=9) и десетиците (3+2=5). Получаваме 59." },
    { id: 2, contextPrompt: "За да отключиш стаята, открий числото:", question: "Колко е 72 - 43?", questionType: "multiple_choice", options: ["А) 27", "Б) 28", "В) 29", "Г) 30"], correctAnswer: "В) 29", explanation: "72 - 43 = 29. Изваждаме: 72 - 40 = 32, после 32 - 3 = 29." },
    { id: 3, contextPrompt: "Тайният шифър се крие в умножението:", question: "Колко е 4 × 3?", questionType: "multiple_choice", options: ["А) 10", "Б) 11", "В) 12", "Г) 13"], correctAnswer: "В) 12", explanation: "4 × 3 = 12. Четири пъти три: 3 + 3 + 3 + 3 = 12." },
    { id: 4, contextPrompt: "Изчисли за да продължиш напред:", question: "Колко е 56 + 34?", questionType: "multiple_choice", options: ["А) 88", "Б) 89", "В) 90", "Г) 91"], correctAnswer: "В) 90", explanation: "56 + 34 = 90. Единиците: 6+4=10 (пишем 0, пренасяме 1). Десетиците: 5+3+1=9. Резултат: 90." },
    { id: 5, contextPrompt: "Последната врата изисква отговор:", question: "Колко е 5 × 5?", questionType: "multiple_choice", options: ["А) 20", "Б) 25", "В) 30", "Г) 35"], correctAnswer: "Б) 25", explanation: "5 × 5 = 25. Пет пъти пет е двадесет и пет." },
  ],
  3: [
    { id: 1, contextPrompt: "Кодът на древния храм е:", question: "Колко е 123 + 456?", questionType: "multiple_choice", options: ["А) 578", "Б) 579", "В) 580", "Г) 589"], correctAnswer: "Б) 579", explanation: "123 + 456 = 579. Събираме по разреди: 3+6=9, 2+5=7, 1+4=5. Резултат: 579." },
    { id: 2, contextPrompt: "Таблицата на умножението ти трябва:", question: "Колко е 8 × 7?", questionType: "multiple_choice", options: ["А) 54", "Б) 56", "В) 58", "Г) 63"], correctAnswer: "Б) 56", explanation: "8 × 7 = 56. Осем по седем е петдесет и шест — важно от таблицата!" },
    { id: 3, contextPrompt: "За да продължиш, изчисли:", question: "Колко е 324 - 156?", questionType: "multiple_choice", options: ["А) 166", "Б) 167", "В) 168", "Г) 169"], correctAnswer: "В) 168", explanation: "324 - 156 = 168. Изваждаме по разреди с пренасяне: 4-6 (вземаме от десетиците), 12-6=6, и т.н." },
    { id: 4, contextPrompt: "Реши делението, за да отключиш:", question: "Колко е 45 ÷ 5?", questionType: "multiple_choice", options: ["А) 7", "Б) 8", "В) 9", "Г) 10"], correctAnswer: "В) 9", explanation: "45 ÷ 5 = 9. Проверка: 5 × 9 = 45." },
    { id: 5, contextPrompt: "Намери периметъра на правоъгълника:", question: "Правоъгълник с дължина 6 см и ширина 4 см. Колко е периметърът му?", questionType: "multiple_choice", options: ["А) 10 см", "Б) 18 см", "В) 20 см", "Г) 24 см"], correctAnswer: "В) 20 см", explanation: "Периметър = 2 × (дължина + ширина) = 2 × (6 + 4) = 2 × 10 = 20 см." },
    { id: 6, contextPrompt: "Кодът е скрит в умножението:", question: "Колко е 6 × 9?", questionType: "multiple_choice", options: ["А) 48", "Б) 52", "В) 54", "Г) 56"], correctAnswer: "В) 54", explanation: "6 × 9 = 54. Шест по девет е петдесет и четири." },
    { id: 7, contextPrompt: "Финалният шифър:", question: "Колко е 7 × 8?", questionType: "multiple_choice", options: ["А) 54", "Б) 56", "В) 58", "Г) 63"], correctAnswer: "Б) 56", explanation: "7 × 8 = 56. Седем по осем е петдесет и шест." },
  ],
  4: [
    { id: 1, contextPrompt: "Тайното число е:", question: "Колко е 1234 + 4321?", questionType: "multiple_choice", options: ["А) 5554", "Б) 5555", "В) 5556", "Г) 5565"], correctAnswer: "Б) 5555", explanation: "1234 + 4321 = 5555. Събираме по разреди: 4+1=5, 3+2=5, 2+3=5, 1+4=5." },
    { id: 2, contextPrompt: "Кодът изисква деление:", question: "Колко е 36 ÷ 4?", questionType: "multiple_choice", options: ["А) 7", "Б) 8", "В) 9", "Г) 10"], correctAnswer: "В) 9", explanation: "36 ÷ 4 = 9. Проверка: 4 × 9 = 36." },
    { id: 3, contextPrompt: "Намери дробта:", question: "Колко е 1/2 от 20?", questionType: "multiple_choice", options: ["А) 5", "Б) 8", "В) 10", "Г) 12"], correctAnswer: "В) 10", explanation: "1/2 от 20 = 20 ÷ 2 = 10. Половината от двадесет е десет." },
    { id: 4, contextPrompt: "Деление с остатък:", question: "Колко е остатъкът при 17 ÷ 5?", questionType: "multiple_choice", options: ["А) 1", "Б) 2", "В) 3", "Г) 4"], correctAnswer: "Б) 2", explanation: "17 ÷ 5 = 3 (остатък 2), защото 5 × 3 = 15, а 17 - 15 = 2." },
    { id: 5, contextPrompt: "Намери резултата:", question: "Колко е 250 × 4?", questionType: "multiple_choice", options: ["А) 800", "Б) 900", "В) 1000", "Г) 1100"], correctAnswer: "В) 1000", explanation: "250 × 4 = 1000. Двеста и петдесет по четири е хиляда." },
    { id: 6, contextPrompt: "Колко е 1/4 от 100?", question: "Колко е 1/4 от 100?", questionType: "multiple_choice", options: ["А) 20", "Б) 25", "В) 30", "Г) 40"], correctAnswer: "Б) 25", explanation: "1/4 от 100 = 100 ÷ 4 = 25. Четвъртината от сто е двадесет и пет." },
    { id: 7, contextPrompt: "Финалната загадка:", question: "Колко е 6543 - 2314?", questionType: "multiple_choice", options: ["А) 4228", "Б) 4229", "В) 4230", "Г) 4231"], correctAnswer: "Б) 4229", explanation: "6543 - 2314 = 4229. Изваждаме по разреди: 3-4 (с пренасяне), 4-1=3... и т.н." },
  ],
  5: [
    { id: 1, contextPrompt: "Кодът е скрит в десетичните числа:", question: "Колко е 3,5 + 2,8?", questionType: "multiple_choice", options: ["А) 5,3", "Б) 6,0", "В) 6,3", "Г) 6,8"], correctAnswer: "В) 6,3", explanation: "3,5 + 2,8 = 6,3. Събираме: 3+2=5 (цяла), 5+8=13 (десетична) → пренасяме 1 → 6,3." },
    { id: 2, contextPrompt: "Намери процента:", question: "Колко е 10% от 80?", questionType: "multiple_choice", options: ["А) 4", "Б) 6", "В) 8", "Г) 10"], correctAnswer: "В) 8", explanation: "10% от 80 = 80 × 0,1 = 8. Или: 80 ÷ 10 = 8." },
    { id: 3, contextPrompt: "Реши уравнението:", question: "При x + 5 = 12, колко е x?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "x + 5 = 12 → x = 12 - 5 = 7." },
    { id: 4, contextPrompt: "Сравни дробите:", question: "Кое число е по-голямо от 1/2?", questionType: "multiple_choice", options: ["А) 3/8", "Б) 2/5", "В) 4/7", "Г) 1/3"], correctAnswer: "В) 4/7", explanation: "4/7 ≈ 0,571, а 1/2 = 0,5. Само 4/7 е по-голямо от 1/2." },
    { id: 5, contextPrompt: "Изчисли:", question: "Колко е 7,2 × 10?", questionType: "multiple_choice", options: ["А) 70,2", "Б) 72", "В) 720", "Г) 7,20"], correctAnswer: "Б) 72", explanation: "7,2 × 10 = 72. При умножение по 10 точката се мести с 1 позиция надясно." },
    { id: 6, contextPrompt: "Намери отрицателното число:", question: "Колко е -3 + 8?", questionType: "multiple_choice", options: ["А) -5", "Б) 5", "В) -11", "Г) 11"], correctAnswer: "Б) 5", explanation: "-3 + 8 = 5. Движим се от -3 с 8 стъпки надясно по числовата ос." },
    { id: 7, contextPrompt: "Процентна задача:", question: "Колко е 25% от 200?", questionType: "multiple_choice", options: ["А) 25", "Б) 40", "В) 50", "Г) 75"], correctAnswer: "В) 50", explanation: "25% от 200 = 200 × 0,25 = 50. Или: 200 ÷ 4 = 50 (25% = 1/4)." },
  ],
  6: [
    { id: 1, contextPrompt: "Реши уравнението за кода:", question: "При 3x = 21, колко е x?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "3x = 21 → x = 21 ÷ 3 = 7." },
    { id: 2, contextPrompt: "Намери лицето:", question: "Правоъгълник с дължина 8 см и ширина 5 см. Какво е лицето му?", questionType: "multiple_choice", options: ["А) 26 кв.см", "Б) 35 кв.см", "В) 40 кв.см", "Г) 45 кв.см"], correctAnswer: "В) 40 кв.см", explanation: "Лице = дължина × ширина = 8 × 5 = 40 кв.см." },
    { id: 3, contextPrompt: "Пропорция:", question: "Ако 3/4 = x/12, колко е x?", questionType: "multiple_choice", options: ["А) 7", "Б) 8", "В) 9", "Г) 10"], correctAnswer: "В) 9", explanation: "3/4 = x/12. Кръстосано умножение: 3 × 12 = 4 × x → 36 = 4x → x = 9." },
    { id: 4, contextPrompt: "Действия с цели числа:", question: "Колко е (-4) × (-5)?", questionType: "multiple_choice", options: ["А) -20", "Б) -9", "В) 9", "Г) 20"], correctAnswer: "Г) 20", explanation: "(-4) × (-5) = 20. Произведението на две отрицателни числа е положително." },
    { id: 5, contextPrompt: "Намери периметъра на квадрат:", question: "Квадрат с страна 7 см. Колко е периметърът?", questionType: "multiple_choice", options: ["А) 14 см", "Б) 21 см", "В) 28 см", "Г) 49 см"], correctAnswer: "В) 28 см", explanation: "Периметър на квадрат = 4 × страна = 4 × 7 = 28 см." },
    { id: 6, contextPrompt: "Реши:", question: "При 2x - 3 = 7, колко е x?", questionType: "multiple_choice", options: ["А) 4", "Б) 5", "В) 6", "Г) 7"], correctAnswer: "Б) 5", explanation: "2x - 3 = 7 → 2x = 10 → x = 5." },
    { id: 7, contextPrompt: "Лице на триъгълник:", question: "Триъгълник с основа 10 см и височина 6 см. Какво е лицето?", questionType: "multiple_choice", options: ["А) 20 кв.см", "Б) 30 кв.см", "В) 40 кв.см", "Г) 60 кв.см"], correctAnswer: "Б) 30 кв.см", explanation: "Лице = (основа × височина) ÷ 2 = (10 × 6) ÷ 2 = 30 кв.см." },
  ],
  7: [
    { id: 1, contextPrompt: "Реши линейното уравнение:", question: "При 2x + 5 = 13, колко е x?", questionType: "multiple_choice", options: ["А) 3", "Б) 4", "В) 5", "Г) 6"], correctAnswer: "Б) 4", explanation: "2x + 5 = 13 → 2x = 8 → x = 4." },
    { id: 2, contextPrompt: "Степен:", question: "Колко е 3²?", questionType: "multiple_choice", options: ["А) 6", "Б) 8", "В) 9", "Г) 12"], correctAnswer: "В) 9", explanation: "3² = 3 × 3 = 9. Три на квадрат е девет." },
    { id: 3, contextPrompt: "Процент:", question: "Цена 120 лв с 15% намаление. Колко се плаща?", questionType: "multiple_choice", options: ["А) 95 лв", "Б) 100 лв", "В) 102 лв", "Г) 105 лв"], correctAnswer: "В) 102 лв", explanation: "15% от 120 = 18 лв. 120 - 18 = 102 лв." },
    { id: 4, contextPrompt: "Система уравнения:", question: "При x + y = 10 и x - y = 4, колко е x?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "Събираме двете уравнения: 2x = 14 → x = 7." },
    { id: 5, contextPrompt: "Корен квадратен:", question: "Колко е √64?", questionType: "multiple_choice", options: ["А) 6", "Б) 7", "В) 8", "Г) 9"], correctAnswer: "В) 8", explanation: "√64 = 8, защото 8 × 8 = 64." },
    { id: 6, contextPrompt: "Линейна функция:", question: "При f(x) = 2x + 1, колко е f(3)?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "f(3) = 2×3 + 1 = 6 + 1 = 7." },
    { id: 7, contextPrompt: "Реши:", question: "При 3x - 2 = 2x + 5, колко е x?", questionType: "multiple_choice", options: ["А) 5", "Б) 6", "В) 7", "Г) 8"], correctAnswer: "В) 7", explanation: "3x - 2 = 2x + 5 → 3x - 2x = 5 + 2 → x = 7." },
    { id: 8, contextPrompt: "Намери степента:", question: "Колко е 2⁵?", questionType: "multiple_choice", options: ["А) 10", "Б) 16", "В) 25", "Г) 32"], correctAnswer: "Г) 32", explanation: "2⁵ = 2×2×2×2×2 = 32." },
    { id: 9, contextPrompt: "Процент от число:", question: "Колко е 30% от 150?", questionType: "multiple_choice", options: ["А) 40", "Б) 45", "В) 50", "Г) 55"], correctAnswer: "Б) 45", explanation: "30% от 150 = 150 × 0,3 = 45." },
    { id: 10, contextPrompt: "Финалната задача:", question: "При 5x + 3 = 3x + 11, колко е x?", questionType: "multiple_choice", options: ["А) 3", "Б) 4", "В) 5", "Г) 6"], correctAnswer: "Б) 4", explanation: "5x - 3x = 11 - 3 → 2x = 8 → x = 4." },
  ],
};

// ─── AI generation ────────────────────────────────────────────────────────────

async function generateEscapeRoom(grade: number): Promise<EscapeRoomData> {
  const count = questionCount(grade);
  const style = storyStyle(grade);
  const curriculum = MATH_CURRICULUM[grade] ?? "основни математически операции";

  const systemPrompt =
    "Ти генерираш съдържание за образователна escape room игра за български ученици. " +
    "Пиши САМО на български език с кирилица. " +
    "Отговаряш САМО с валиден JSON обект. Никакъв друг текст извън JSON.";

  const userPrompt = `Създай математическа escape room за ученик от ${grade}. клас.

СТИЛ НА ИСТОРИЯТА: ${style}
МАТЕМАТИЧЕСКА ПРОГРАМА за ${grade}. клас: ${curriculum}

Върни ТОЧНО следния JSON (само JSON, без markdown):
{
  "scenarioTitle": "заглавие на сценария (4-6 думи)",
  "story": "въвеждаща история (3-5 изречения) в подходящ стил за класа",
  "questions": [
    {
      "id": 1,
      "contextPrompt": "едно изречение как задачата се свързва с историята (напр. 'За да отключиш вратата, реши:')",
      "question": "математическата задача",
      "questionType": "multiple_choice",
      "options": ["А) ...", "Б) ...", "В) ...", "Г) ..."],
      "correctAnswer": "А) ...",
      "explanation": "кратко обяснение защо отговорът е верен (1-2 изречения)"
    }
  ]
}

ПРАВИЛА:
- Точно ${count} въпроса
- САМО математика за ${grade}. клас (от учебната програма)
- САМО тип multiple_choice с 4 варианта (А, Б, В, Г)
- correctAnswer е ТОЧНО един от вариантите в options
- contextPrompt свързва задачата с историята
- Трудността нараства постепенно
- НЕ повтаряй едни и същи типове задачи`;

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
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found in response");

    const parsed = JSON.parse(match[0]);
    if (!parsed.story || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      throw new Error("Invalid response structure");
    }

    // Validate and clean questions
    const questions: EscapeQuestion[] = parsed.questions
      .slice(0, count)
      .map((q: any, i: number) => ({
        id: i + 1,
        contextPrompt: q.contextPrompt ?? "Реши задачата:",
        question: q.question ?? "",
        questionType: "multiple_choice" as const,
        options: Array.isArray(q.options) ? q.options : [],
        correctAnswer: q.correctAnswer ?? "",
        explanation: q.explanation ?? "",
      }))
      .filter((q: EscapeQuestion) =>
        q.question.trim() &&
        q.correctAnswer.trim() &&
        q.options.length >= 2 &&
        q.options.map((o: string) => o.trim().toLowerCase()).includes(q.correctAnswer.trim().toLowerCase())
      );

    if (questions.length < 3) throw new Error("Too few valid questions from AI");

    return {
      scenarioTitle: parsed.scenarioTitle ?? "Тайното приключение",
      story: parsed.story,
      questions,
    };
  } catch {
    // Fallback to static questions
    const fallback = FALLBACK[grade] ?? FALLBACK[3];
    return {
      scenarioTitle: "Тайната Стая",
      story:
        "Намираш се в тайна стая. Вратите са заключени. Единственият начин да излезеш е да решиш всички математически задачи. Всяка правилна задача отключва следващата врата. Дали ще успееш?",
      questions: fallback,
    };
  }
}

// ─── Route: POST /escape-room ─────────────────────────────────────────────────

router.post("/escape-room", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const grade = Number(req.body?.grade);
  if (!grade || grade < 1 || grade > 7) {
    res.status(400).json({ error: "Клас трябва да е между 1 и 7" });
    return;
  }

  try {
    const room = await generateEscapeRoom(grade);
    res.status(200).json(room);
  } catch (err) {
    req.log.error({ err }, "Error generating escape room");
    res.status(500).json({ error: "Грешка при генериране на стаята. Моля, опитайте отново." });
  }
});

export default router;
