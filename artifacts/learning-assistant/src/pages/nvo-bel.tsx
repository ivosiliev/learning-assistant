import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useLocation, Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/markdown";
import {
  Loader2, BookOpen, Clock, CheckCircle2, XCircle, ChevronRight,
  ChevronLeft, AlertTriangle, Trophy, BarChart3, FileText, PenLine, Star,
  Pencil, BookMarked
} from "lucide-react";

interface NVOQuestion {
  id: number;
  taskNumber: number | null;
  question: string;
  questionType: string;
  options: string[] | null;
  correctAnswer?: string;
  userAnswer?: string | null;
  feedback?: string | null;
  isCorrect?: boolean | null;
  pointsMax: number | null;
  pointsEarned?: number | null;
}

interface NVOExam {
  id: number;
  topic: string;
  examType: string;
  score?: number | null;
  completedAt?: string | null;
  createdAt: string;
  questions: NVOQuestion[];
}

function useTimer(seconds: number, active: boolean) {
  const [remaining, setRemaining] = useState(seconds);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setRemaining(r => Math.max(0, r - 1));
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active]);

  const reset = useCallback((s: number) => setRemaining(s), []);
  const minutes = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  const isLow = remaining < 300 && remaining > 0;
  const isOut = remaining === 0;

  return { display, isLow, isOut, reset, remaining };
}

function getNVOGrade(score: number): { grade: string; label: string; color: string } {
  if (score >= 91) return { grade: "6", label: "Отличен", color: "text-green-600 dark:text-green-400" };
  if (score >= 76) return { grade: "5", label: "Много добър", color: "text-blue-600 dark:text-blue-400" };
  if (score >= 56) return { grade: "4", label: "Добър", color: "text-yellow-600 dark:text-yellow-400" };
  if (score >= 31) return { grade: "3", label: "Среден", color: "text-orange-600 dark:text-orange-400" };
  return { grade: "2", label: "Слаб", color: "text-red-600 dark:text-red-400" };
}

export default function NVOBelPage() {
  const { id } = useParams<{ id: string }>();
  if (id) return <TakeExam id={Number(id)} />;
  return <ExamIntro />;
}

function ExamIntro() {
  const [, setLocation] = useLocation();
  const [testLimitError, setTestLimitError] = useState<{ used: number; limit: number } | null>(null);

  const generate = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/nvo-bel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json();
        if (res.status === 429 && data.error === "TEST_LIMIT") {
          throw Object.assign(new Error("TEST_LIMIT"), { data });
        }
        throw new Error("Failed to generate");
      }
      return res.json() as Promise<{ id: number }>;
    },
    onSuccess: (data) => setLocation(`/nvo-bel/${data.id}`),
    onError: (err: any) => {
      if (err.message === "TEST_LIMIT") {
        setTestLimitError({ used: err.data?.used, limit: err.data?.limit });
      }
    },
  });

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-8">
        <Link href="/test-mode">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium mb-6">
            <ChevronLeft className="w-4 h-4" />
            Практически тестове
          </button>
        </Link>
        <div className="text-center">
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">
            НВО – БЕЛ
          </h1>
          <p className="text-lg text-muted-foreground mt-3">
            Български език и литература след VII клас
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "25 задачи", sub: "в 2 части", icon: FileText },
          { label: "100 точки", sub: "максимален бал", icon: Star },
          { label: "75 мин.", sub: "Първа част", icon: Clock },
          { label: "90 мин.", sub: "Втора част", icon: Clock },
        ].map(({ label, sub, icon: Icon }) => (
          <Card key={label} className="p-4 text-center rounded-2xl border-border/50">
            <Icon className="w-5 h-5 text-secondary mx-auto mb-2" />
            <div className="font-black text-lg">{label}</div>
            <div className="text-xs text-muted-foreground">{sub}</div>
          </Card>
        ))}
      </div>

      <Card className="p-6 rounded-[2rem] border-border/50 mb-6">
        <h2 className="font-black text-xl mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-secondary" />
          Структура на изпита
        </h2>
        <div className="space-y-3">
          <div className="p-4 bg-secondary/5 rounded-2xl border border-secondary/20">
            <div className="font-bold text-secondary mb-3">Първа Ч А С Т – 75 минути (54 точки)</div>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Задачи 1–12: четене с разбиране + граматика (МС)</span>
                <span className="font-bold text-foreground">12 × 2 т. = 24 т.</span>
              </div>
              <div className="flex justify-between">
                <span>Задачи 13–16: кратък свободен отговор</span>
                <span className="font-bold text-foreground">4 × 1 т. = 4 т.</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-red-500" />
                  Задача 17: корекция на 14 грешки
                </span>
                <span className="font-bold text-foreground">14 т.</span>
              </div>
              <div className="flex justify-between">
                <span>Задачи 18–23: литература (МС)</span>
                <span className="font-bold text-foreground">6 × 2 т. = 12 т.</span>
              </div>
            </div>
          </div>
          <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-2xl border border-amber-200 dark:border-amber-800/50">
            <div className="font-bold text-amber-700 dark:text-amber-400 mb-3">Втора Ч А С Т – 90 минути (46 точки)</div>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Задача 24: разширен свободен отговор (3–4 изр.)</span>
                <span className="font-bold text-foreground">6 т.</span>
              </div>
              <div className="flex justify-between">
                <span>Задача 25: подробен преразказ на непознат текст</span>
                <span className="font-bold text-foreground">40 т.</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-2 mb-6 text-sm text-muted-foreground">
        <div className="flex justify-between px-1">
          <span>91–100 т.</span><span className="font-bold text-green-600">Отличен (6)</span>
        </div>
        <div className="flex justify-between px-1">
          <span>76–90 т.</span><span className="font-bold text-blue-600">Много добър (5)</span>
        </div>
        <div className="flex justify-between px-1">
          <span>56–75 т.</span><span className="font-bold text-yellow-600">Добър (4)</span>
        </div>
        <div className="flex justify-between px-1">
          <span>31–55 т.</span><span className="font-bold text-orange-600">Среден (3)</span>
        </div>
        <div className="flex justify-between px-1">
          <span>0–30 т.</span><span className="font-bold text-red-600">Слаб (2)</span>
        </div>
      </div>

      {testLimitError && (
        <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl mb-4 animate-in fade-in">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-bold text-amber-800 dark:text-amber-200 text-sm">
              Достигнат лимит ({testLimitError.used}/{testLimitError.limit} теста тази седмица)
            </p>
            <p className="text-amber-700 dark:text-amber-300 text-xs mt-0.5">Надгради плана си за неограничени тестове</p>
          </div>
          <Link href="/pricing">
            <Button size="sm" className="rounded-xl text-xs">Планове</Button>
          </Link>
        </div>
      )}

      <Button
        onClick={() => generate.mutate()}
        disabled={generate.isPending}
        className="w-full h-16 rounded-2xl text-xl font-bold shadow-xl shadow-secondary/20 hover:-translate-y-1 transition-all bg-gradient-to-r from-secondary to-secondary/80 text-white border-0"
      >
        {generate.isPending ? (
          <span className="flex items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin" />
            Генерира се изпитът...
          </span>
        ) : "Генерирай изпит"}
      </Button>
      {generate.isPending && (
        <p className="text-center text-sm text-muted-foreground mt-3 animate-pulse">
          AI генерира 25 автентични задачи по учебната програма... (~30 секунди)
        </p>
      )}
    </div>
  );
}

function TakeExam({ id }: { id: number }) {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState<"part1" | "part2" | "submitting" | "results">("part1");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<NVOExam | null>(null);

  const timer1 = useTimer(75 * 60, phase === "part1");
  const timer2 = useTimer(90 * 60, phase === "part2");

  const { data: exam, isLoading, error } = useQuery<NVOExam>({
    queryKey: ["nvo-bel", id],
    queryFn: async () => {
      const res = await fetch(`/api/nvo-bel/${id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Not found");
      return res.json();
    },
  });

  const submit = useMutation({
    mutationFn: async () => {
      setPhase("submitting");
      const formattedAnswers = Object.entries(answers).map(([qId, answer]) => ({
        questionId: Number(qId),
        answer,
      }));
      const res = await fetch(`/api/nvo-bel/${id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ answers: formattedAnswers }),
      });
      if (!res.ok) throw new Error("Submit failed");
      return res.json() as Promise<NVOExam>;
    },
    onSuccess: (data) => {
      setResults(data);
      setPhase("results");
      queryClient.invalidateQueries({ queryKey: ["nvo-bel", id] });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: () => setPhase("part2"),
  });

  useEffect(() => {
    if (exam?.completedAt) {
      setResults(exam as any);
      setPhase("results");
    }
  }, [exam]);

  if (isLoading) {
    return (
      <div className="p-12 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-secondary" />
        <p className="text-muted-foreground font-medium">Зарежда се изпитът...</p>
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="p-12 text-center">
        <p className="text-xl text-muted-foreground">Изпитът не е намерен.</p>
        <Link href="/nvo-bel">
          <Button className="mt-4">Нов изпит</Button>
        </Link>
      </div>
    );
  }

  if (phase === "submitting") {
    return (
      <div className="p-12 flex flex-col items-center justify-center gap-6 min-h-[60vh]">
        <Loader2 className="w-16 h-16 animate-spin text-secondary" />
        <div className="text-center">
          <h2 className="text-2xl font-black mb-2">Оценяване...</h2>
          <p className="text-muted-foreground">AI анализира отговорите ти по официалните критерии (~30 секунди)</p>
        </div>
      </div>
    );
  }

  if (phase === "results" && results) {
    return <ResultsView exam={results} onNewExam={() => setLocation("/nvo-bel")} />;
  }

  const part1Qs = exam.questions.filter(q => (q.taskNumber ?? 0) <= 23);
  const part2Qs = exam.questions.filter(q => (q.taskNumber ?? 0) > 23);

  const textMcQs = part1Qs.filter(q => q.questionType === "multiple_choice" && (q.taskNumber ?? 0) <= 12);
  const textSaQs = part1Qs.filter(q => q.questionType === "short_answer" && (q.taskNumber ?? 0) >= 13 && (q.taskNumber ?? 0) <= 16);
  const errorCorrQ = part1Qs.find(q => q.questionType === "error_correction");
  const litMcQs = part1Qs.filter(q => q.questionType === "multiple_choice" && (q.taskNumber ?? 0) >= 18);

  const answeredPart1 = part1Qs.filter(q => answers[q.id]?.trim()).length;
  const answeredPart2 = part2Qs.filter(q => answers[q.id]?.trim()).length;

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      <div className="sticky top-0 z-10 bg-card/90 backdrop-blur-xl border-b border-border/40 px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-lg">НВО – БЕЛ</h1>
          <p className="text-xs text-muted-foreground">
            {phase === "part1" ? "Първа Ч А С Т – Задачи 1–23" : "Втора Ч А С Т – Задачи 24–25"}
          </p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${
          (phase === "part1" ? timer1.isLow : timer2.isLow)
            ? "bg-red-100 dark:bg-red-950/40 text-red-600"
            : "bg-muted text-foreground"
        }`}>
          <Clock className="w-5 h-5" />
          {phase === "part1" ? timer1.display : timer2.display}
        </div>
        <div className="text-sm text-muted-foreground font-medium hidden md:block">
          {phase === "part1"
            ? `${answeredPart1}/${part1Qs.length} отговорени`
            : `${answeredPart2}/${part2Qs.length} отговорени`
          }
        </div>
      </div>

      <div className="p-4 md:p-8 space-y-6">
        {phase === "part1" && (
          <>
            <div className="flex items-center gap-3 p-4 bg-secondary/5 rounded-2xl border border-secondary/20">
              <BookOpen className="w-5 h-5 text-secondary flex-none" />
              <div>
                <span className="font-bold text-secondary">Първа Ч А С Т</span>
                <span className="text-muted-foreground text-sm ml-2">Задачи 1–23 &bull; 54 точки &bull; 75 минути</span>
              </div>
            </div>

            {textMcQs.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <FileText className="w-4 h-4 text-secondary" />
                  <h3 className="font-black text-lg">Задачи 1–12: четене с разбиране и граматика</h3>
                  <Badge variant="secondary" className="text-xs">2 т. всяка</Badge>
                </div>
                {textMcQs.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    answer={answers[q.id] ?? ""}
                    onChange={(v) => setAnswers(p => ({ ...p, [q.id]: v }))}
                    readonly={false}
                  />
                ))}
              </div>
            )}

            {textSaQs.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <Pencil className="w-4 h-4 text-secondary" />
                  <h3 className="font-black text-lg">Задачи 13–16: кратък свободен отговор</h3>
                  <Badge variant="secondary" className="text-xs">1 т. всяка</Badge>
                </div>
                {textSaQs.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    answer={answers[q.id] ?? ""}
                    onChange={(v) => setAnswers(p => ({ ...p, [q.id]: v }))}
                    readonly={false}
                  />
                ))}
              </div>
            )}

            {errorCorrQ && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <span className="w-4 h-4 rounded-full bg-red-500 flex-none" />
                  <h3 className="font-black text-lg">Задача 17: корекция на грешки</h3>
                  <Badge className="text-xs bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-200">14 т.</Badge>
                </div>
                <QuestionCard
                  key={errorCorrQ.id}
                  question={errorCorrQ}
                  answer={answers[errorCorrQ.id] ?? ""}
                  onChange={(v) => setAnswers(p => ({ ...p, [errorCorrQ.id]: v }))}
                  readonly={false}
                />
              </div>
            )}

            {litMcQs.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <BookMarked className="w-4 h-4 text-secondary" />
                  <h3 className="font-black text-lg">Задачи 18–23: литература</h3>
                  <Badge variant="secondary" className="text-xs">2 т. всяка</Badge>
                </div>
                {litMcQs.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    answer={answers[q.id] ?? ""}
                    onChange={(v) => setAnswers(p => ({ ...p, [q.id]: v }))}
                    readonly={false}
                  />
                ))}
              </div>
            )}

            <div className="pt-4 flex gap-4">
              <Link href="/nvo-bel" className="flex-1">
                <Button variant="outline" className="w-full h-14 rounded-2xl font-bold border-2">
                  <ChevronLeft className="w-5 h-5 mr-1" /> Откажи
                </Button>
              </Link>
              <Button
                onClick={() => { setPhase("part2"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="flex-[2] h-14 rounded-2xl text-lg font-bold bg-gradient-to-r from-secondary to-secondary/80 text-white border-0 shadow-lg shadow-secondary/20 hover:-translate-y-0.5 transition-all"
              >
                Приключи Първа Ч А С Т <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </>
        )}

        {phase === "part2" && (
          <>
            <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 rounded-2xl border border-amber-200 dark:border-amber-800/50">
              <PenLine className="w-5 h-5 text-amber-600 flex-none" />
              <div>
                <span className="font-bold text-amber-700 dark:text-amber-400">Втора Ч А С Т</span>
                <span className="text-muted-foreground text-sm ml-2">Задачи 24–25 &bull; 46 точки &bull; 90 минути</span>
              </div>
            </div>

            <div className="space-y-4">
              {part2Qs.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  answer={answers[q.id] ?? ""}
                  onChange={(v) => setAnswers(p => ({ ...p, [q.id]: v }))}
                  readonly={false}
                />
              ))}
            </div>

            <div className="pt-4 flex gap-4">
              <Button
                variant="outline"
                onClick={() => { setPhase("part1"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="flex-1 h-14 rounded-2xl font-bold border-2"
              >
                <ChevronLeft className="w-5 h-5 mr-1" /> Първа Ч А С Т
              </Button>
              <Button
                onClick={() => submit.mutate()}
                disabled={submit.isPending}
                className="flex-[2] h-14 rounded-2xl text-lg font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 transition-all"
              >
                {submit.isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Предай изпита"}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  question, answer, onChange, readonly
}: {
  question: NVOQuestion;
  answer: string;
  onChange: (v: string) => void;
  readonly: boolean;
}) {
  const isCreative = question.questionType === "creative_writing";
  const isExtended = question.questionType === "extended_answer";
  const isMC = question.questionType === "multiple_choice";
  const isErrorCorrection = question.questionType === "error_correction";

  const hasAnswer = !!answer.trim() || !!question.userAnswer?.trim();
  const displayAnswer = question.userAnswer ?? answer;

  let breakdownData: any = null;
  let feedbackText = question.feedback ?? "";
  if (question.questionType === "creative_writing" && question.feedback) {
    try {
      const parsed = JSON.parse(question.feedback);
      breakdownData = parsed.breakdown;
      feedbackText = parsed.text ?? "";
    } catch { /* raw text */ }
  }

  const isCompleted = question.pointsEarned != null;
  const pts = question.pointsEarned ?? 0;
  const max = question.pointsMax ?? 2;
  const pct = max > 0 ? pts / max : 0;
  const scoreColor = pct >= 0.7 ? "text-green-600" : pct >= 0.4 ? "text-yellow-600" : "text-red-600";

  return (
    <Card className={`p-6 md:p-8 rounded-[2rem] shadow-sm border transition-all ${
      isCompleted
        ? pct >= 0.7
          ? "bg-green-50/30 dark:bg-green-950/10 border-green-200 dark:border-green-900/50"
          : pct >= 0.4
            ? "bg-yellow-50/30 dark:bg-yellow-950/10 border-yellow-200 dark:border-yellow-900/50"
            : "bg-red-50/30 dark:bg-red-950/10 border-red-200 dark:border-red-900/50"
        : "bg-card border-border/50"
    }`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-3 flex-1">
          <span className={`flex-none w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
            isErrorCorrection ? "bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400" : "bg-muted"
          }`}>
            {question.taskNumber ?? "?"}
          </span>
          <div className="flex-1">
            {isCreative ? (
              <CreativeTaskContent question={question.question} />
            ) : isErrorCorrection ? (
              <ErrorCorrectionTaskContent question={question.question} />
            ) : (
              <p className="text-base font-medium leading-snug whitespace-pre-wrap">{question.question}</p>
            )}
          </div>
        </div>
        <div className="flex-none text-right">
          {isCompleted ? (
            <div className={`text-xl font-black ${scoreColor}`}>{pts}/{max}</div>
          ) : (
            <div className="text-sm text-muted-foreground font-bold">{max} т.</div>
          )}
        </div>
      </div>

      {!isCompleted ? (
        isMC && question.options ? (
          <RadioGroup
            value={answer}
            onValueChange={onChange}
            className="space-y-2 ml-12"
          >
            {question.options.map((opt, i) => (
              <div key={i} className="flex items-center space-x-3 bg-background border border-border/60 p-3.5 rounded-2xl hover:border-secondary/40 transition-all cursor-pointer">
                <RadioGroupItem value={opt} id={`q${question.id}-opt${i}`} className="w-5 h-5 text-secondary flex-none" />
                <Label htmlFor={`q${question.id}-opt${i}`} className="flex-1 cursor-pointer text-base font-medium">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
        ) : isErrorCorrection ? (
          <div className="ml-0 mt-2 space-y-3">
            <Label className="text-sm font-bold text-muted-foreground block">
              Препишете текста с поправени грешки:
            </Label>
            <Textarea
              placeholder="Препишете целия текст тук, като поправите всички 14 грешки (правописни, пунктуационни и при членуване)..."
              className="rounded-2xl min-h-[200px] text-base p-4 bg-background resize-y font-medium"
              value={answer}
              onChange={e => onChange(e.target.value)}
            />
            <p className="text-xs text-muted-foreground px-1">Точки: 1 т. за всяка правилно поправена грешка (максимум 14 т.)</p>
          </div>
        ) : isCreative ? (
          <div className="ml-0 mt-4">
            <Label className="text-sm font-bold text-muted-foreground mb-2 block">Вашият преразказ:</Label>
            <Textarea
              placeholder="Напишете подробен преразказ тук..."
              className="rounded-2xl min-h-[280px] text-base p-4 bg-background resize-y"
              value={answer}
              onChange={e => onChange(e.target.value)}
            />
            <div className="flex justify-between items-center mt-2 px-1">
              <p className="text-xs text-muted-foreground">Препоръчителен обем: 150–300 думи</p>
              <p className="text-xs text-muted-foreground">{answer.split(/\s+/).filter(Boolean).length} думи</p>
            </div>
          </div>
        ) : isExtended ? (
          <div className="ml-12 mt-2">
            <Label className="text-sm font-bold text-muted-foreground mb-2 block">Вашият отговор (3–4 изречения):</Label>
            <Textarea
              placeholder="Запишете отговора си тук..."
              className="rounded-2xl min-h-[140px] text-base p-4 bg-background"
              value={answer}
              onChange={e => onChange(e.target.value)}
            />
          </div>
        ) : (
          <div className="ml-12 mt-2">
            <Textarea
              placeholder="Запишете отговора си тук..."
              className="rounded-2xl min-h-[80px] text-base p-4 bg-background"
              value={answer}
              onChange={e => onChange(e.target.value)}
            />
          </div>
        )
      ) : (
        <div className="space-y-4 ml-0 md:ml-12">
          <div className="bg-background p-4 rounded-2xl border border-border/50">
            {isMC && question.options && (
              <div className="space-y-2 mb-3">
                {question.options.map((opt, i) => {
                  const isUserAnswer = opt === displayAnswer;
                  const isCorrectAnswer = opt === question.correctAnswer;
                  return (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${
                      isCorrectAnswer ? "bg-green-50 dark:bg-green-950/20 border-green-300 dark:border-green-800" :
                      isUserAnswer && !isCorrectAnswer ? "bg-red-50 dark:bg-red-950/20 border-red-300 dark:border-red-800" :
                      "border-transparent"
                    }`}>
                      {isCorrectAnswer ? <CheckCircle2 className="w-4 h-4 text-green-600 flex-none" /> :
                       isUserAnswer ? <XCircle className="w-4 h-4 text-red-600 flex-none" /> :
                       <span className="w-4 h-4 flex-none" />}
                      <span className={`text-sm font-medium ${isCorrectAnswer ? "text-green-700 dark:text-green-300" : isUserAnswer && !isCorrectAnswer ? "text-red-700 dark:text-red-300" : "text-muted-foreground"}`}>{opt}</span>
                    </div>
                  );
                })}
              </div>
            )}
            {isErrorCorrection && (
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-bold text-muted-foreground block mb-1">Вашият вариант:</span>
                  <p className="whitespace-pre-wrap text-foreground/80 leading-relaxed">{displayAnswer || "—"}</p>
                </div>
                {question.correctAnswer && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <span className="font-bold text-green-700 dark:text-green-400 block mb-1">Верният текст:</span>
                    <p className="whitespace-pre-wrap text-green-700 dark:text-green-300 leading-relaxed">{question.correctAnswer}</p>
                  </div>
                )}
              </div>
            )}
            {!isMC && !isErrorCorrection && (
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-muted-foreground w-28 flex-none">Вашият отговор:</span>
                  <span className={`font-semibold ${question.isCorrect ? "text-green-600" : "text-red-600"}`}>
                    {displayAnswer || "—"}
                  </span>
                </div>
                {question.correctAnswer && !isMC && !isCreative && !isErrorCorrection && (
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-muted-foreground w-28 flex-none">Верен отговор:</span>
                    <span className="text-green-600 font-semibold">{question.correctAnswer}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {breakdownData && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: "factualAccuracy", label: "Фактологична точност", max: 10 },
                { key: "structuralCoherence", label: "Структурно изграждане", max: 10 },
                { key: "languageCorrectness", label: "Правопис и граматика", max: 10 },
                { key: "vocabulary", label: "Речникова употреба", max: 10 },
              ].map(({ key, label, max: m }) => {
                const val = breakdownData[key] ?? 0;
                const p = val / m;
                return (
                  <div key={key} className="bg-background border border-border/50 p-3 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-muted-foreground font-medium">{label}</span>
                      <span className={`text-sm font-black ${p >= 0.7 ? "text-green-600" : p >= 0.4 ? "text-yellow-600" : "text-red-600"}`}>{val}/{m}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${p >= 0.7 ? "bg-green-500" : p >= 0.4 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${p * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {feedbackText && (
            <div className="p-4 bg-secondary/5 rounded-2xl border border-secondary/20">
              <strong className="block mb-2 text-secondary font-bold text-sm">Обратна връзка от AI учителя:</strong>
              <div className="text-sm text-secondary-foreground/80">
                <Markdown content={feedbackText} />
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function ErrorCorrectionTaskContent({ question }: { question: string }) {
  const separatorIdx = question.indexOf(":\n\n");
  const instruction = separatorIdx > -1 ? question.substring(0, separatorIdx) : question;
  const errorText = separatorIdx > -1 ? question.substring(separatorIdx + 3) : "";

  return (
    <div className="space-y-3">
      <p className="text-base font-medium leading-snug">{instruction}:</p>
      {errorText && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/50 rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
            Текст с грешки (14 грешки за намиране и поправяне):
          </p>
          <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium text-foreground">{errorText}</p>
        </div>
      )}
    </div>
  );
}

function CreativeTaskContent({ question }: { question: string }) {
  const parts = question.split("Дидактическа задача:");
  const textPart = parts[0] ?? "";
  const taskPart = parts[1] ? parts[1].trim() : "";

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">Прочетете текста:</p>
        <div className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{textPart.trim()}</div>
      </div>
      {taskPart && (
        <div className="bg-secondary/5 border border-secondary/20 rounded-2xl p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">Дидактическа задача:</p>
          <p className="text-sm font-semibold">{taskPart}</p>
        </div>
      )}
    </div>
  );
}

function ResultsView({ exam, onNewExam }: { exam: NVOExam; onNewExam: () => void }) {
  const score = exam.score ?? 0;
  const { grade, label, color } = getNVOGrade(score);

  const textMcQs = exam.questions.filter(q => q.questionType === "multiple_choice" && (q.taskNumber ?? 0) <= 12);
  const litMcQs = exam.questions.filter(q => q.questionType === "multiple_choice" && (q.taskNumber ?? 0) >= 18);
  const saQs = exam.questions.filter(q => q.questionType === "short_answer");
  const ecQs = exam.questions.filter(q => q.questionType === "error_correction");
  const extQs = exam.questions.filter(q => q.questionType === "extended_answer");
  const cwQs = exam.questions.filter(q => q.questionType === "creative_writing");

  const sumPoints = (qs: NVOQuestion[]) => qs.reduce((a, q) => a + (q.pointsEarned ?? 0), 0);
  const maxPoints = (qs: NVOQuestion[]) => qs.reduce((a, q) => a + (q.pointsMax ?? 0), 0);

  const textMcPts = sumPoints(textMcQs); const textMcMax = maxPoints(textMcQs);
  const litMcPts = sumPoints(litMcQs); const litMcMax = maxPoints(litMcQs);
  const saPts = sumPoints(saQs); const saMax = maxPoints(saQs);
  const ecPts = sumPoints(ecQs); const ecMax = maxPoints(ecQs);
  const extPts = sumPoints(extQs); const extMax = maxPoints(extQs);
  const cwPts = sumPoints(cwQs); const cwMax = maxPoints(cwQs);

  return (
    <div className="max-w-4xl mx-auto w-full p-4 md:p-8 animate-in fade-in duration-500 space-y-8">
      <div className="text-center bg-gradient-to-br from-card to-secondary/5 border border-border/50 rounded-[2rem] p-10 shadow-lg">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto mb-6" />
        <h1 className="text-3xl font-display font-black mb-2">Резултат от НВО – БЕЛ</h1>
        <div className={`text-8xl font-black font-display my-6 ${color}`}>{score}</div>
        <p className="text-xl text-muted-foreground mb-2">от 100 точки</p>
        <div className={`text-3xl font-black ${color}`}>Оценка {grade} – {label}</div>
      </div>

      <Card className="p-6 rounded-[2rem] border-border/50">
        <h2 className="font-black text-xl mb-5 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-secondary" />
          Разбивка по раздели
        </h2>
        <div className="space-y-3">
          {[
            { label: "Задачи 1–12: четене с разбиране и граматика (МС)", pts: textMcPts, max: textMcMax, color: "bg-blue-500" },
            { label: "Задачи 13–16: кратък свободен отговор", pts: saPts, max: saMax, color: "bg-purple-500" },
            { label: "Задача 17: корекция на грешки (14 грешки)", pts: ecPts, max: ecMax, color: "bg-red-500" },
            { label: "Задачи 18–23: литература (МС)", pts: litMcPts, max: litMcMax, color: "bg-indigo-500" },
            { label: "Задача 24: разширен свободен отговор", pts: extPts, max: extMax, color: "bg-orange-500" },
            { label: "Задача 25: подробен преразказ", pts: cwPts, max: cwMax, color: "bg-amber-500" },
          ].filter(s => s.max > 0).map(({ label: lbl, pts: p, max: m, color: c }) => {
            const pct = m > 0 ? p / m : 0;
            return (
              <div key={lbl}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-muted-foreground">{lbl}</span>
                  <span className="font-black text-base">{Math.round(p)}/{m}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${c} transition-all duration-1000`} style={{ width: `${pct * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="space-y-4">
        <h2 className="font-black text-2xl">Детайлен преглед</h2>
        {exam.questions.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            answer={q.userAnswer ?? ""}
            onChange={() => {}}
            readonly={true}
          />
        ))}
      </div>

      <div className="flex gap-4 pt-4">
        <Button
          onClick={onNewExam}
          className="flex-1 h-14 rounded-2xl font-bold text-lg bg-gradient-to-r from-secondary to-secondary/80 text-white border-0 shadow-lg shadow-secondary/20 hover:-translate-y-0.5 transition-all"
        >
          Нов изпит
        </Button>
        <Link href="/dashboard" className="flex-1">
          <Button variant="outline" className="w-full h-14 rounded-2xl font-bold text-lg border-2">
            Табло
          </Button>
        </Link>
      </div>
    </div>
  );
}
