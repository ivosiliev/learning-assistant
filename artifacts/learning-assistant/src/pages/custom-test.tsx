import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation, Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen, Calculator, Loader2, ChevronRight, ChevronLeft,
  CheckCircle2, XCircle, Trophy, AlertCircle, Lightbulb,
  BarChart3, RotateCcw, ArrowLeft, Sparkles, FlaskConical,
  Globe, Leaf, Clock
} from "lucide-react";

type Phase = "setup" | "loading" | "taking" | "submitting" | "results";
type QuestionType = "multiple_choice" | "true_false" | "short_answer" | "mixed";
type Difficulty = "easy" | "medium" | "hard";
type Mode = "practice" | "self_check" | "control";

interface CustomQuestion {
  id: number;
  taskNumber: number | null;
  question: string;
  questionType: "multiple_choice" | "true_false" | "short_answer";
  options: string[] | null;
  correctAnswer?: string;
  explanation?: string;
  skill: string;
  pointsMax: number;
}

interface ResultQuestion extends CustomQuestion {
  userAnswer: string;
  feedback: string;
  isCorrect: boolean;
  pointsEarned: number;
  correctAnswer: string;
}

interface TestSession {
  id: number;
  grade: number;
  subject: string;
  topic: string;
  difficulty: Difficulty;
  questionType: QuestionType;
  mode: Mode;
  questions: CustomQuestion[];
}

interface TestResult {
  id: number;
  score: number;
  percentage: number;
  totalPoints: number;
  totalMaxPoints: number;
  correctCount: number;
  wrongCount: number;
  questions: ResultQuestion[];
}

const SUBJECTS_BY_GRADE: Record<number, string[]> = {
  1: ["Български език и литература", "Математика", "Човекът и неговият свят"],
  2: ["Български език и литература", "Математика", "Човекът и неговият свят"],
  3: ["Български език и литература", "Математика", "Човекът и природата", "Човекът и обществото"],
  4: ["Български език и литература", "Математика", "Човекът и природата", "Човекът и обществото"],
  5: ["Български език и литература", "Математика", "История и цивилизация", "География и икономика", "Природни науки", "Английски език"],
  6: ["Български език и литература", "Математика", "История и цивилизация", "География и икономика", "Биология и здравно образование", "Физика и астрономия", "Химия и ООС", "Английски език"],
  7: ["Български език и литература", "Математика", "История и цивилизация", "География и икономика", "Биология и здравно образование", "Физика и астрономия", "Химия и ООС", "Английски език"],
};

const SUGGESTED_TOPICS: Record<string, string[]> = {
  "1-Български език и литература": ["Главна буква в началото на изречение", "Гласни и съгласни звукове", "Четене на срички", "Видове изречения (по интонация)"],
  "2-Български език и литература": ["Дума и изречение", "Разказ и описание", "Правопис на думи с ъ/а", "Сричкопренасяне"],
  "3-Български език и литература": ["Съществително (род, число, форми)", "Прилагателно (родово съгласуване)", "Глагол (лице, число)", "Видове изречения"],
  "4-Български език и литература": ["Части на речта (обобщение)", "Видове изречения", "Пряка реч", "Синоними и антоними"],
  "5-Български език и литература": ["Местоимения", "Глаголни времена (сегашно, минало)", "Главни части на изречението", "Анализ на текст"],
  "6-Български език и литература": ["Сложни изречения", "Причастия", "Числителни имена", "Литературни периоди – Възраждане"],
  "7-Български език и литература": ["Подготовка за НВО – четене с разбиране", "Видове подчинени изречения", "Правопис и пунктуация", "Преразказ и съчинение"],
  "1-Математика": ["Числата от 1 до 10", "Събиране и изваждане до 10", "Числата от 11 до 20", "Задачи с текст (до 10)"],
  "2-Математика": ["Събиране и изваждане до 100", "Умножение (таблица)", "Деление (начала)", "Геометрични фигури"],
  "3-Математика": ["Умножение и деление (таблица)", "Числата до 1000", "Периметър на многоъгълник", "Задачи с две действия"],
  "4-Математика": ["Деление с остатък", "Дроби (въведение)", "Мерни единици за дължина и маса", "Умножение на многоцифрени числа"],
  "5-Математика": ["Десетични дроби", "Обикновени дроби", "Пропорции", "Процент"],
  "6-Математика": ["Положителни и отрицателни числа", "Уравнения от вид ax+b=c", "Лице на геометрични фигури", "Степенуване"],
  "7-Математика": ["Алгебрични изрази", "Уравнения и неравенства", "Линейни функции", "Подготовка за НВО – математика"],
  "3-Човекът и природата": ["Растения и животни", "Сезони и времето", "Свойства на въздуха и водата", "Здравословен начин на живот"],
  "4-Човекът и природата": ["Жива и нежива природа", "Организмите и средата им на живот", "Физически явления (светлина, звук)", "Ориентиране в пространството"],
  "3-Човекът и обществото": ["Родният край", "Исторически личности на България", "Местните органи на власт", "Семейство и общество"],
  "4-Човекът и обществото": ["Освобождението на България", "Народни будители", "Конституцията на България", "Символи на държавата"],
  "5-История и цивилизация": ["Древни цивилизации (Египет, Гърция, Рим)", "Траки и прабългари", "Създаване на Българската държава", "Средновековна България"],
  "6-История и цивилизация": ["Средновековна Европа", "Османско владичество", "Българско национално Възраждане", "Хайдутско движение"],
  "7-История и цивилизация": ["Освобождението на България (1878)", "Балканските войни", "Илинденско-Преображенско въстание", "Борбата за независимост"],
  "5-География и икономика": ["Географска карта и ориентиране", "Земята като планета", "Литосфера и релеф", "Атмосфера и климат"],
  "6-География и икономика": ["Континенти и океани", "Европа – природа и страни", "Стопанство на Европа", "Балканския полуостров"],
  "7-География и икономика": ["Природни зони на България", "Реки и езера в България", "Стопанство на България", "Областни градове"],
  "5-Природни науки": ["Клетката – основна единица на живота", "Растителни организми", "Животински организми", "Гъби и бактерии"],
  "6-Биология и здравно образование": ["Биология на клетката", "Растенията – строеж и функции", "Животновъдство и земеделие", "Екосистеми"],
  "7-Биология и здравно образование": ["Човешкото тяло – системи", "Нервна система", "Кръвоносна система", "Здравословно хранене"],
  "6-Физика и астрономия": ["Механично движение", "Сила и взаимодействие", "Налягане", "Топлинни явления"],
  "7-Физика и астрономия": ["Електричество – основни понятия", "Магнетизъм", "Светлинни явления", "Звук и акустика"],
  "6-Химия и ООС": ["Вещества и смеси", "Физични и химични свойства", "Чиста вода и въздух", "Периодична таблица (начала)"],
  "7-Химия и ООС": ["Химични реакции", "Киселини и основи", "Соли", "Опазване на околната среда"],
  "5-Английски език": ["Present Simple / Present Continuous", "Past Simple", "Описание на хора и места", "Ежедневни теми (храна, спорт)"],
  "6-Английски език": ["Present Perfect", "Модални глаголи", "Условни изречения (тип 1)", "Описание на преживявания"],
  "7-Английски език": ["Past Perfect", "Пасивен залог", "Reported Speech", "Подготовка за изпит"],
};

const SUBJECT_ICONS: Record<string, JSX.Element> = {
  "Български език и литература": <BookOpen className="w-4 h-4" />,
  "Математика": <Calculator className="w-4 h-4" />,
  "История и цивилизация": <Clock className="w-4 h-4" />,
  "География и икономика": <Globe className="w-4 h-4" />,
  "Природни науки": <Leaf className="w-4 h-4" />,
  "Биология и здравно образование": <Leaf className="w-4 h-4" />,
  "Физика и астрономия": <Sparkles className="w-4 h-4" />,
  "Химия и ООС": <FlaskConical className="w-4 h-4" />,
  "Английски език": <Globe className="w-4 h-4" />,
  "Човекът и неговият свят": <Leaf className="w-4 h-4" />,
  "Човекът и природата": <Leaf className="w-4 h-4" />,
  "Човекът и обществото": <Globe className="w-4 h-4" />,
};

function getGrade(score: number) {
  if (score >= 91) return { grade: "6", label: "Отличен", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20" };
  if (score >= 76) return { grade: "5", label: "Много добър", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" };
  if (score >= 56) return { grade: "4", label: "Добър", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-900/20" };
  if (score >= 31) return { grade: "3", label: "Среден", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900/20" };
  return { grade: "2", label: "Слаб", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-900/20" };
}

function getResultFeedback(score: number): string {
  if (score >= 91) return "Отлично представяне! Владееш материала много добре. Продължавай така!";
  if (score >= 76) return "Много добър резултат! Имаш солидни знания по темата. С малко практика ще стигнеш до отличен!";
  if (score >= 56) return "Добър резултат! Познаваш основните неща, но има какво да затвърдиш.";
  if (score >= 31) return "Средно представяне. Препоръчваме да повториш темата и да опиташ отново.";
  return "Темата изисква повече внимание. Върни се към учебника и опитай пак — ще се получи!";
}

export default function CustomTestPage() {
  const { id } = useParams<{ id: string }>();
  if (id) return <TakeExistingTest id={Number(id)} />;
  return <CustomTestFlow />;
}

function TakeExistingTest({ id }: { id: number }) {
  const [, setLocation] = useLocation();

  const { data, isLoading, error } = useQuery({
    queryKey: ["custom-test", id],
    queryFn: async () => {
      const res = await fetch(`/api/custom-test/${id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Not found");
      return res.json();
    },
  });

  // Redirect to setup if not completed or on error
  useEffect(() => {
    if (error) setLocation("/custom-test");
  }, [error]);

  if (isLoading) {
    return (
      <div className="p-12 flex flex-col items-center justify-center gap-4 min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium">Зарежда се тестът...</p>
      </div>
    );
  }

  if (!data) return null;

  // Not yet completed — send to setup
  if (!data.completedAt) {
    setLocation("/custom-test");
    return null;
  }

  // Reconstruct session and result from stored data
  const session: TestSession = {
    id: data.id,
    grade: data.grade,
    subject: data.subject,
    topic: data.topic,
    difficulty: data.difficulty,
    questionType: data.questionType,
    mode: data.mode,
    questions: data.questions,
  };

  const correctCount = data.questions.filter((q: any) => !!q.isCorrect).length;
  const wrongCount = data.questions.length - correctCount;
  const totalMaxPoints = data.questions.reduce((s: number, q: any) => s + (q.pointsMax || 1), 0);
  const totalPoints = data.questions.reduce((s: number, q: any) => s + (q.pointsEarned || 0), 0);
  const score = data.score ?? Math.round((totalPoints / Math.max(totalMaxPoints, 1)) * 100);

  const result: TestResult = {
    id: data.id,
    score,
    percentage: score,
    totalPoints,
    totalMaxPoints,
    correctCount,
    wrongCount,
    questions: data.questions,
  };

  return (
    <ResultsScreen
      result={result}
      session={session}
      onNewTest={() => setLocation("/custom-test")}
      onSameTopicAgain={() => setLocation("/custom-test")}
    />
  );
}

function CustomTestFlow() {
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState<Phase>("setup");
  const [session, setSession] = useState<TestSession | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Separate state for loading-phase AI errors (shows retry button, stays on loading screen)
  const [loadError, setLoadError] = useState<string | null>(null);

  const [form, setForm] = useState({
    grade: 4,
    subject: "Математика",
    topic: "",
    questionCount: 10,
    difficulty: "medium" as Difficulty,
    questionType: "multiple_choice" as QuestionType,
    mode: "self_check" as Mode,
  });

  const subjects = SUBJECTS_BY_GRADE[form.grade] ?? [];
  const topicKey = `${form.grade}-${form.subject}`;
  const suggestedTopics = SUGGESTED_TOPICS[topicKey] ?? [];

  function handleGradeChange(g: number) {
    const newSubjects = SUBJECTS_BY_GRADE[g] ?? [];
    setForm(f => ({
      ...f,
      grade: g,
      subject: newSubjects.includes(f.subject) ? f.subject : newSubjects[0] ?? "",
      topic: "",
    }));
  }

  function handleSubjectChange(s: string) {
    setForm(f => ({ ...f, subject: s, topic: "" }));
  }

  async function handleGenerate() {
    if (!form.topic.trim()) {
      setError("Моля, въведи тема или избери от предложенията.");
      return;
    }
    setError(null);
    setLoadError(null);
    setPhase("loading");

    try {
      const res = await fetch("/api/custom-test", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grade: form.grade,
          subject: form.subject,
          topic: form.topic.trim(),
          questionCount: form.questionCount,
          difficulty: form.difficulty,
          questionType: form.questionType,
          mode: form.mode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === "TEST_LIMIT") {
          // Subscription limit — go back to setup with message
          setError(`Достигна лимита от ${data.limit} теста. Надгради абонамента за неограничен достъп.`);
          setPhase("setup");
        } else {
          // AI generation error — stay on loading screen, show retry button
          setLoadError(data.error ?? "AI не успя да генерира въпроси. Опитай отново.");
        }
        return;
      }
      setSession(data);
      setPhase("taking");
    } catch {
      setLoadError("Грешка при връзката. Провери интернета и опитай пак.");
    }
  }

  async function handleSubmit(answers: Record<number, string>) {
    if (!session) return;
    setPhase("submitting");
    try {
      const answersArr = session.questions.map(q => ({
        questionId: q.id,
        answer: answers[q.id] ?? "",
      }));
      const res = await fetch(`/api/custom-test/${session.id}/submit`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: answersArr }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Грешка при предаване на теста.");
        setPhase("taking");
        return;
      }
      setResult(data);
      setPhase("results");
    } catch {
      setError("Грешка при предаване. Опитай пак.");
      setPhase("taking");
    }
  }

  function handleNewTest() {
    setSession(null);
    setResult(null);
    setError(null);
    setLoadError(null);
    setPhase("setup");
  }

  function handleSameTopicAgain() {
    setSession(null);
    setResult(null);
    setError(null);
    setLoadError(null);
    handleGenerate();
  }

  if (phase === "setup") {
    return (
      <SetupScreen
        form={form}
        setForm={setForm}
        subjects={subjects}
        suggestedTopics={suggestedTopics}
        onGradeChange={handleGradeChange}
        onSubjectChange={handleSubjectChange}
        onGenerate={handleGenerate}
        error={error}
      />
    );
  }

  if (phase === "loading") {
    if (loadError) {
      // AI error state — show retry button without going back to setup
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8 max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-black mb-2">Генерирането не успя</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{loadError}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button onClick={handleGenerate} className="flex-1 rounded-2xl gap-2 font-bold">
              <RotateCcw className="w-4 h-4" />
              Опитай отново
            </Button>
            <Button onClick={handleNewTest} variant="outline" className="flex-1 rounded-2xl gap-2">
              <ArrowLeft className="w-4 h-4" />
              Промени настройките
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-primary animate-pulse" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-display font-black mb-2">Генерирам теста...</h2>
          <p className="text-muted-foreground">AI изготвя въпроси по {form.subject} за {form.grade}. клас</p>
          <p className="text-sm text-muted-foreground mt-1">Тема: „{form.topic}"</p>
        </div>
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if ((phase === "taking" || phase === "submitting") && session) {
    return (
      <TakingScreen
        session={session}
        onSubmit={handleSubmit}
        submitting={phase === "submitting"}
        error={error}
      />
    );
  }

  if (phase === "results" && result && session) {
    return (
      <ResultsScreen
        result={result}
        session={session}
        onNewTest={handleNewTest}
        onSameTopicAgain={handleSameTopicAgain}
      />
    );
  }

  return null;
}

interface SetupScreenProps {
  form: {
    grade: number;
    subject: string;
    topic: string;
    questionCount: number;
    difficulty: Difficulty;
    questionType: QuestionType;
    mode: Mode;
  };
  setForm: (fn: (f: any) => any) => void;
  subjects: string[];
  suggestedTopics: string[];
  onGradeChange: (g: number) => void;
  onSubjectChange: (s: string) => void;
  onGenerate: () => void;
  error: string | null;
}

function SetupScreen({ form, setForm, subjects, suggestedTopics, onGradeChange, onSubjectChange, onGenerate, error }: SetupScreenProps) {
  const canGenerate = form.topic.trim().length > 0;

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-8">
        <Link href="/test-mode">
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" />
            Назад към тестовете
          </button>
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-black tracking-tight">Генерирай тест за самоподготовка</h1>
            <p className="text-sm text-muted-foreground">За ученици от I до VII клас · Съобразен с учебните програми на МОН</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <Card className="p-6 rounded-2xl border-border/50">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center font-black">1</span>
            Клас и предмет
          </h2>

          <div className="mb-5">
            <Label className="text-sm font-semibold mb-3 block">Клас</Label>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map(g => (
                <button
                  key={g}
                  onClick={() => onGradeChange(g)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${
                    form.grade === g
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {g}. клас
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-semibold mb-3 block">Предмет</Label>
            <div className="flex flex-wrap gap-2">
              {subjects.map(s => (
                <button
                  key={s}
                  onClick={() => onSubjectChange(s)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                    form.subject === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {SUBJECT_ICONS[s] ?? <BookOpen className="w-4 h-4" />}
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/50">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center font-black">2</span>
            Тема / Урок
          </h2>

          {suggestedTopics.length > 0 && (
            <div className="mb-4">
              <Label className="text-xs text-muted-foreground font-semibold mb-2 block">Предложени теми:</Label>
              <div className="flex flex-wrap gap-2">
                {suggestedTopics.map(t => (
                  <button
                    key={t}
                    onClick={() => setForm((f: any) => ({ ...f, topic: t }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      form.topic === t
                        ? "bg-primary/15 border-primary text-primary"
                        : "border-border hover:border-primary/40 hover:bg-primary/5 text-muted-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <Label className="text-sm font-semibold mb-2 block">
              Или въведи тема сам:
            </Label>
            <Input
              value={form.topic}
              onChange={e => setForm((f: any) => ({ ...f, topic: e.target.value }))}
              placeholder={`Напр. „${suggestedTopics[0] ?? "Видове изречения"}"`}
              className="rounded-xl"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Бъди конкретен — AI генерира по-точни въпроси за конкретна тема.
            </p>
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/50">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center font-black">3</span>
            Настройки на теста
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-semibold mb-3 block">Брой въпроси</Label>
              <div className="flex gap-2">
                {[5, 10, 15, 20].map(n => (
                  <button
                    key={n}
                    onClick={() => setForm((f: any) => ({ ...f, questionCount: n }))}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                      form.questionCount === n
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-semibold mb-3 block">Трудност</Label>
              <div className="flex gap-2">
                {([
                  { value: "easy", label: "Лесно" },
                  { value: "medium", label: "Средно" },
                  { value: "hard", label: "Трудно" },
                ] as const).map(d => (
                  <button
                    key={d.value}
                    onClick={() => setForm((f: any) => ({ ...f, difficulty: d.value }))}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                      form.difficulty === d.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-semibold mb-3 block">Тип въпроси</Label>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { value: "multiple_choice", label: "Множествен избор" },
                  { value: "true_false", label: "Вярно/Грешно" },
                  { value: "short_answer", label: "Свободен отговор" },
                  { value: "mixed", label: "Смесен" },
                ] as const).map(qt => (
                  <button
                    key={qt.value}
                    onClick={() => setForm((f: any) => ({ ...f, questionType: qt.value }))}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all text-center ${
                      form.questionType === qt.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    {qt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-semibold mb-3 block">Режим</Label>
              <div className="space-y-2">
                {([
                  { value: "practice", label: "Упражнение", desc: "Обяснение след всеки въпрос" },
                  { value: "self_check", label: "Самопроверка", desc: "Резултат накрая" },
                  { value: "control", label: "Контролен тест", desc: "Без подсказки, без връщане" },
                ] as const).map(m => (
                  <button
                    key={m.value}
                    onClick={() => setForm((f: any) => ({ ...f, mode: m.value }))}
                    className={`w-full text-left py-2.5 px-3 rounded-xl border-2 transition-all ${
                      form.mode === m.value
                        ? "bg-primary/10 border-primary"
                        : "border-border hover:border-primary/40 hover:bg-primary/5"
                    }`}
                  >
                    <span className={`text-sm font-bold ${form.mode === m.value ? "text-primary" : ""}`}>{m.label}</span>
                    <p className={`text-xs mt-0.5 ${form.mode === m.value ? "text-primary/70" : "text-muted-foreground"}`}>{m.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <Button
          onClick={onGenerate}
          disabled={!canGenerate}
          size="lg"
          className="w-full rounded-2xl text-base font-bold h-14 gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Генерирай тест
        </Button>
      </div>
    </div>
  );
}

function TakingScreen({
  session,
  onSubmit,
  submitting,
  error,
}: {
  session: TestSession;
  onSubmit: (answers: Record<number, string>) => void;
  submitting: boolean;
  error: string | null;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [shownFeedback, setShownFeedback] = useState<Record<number, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);

  const questions = session.questions;
  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const isPractice = session.mode === "practice";
  const isControl = session.mode === "control";

  const currentAnswer = answers[current?.id] ?? "";
  const feedbackShown = shownFeedback[current?.id] ?? false;

  function selectAnswer(qId: number, answer: string) {
    if (answers[qId] !== undefined && (isPractice || isControl)) return;
    setAnswers(a => ({ ...a, [qId]: answer }));
    if (isPractice) {
      setShownFeedback(s => ({ ...s, [qId]: true }));
    }
  }

  function goNext() {
    if (!isLast) {
      setCurrentIndex(i => i + 1);
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function goPrev() {
    if (!isControl) {
      setCurrentIndex(i => Math.max(0, i - 1));
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleSubmit() {
    onSubmit(answers);
  }

  if (!current) return null;

  const isPracticeAnswered = isPractice && currentAnswer && feedbackShown;
  const isCorrectInPractice = isPractice && feedbackShown && currentAnswer === current.correctAnswer;

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto w-full animate-in fade-in duration-300" ref={topRef}>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="font-semibold text-muted-foreground">{session.subject} · {session.grade}. клас</span>
          <span className="font-bold text-primary">{currentIndex + 1} / {questions.length}</span>
        </div>
        <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">Тема: „{session.topic}"</span>
          <span className="text-xs text-muted-foreground">{answeredCount} от {questions.length} отговорени</span>
        </div>
      </div>

      <Card className="p-6 md:p-8 rounded-2xl border-2 border-border/50 mb-4">
        <div className="flex items-start gap-3 mb-6">
          <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-black text-sm shrink-0 mt-0.5">
            {currentIndex + 1}
          </span>
          <div className="flex-1">
            {current.skill && (
              <Badge variant="outline" className="mb-3 text-xs font-semibold">
                {current.skill}
              </Badge>
            )}
            <p className="text-base md:text-lg font-semibold leading-relaxed">{current.question}</p>
          </div>
        </div>

        {current.questionType === "multiple_choice" && current.options && (
          <div className="space-y-2">
            {current.options.map(opt => {
              const isSelected = currentAnswer === opt;
              const isRight = isPractice && feedbackShown && opt === current.correctAnswer;
              const isWrong = isPractice && feedbackShown && isSelected && opt !== current.correctAnswer;
              return (
                <button
                  key={opt}
                  onClick={() => selectAnswer(current.id, opt)}
                  disabled={isPractice && !!feedbackShown}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium ${
                    isRight ? "bg-green-50 dark:bg-green-900/20 border-green-400 text-green-800 dark:text-green-300"
                    : isWrong ? "bg-red-50 dark:bg-red-900/20 border-red-400 text-red-800 dark:text-red-300"
                    : isSelected ? "bg-primary/10 border-primary text-primary"
                    : "border-border hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {isPractice && feedbackShown && isRight && <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />}
                    {isPractice && feedbackShown && isWrong && <XCircle className="w-4 h-4 text-red-600 shrink-0" />}
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {current.questionType === "true_false" && (
          <div className="grid grid-cols-2 gap-3">
            {["Вярно", "Грешно"].map(opt => {
              const isSelected = currentAnswer === opt;
              const isRight = isPractice && feedbackShown && opt === current.correctAnswer;
              const isWrong = isPractice && feedbackShown && isSelected && opt !== current.correctAnswer;
              return (
                <button
                  key={opt}
                  onClick={() => selectAnswer(current.id, opt)}
                  disabled={isPractice && !!feedbackShown}
                  className={`p-5 rounded-xl border-2 text-center font-bold transition-all ${
                    isRight ? "bg-green-50 dark:bg-green-900/20 border-green-400 text-green-700 dark:text-green-300"
                    : isWrong ? "bg-red-50 dark:bg-red-900/20 border-red-400 text-red-700 dark:text-red-300"
                    : isSelected ? "bg-primary/10 border-primary text-primary"
                    : "border-border hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  {opt === "Вярно" ? "✓ Вярно" : "✗ Грешно"}
                </button>
              );
            })}
          </div>
        )}

        {current.questionType === "short_answer" && (
          <div>
            <Textarea
              value={currentAnswer}
              onChange={e => {
                if (isControl && answers[current.id] !== undefined) return;
                setAnswers(a => ({ ...a, [current.id]: e.target.value }));
              }}
              placeholder="Напиши отговора тук..."
              className="min-h-[100px] rounded-xl resize-none"
              disabled={isPractice && feedbackShown}
            />
            {isPractice && !feedbackShown && currentAnswer.trim() && (
              <Button
                onClick={() => setShownFeedback(s => ({ ...s, [current.id]: true }))}
                className="mt-3 rounded-xl"
                variant="outline"
              >
                Провери отговора
              </Button>
            )}
          </div>
        )}

        {isPractice && feedbackShown && (
          <div className={`mt-5 p-4 rounded-xl border-2 ${
            isCorrectInPractice
              ? "bg-green-50 dark:bg-green-900/20 border-green-300"
              : "bg-orange-50 dark:bg-orange-900/20 border-orange-300"
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {isCorrectInPractice
                ? <CheckCircle2 className="w-5 h-5 text-green-600" />
                : <XCircle className="w-5 h-5 text-orange-600" />}
              <span className={`font-bold ${isCorrectInPractice ? "text-green-700 dark:text-green-400" : "text-orange-700 dark:text-orange-400"}`}>
                {isCorrectInPractice ? "Верен отговор!" : "Грешен отговор"}
              </span>
            </div>
            {!isCorrectInPractice && current.correctAnswer && (
              <p className="text-sm text-orange-800 dark:text-orange-300 mb-2">
                <strong>Верният отговор:</strong> {current.correctAnswer}
              </p>
            )}
            {current.explanation && (
              <div className="flex items-start gap-2 mt-2 pt-2 border-t border-current/20">
                <Lightbulb className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
                <p className="text-sm text-muted-foreground">{current.explanation}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          onClick={goPrev}
          disabled={currentIndex === 0 || isControl}
          className="rounded-xl gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Предишен
        </Button>

        <div className="flex gap-2 flex-1 justify-end">
          {!isLast && (
            <Button
              onClick={goNext}
              disabled={isPractice && !feedbackShown && !currentAnswer}
              className="rounded-xl gap-2"
            >
              Следващ
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
          {isLast && (
            <Button
              onClick={handleSubmit}
              disabled={submitting || !allAnswered}
              className="rounded-xl gap-2 bg-green-600 hover:bg-green-700 text-white"
            >
              {submitting
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Оценявам...</>
                : <><CheckCircle2 className="w-4 h-4" /> Предай теста</>}
            </Button>
          )}
        </div>
      </div>

      {!allAnswered && isLast && (
        <p className="text-center text-sm text-muted-foreground mt-3">
          Отговори на всички въпроси преди да предадеш.
        </p>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 rounded-xl text-red-600 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="mt-6 flex gap-1.5 justify-center flex-wrap">
        {questions.map((q, i) => {
          const answered = answers[q.id] !== undefined;
          const isCurrent = i === currentIndex;
          return (
            <button
              key={q.id}
              onClick={() => !isControl ? setCurrentIndex(i) : (i <= currentIndex && setCurrentIndex(i))}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                isCurrent ? "bg-primary text-primary-foreground"
                : answered ? "bg-primary/20 text-primary"
                : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResultsScreen({
  result,
  session,
  onNewTest,
  onSameTopicAgain,
}: {
  result: TestResult;
  session: TestSession;
  onNewTest: () => void;
  onSameTopicAgain: () => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const gradeInfo = getGrade(result.score);
  const feedback = getResultFeedback(result.score);

  // Use server-computed counts when available, fall back to local computation
  const correctCount = result.correctCount ?? result.questions.filter(q => q.isCorrect).length;
  const wrongCount = result.wrongCount ?? (result.questions.length - correctCount);

  const weakSkills = Array.from(
    new Set(result.questions.filter(q => !q.isCorrect && q.skill).map(q => q.skill))
  );

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto w-full animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 ${gradeInfo.bg}`}>
          <Trophy className={`w-12 h-12 ${gradeInfo.color}`} />
        </div>

        <h2 className="text-3xl font-display font-black mb-1">Резултат от теста</h2>
        <p className="text-muted-foreground">{session.subject} · {session.grade}. клас · „{session.topic}"</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className={`p-5 rounded-2xl text-center ${gradeInfo.bg}`}>
          <div className={`text-5xl font-black ${gradeInfo.color}`}>{result.score}%</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Успеваемост</div>
        </Card>
        <Card className="p-5 rounded-2xl text-center bg-green-50 dark:bg-green-900/20">
          <div className="text-4xl font-black text-green-600 dark:text-green-400">{correctCount}</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Верни</div>
        </Card>
        <Card className="p-5 rounded-2xl text-center bg-red-50 dark:bg-red-900/20">
          <div className="text-4xl font-black text-red-600 dark:text-red-400">{wrongCount}</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Грешни</div>
        </Card>
      </div>

      <Card className={`p-5 rounded-2xl mb-6 ${gradeInfo.bg} border-0`}>
        <div className="flex items-center gap-3">
          <div className={`text-4xl font-black ${gradeInfo.color}`}>{gradeInfo.grade}</div>
          <div>
            <div className={`font-bold text-lg ${gradeInfo.color}`}>{gradeInfo.label}</div>
            <p className="text-sm text-muted-foreground">{feedback}</p>
          </div>
        </div>
      </Card>

      {weakSkills.length > 0 && (
        <Card className="p-5 rounded-2xl mb-6 border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/10">
          <h3 className="font-bold text-sm text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Теми за затвърждаване
          </h3>
          <div className="flex flex-wrap gap-2">
            {weakSkills.map(skill => (
              <Badge key={skill} variant="outline" className="text-xs border-orange-300 text-orange-700 dark:text-orange-400">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      <div className="mb-6">
        <button
          onClick={() => setShowAll(s => !s)}
          className="w-full text-left font-bold text-sm py-3 px-4 bg-muted rounded-xl flex items-center justify-between"
        >
          Преглед на всички въпроси
          <ChevronRight className={`w-4 h-4 transition-transform ${showAll ? "rotate-90" : ""}`} />
        </button>

        {showAll && (
          <div className="mt-3 space-y-3">
            {result.questions.map((q, i) => (
              <Card key={q.id} className={`p-4 rounded-xl border-2 ${
                q.isCorrect
                  ? "border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/10"
                  : "border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10"
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    q.isCorrect ? "bg-green-100 dark:bg-green-800" : "bg-red-100 dark:bg-red-800"
                  }`}>
                    {q.isCorrect
                      ? <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                      : <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold mb-2 leading-snug">{i + 1}. {q.question}</p>
                    <div className="space-y-1 text-xs">
                      <p><span className="text-muted-foreground">Твоят отговор: </span>
                        <span className={q.isCorrect ? "text-green-700 dark:text-green-400 font-semibold" : "text-red-700 dark:text-red-400 font-semibold"}>
                          {q.userAnswer || "–"}
                        </span>
                      </p>
                      {!q.isCorrect && (
                        <p><span className="text-muted-foreground">Верен отговор: </span>
                          <span className="text-green-700 dark:text-green-400 font-semibold">{q.correctAnswer}</span>
                        </p>
                      )}
                      {q.feedback && (
                        <p className="text-muted-foreground mt-2 flex items-start gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          {q.feedback}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={onSameTopicAgain}
          className="flex-1 rounded-2xl gap-2 font-bold"
        >
          <RotateCcw className="w-4 h-4" />
          Нов тест по същата тема
        </Button>
        <Button
          onClick={onNewTest}
          variant="outline"
          className="flex-1 rounded-2xl gap-2 font-bold"
        >
          <Sparkles className="w-4 h-4" />
          Нов тест
        </Button>
      </div>

      <Link href="/test-mode">
        <button className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors py-2 flex items-center justify-center gap-1.5">
          <ArrowLeft className="w-4 h-4" />
          Назад към тестовете
        </button>
      </Link>
    </div>
  );
}
