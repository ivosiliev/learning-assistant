import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Lock, Unlock, Loader2, RotateCcw, ChevronRight,
  AlertCircle, ArrowLeft, CheckCircle2, XCircle, Home,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = "setup" | "loading" | "intro" | "playing" | "results";

interface EscapeQuestion {
  id: number;
  contextPrompt: string;
  question: string;
  questionType: "multiple_choice";
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface EscapeRoom {
  scenarioTitle: string;
  story: string;
  questions: EscapeQuestion[];
}

const MAX_LIVES = 3;

// ─── Main page ────────────────────────────────────────────────────────────────

export default function EscapeRoomPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [grade, setGrade] = useState<number | null>(null);
  const [room, setRoom] = useState<EscapeRoom | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Playing state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const resetPlayState = () => {
    setCurrentIndex(0);
    setLives(MAX_LIVES);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCorrectCount(0);
    setGameOver(false);
  };

  const generate = async (g: number) => {
    setGrade(g);
    setPhase("loading");
    setLoadError(null);
    resetPlayState();
    try {
      const res = await fetch("/api/escape-room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ grade: g }),
      });
      if (!res.ok) throw new Error("Грешка при генериране на стаята.");
      const data: EscapeRoom = await res.json();
      if (!data.questions?.length) throw new Error("Невалидни данни от сървъра.");
      setRoom(data);
      setPhase("intro");
    } catch (e: any) {
      setLoadError(e.message ?? "Неизвестна грешка.");
    }
  };

  const handleSelectAnswer = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || !room) return;
    const q = room.questions[currentIndex];
    const isCorrect =
      selectedAnswer.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives <= 0) setGameOver(true);
    }
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (!room) return;
    if (gameOver) return;
    if (currentIndex + 1 >= room.questions.length) {
      setPhase("results");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  const handleRetry = () => {
    if (grade) generate(grade);
  };

  const handleNewAdventure = () => {
    setRoom(null);
    setGrade(null);
    setPhase("setup");
    resetPlayState();
  };

  if (phase === "setup")
    return <SetupScreen onStart={generate} />;

  if (phase === "loading")
    return (
      <LoadingScreen
        error={loadError}
        onRetry={() => grade && generate(grade)}
        onBack={() => setPhase("setup")}
      />
    );

  if (phase === "intro" && room)
    return (
      <IntroScreen
        room={room}
        onStart={() => setPhase("playing")}
        onBack={() => setPhase("setup")}
      />
    );

  if (phase === "playing" && room)
    return (
      <PlayingScreen
        room={room}
        currentIndex={currentIndex}
        lives={lives}
        correctCount={correctCount}
        selectedAnswer={selectedAnswer}
        showFeedback={showFeedback}
        gameOver={gameOver}
        onSelectAnswer={handleSelectAnswer}
        onSubmitAnswer={handleSubmitAnswer}
        onNext={handleNext}
        onRetry={handleRetry}
      />
    );

  if (phase === "results" && room)
    return (
      <ResultsScreen
        room={room}
        correctCount={correctCount}
        onNewAdventure={handleNewAdventure}
        onRetry={handleRetry}
      />
    );

  return null;
}

// ─── 1. Setup ─────────────────────────────────────────────────────────────────

function SetupScreen({ onStart }: { onStart: (grade: number) => void }) {
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);

  return (
    <div className="p-6 md:p-10 max-w-2xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-4">
        <Link href="/test-mode">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-1" /> Назад
          </Button>
        </Link>
      </div>

      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-200/50 dark:shadow-amber-900/20">
          <Lock className="w-10 h-10 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">
          Escape Room
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-md mx-auto">
          Влез в тайна стая, реши математическите задачи и избяга преди да загубиш и трите живота!
        </p>
      </div>

      {/* Grade picker */}
      <Card className="p-6 rounded-2xl mb-5 border-border/60">
        <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">
          Избери клас
        </h2>
        <div className="grid grid-cols-7 gap-2">
          {[1, 2, 3, 4, 5, 6, 7].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGrade(g)}
              className={`h-14 rounded-xl text-xl font-black transition-all border-2 ${
                selectedGrade === g
                  ? "bg-amber-500 text-white border-amber-500 scale-105 shadow-lg shadow-amber-500/30"
                  : "bg-muted/40 text-foreground border-transparent hover:border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        {selectedGrade && (
          <p className="text-xs text-muted-foreground mt-3 text-center font-medium">
            {selectedGrade}. клас
          </p>
        )}
      </Card>

      {/* Subject selector */}
      <Card className="p-5 rounded-2xl mb-6 border-border/60">
        <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-3">
          Предмет
        </h2>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/30 border-2 border-amber-300 dark:border-amber-700">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="font-bold text-amber-800 dark:text-amber-300 text-sm">
              Математика
            </span>
            <Badge className="text-xs bg-amber-500 text-white border-0 font-semibold">Активен</Badge>
          </div>
          {["Български език", "История", "Природни науки", "Английски език"].map((s) => (
            <div
              key={s}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/30 border-2 border-dashed border-border/40 opacity-60"
            >
              <span className="font-medium text-muted-foreground text-sm">{s}</span>
              <Badge variant="secondary" className="text-xs">Скоро</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Button
        size="lg"
        className="w-full h-14 rounded-2xl text-base font-black bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25 disabled:opacity-40 transition-all"
        disabled={!selectedGrade}
        onClick={() => selectedGrade && onStart(selectedGrade)}
      >
        <Lock className="w-5 h-5 mr-2" />
        Влез в стаята
      </Button>
    </div>
  );
}

// ─── 2. Loading ───────────────────────────────────────────────────────────────

function LoadingScreen({
  error,
  onRetry,
  onBack,
}: {
  error: string | null;
  onRetry: () => void;
  onBack: () => void;
}) {
  if (error) {
    return (
      <div className="p-12 flex flex-col items-center justify-center gap-5 min-h-[60vh]">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <p className="text-lg font-bold text-center text-red-600 dark:text-red-400 max-w-sm">
          {error}
        </p>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Назад
          </Button>
          <Button
            onClick={onRetry}
            className="bg-amber-500 hover:bg-amber-600 text-white"
          >
            <RotateCcw className="w-4 h-4 mr-2" /> Опитай отново
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-12 flex flex-col items-center justify-center gap-6 min-h-[60vh]">
      <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center shadow-lg shadow-amber-200/50">
        <Lock className="w-10 h-10 text-amber-500 animate-pulse" />
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-black mb-2">Подготвя се стаята...</h2>
        <p className="text-muted-foreground">
          AI генерира историята и задачите (~10 секунди)
        </p>
      </div>
      <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
    </div>
  );
}

// ─── 3. Intro ─────────────────────────────────────────────────────────────────

function IntroScreen({
  room,
  onStart,
  onBack,
}: {
  room: EscapeRoom;
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <div className="p-6 md:p-10 max-w-2xl mx-auto w-full animate-in fade-in duration-500">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-6 text-muted-foreground">
        <ArrowLeft className="w-4 h-4 mr-1" /> Назад
      </Button>

      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-200/50">
          <Lock className="w-10 h-10 text-amber-600 dark:text-amber-400" />
        </div>
        <Badge className="mb-3 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 font-semibold text-sm px-3 py-1">
          Математическо приключение
        </Badge>
        <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight mt-2">
          {room.scenarioTitle}
        </h1>
      </div>

      <Card className="p-6 rounded-2xl mb-6 bg-amber-50/60 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800/50">
        <p className="text-base leading-relaxed text-foreground/90 italic">{room.story}</p>
      </Card>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center p-4 bg-muted/40 rounded-xl">
          <div className="text-3xl font-black text-amber-600">{room.questions.length}</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Задачи</div>
        </div>
        <div className="text-center p-4 bg-muted/40 rounded-xl">
          <div className="text-2xl mt-0.5">❤️❤️❤️</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">{MAX_LIVES} живота</div>
        </div>
        <div className="text-center p-4 bg-muted/40 rounded-xl">
          <div className="text-3xl font-black text-primary">∞</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Нови стаи</div>
        </div>
      </div>

      <Button
        size="lg"
        className="w-full h-14 rounded-2xl text-base font-black bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25"
        onClick={onStart}
      >
        <Unlock className="w-5 h-5 mr-2" />
        Начало на приключението
      </Button>
    </div>
  );
}

// ─── 4. Playing ───────────────────────────────────────────────────────────────

function PlayingScreen({
  room,
  currentIndex,
  lives,
  correctCount,
  selectedAnswer,
  showFeedback,
  gameOver,
  onSelectAnswer,
  onSubmitAnswer,
  onNext,
  onRetry,
}: {
  room: EscapeRoom;
  currentIndex: number;
  lives: number;
  correctCount: number;
  selectedAnswer: string | null;
  showFeedback: boolean;
  gameOver: boolean;
  onSelectAnswer: (a: string) => void;
  onSubmitAnswer: () => void;
  onNext: () => void;
  onRetry: () => void;
}) {
  const q = room.questions[currentIndex];
  const total = room.questions.length;
  const progress = (currentIndex / total) * 100;
  const isCorrect =
    showFeedback &&
    selectedAnswer?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
  const isLast = currentIndex + 1 >= total;

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto w-full animate-in fade-in duration-300">

      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        {/* Lives */}
        <div className="flex items-center gap-0.5">
          {Array.from({ length: MAX_LIVES }).map((_, i) => (
            <span
              key={i}
              className={`text-xl transition-all ${i < lives ? "" : "grayscale opacity-20"}`}
            >
              ❤️
            </span>
          ))}
        </div>

        {/* Progress label */}
        <div className="text-sm font-bold text-muted-foreground">
          {currentIndex + 1} / {total}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-muted rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question card */}
      <Card
        className={`p-6 rounded-2xl mb-4 border-2 transition-all ${
          showFeedback
            ? isCorrect
              ? "border-green-300 dark:border-green-700 bg-green-50/30 dark:bg-green-900/5"
              : "border-red-300 dark:border-red-700 bg-red-50/20 dark:bg-red-900/5"
            : "border-border/60"
        }`}
      >
        {/* Story context */}
        <p className="text-sm text-amber-600 dark:text-amber-400 font-semibold italic mb-3">
          🔐 {q.contextPrompt}
        </p>

        {/* Main question */}
        <p className="text-xl font-bold mb-6 leading-snug">{q.question}</p>

        {/* Options */}
        <div className="space-y-2.5">
          {q.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption =
              option.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

            let cls =
              "w-full text-left px-4 py-3.5 rounded-xl border-2 font-semibold text-sm transition-all ";

            if (!showFeedback) {
              cls += isSelected
                ? "bg-amber-100 dark:bg-amber-900/30 border-amber-400 text-amber-900 dark:text-amber-200"
                : "bg-muted/30 border-border/50 hover:border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/10 cursor-pointer";
            } else {
              if (isCorrectOption) {
                cls +=
                  "bg-green-100 dark:bg-green-900/30 border-green-400 text-green-900 dark:text-green-200";
              } else if (isSelected && !isCorrectOption) {
                cls +=
                  "bg-red-100 dark:bg-red-900/30 border-red-400 text-red-900 dark:text-red-200";
              } else {
                cls += "bg-muted/20 border-border/30 text-muted-foreground";
              }
            }

            return (
              <button
                key={option}
                className={cls}
                onClick={() => onSelectAnswer(option)}
                disabled={showFeedback}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Feedback banner */}
        {showFeedback && (
          <div
            className={`mt-5 p-4 rounded-xl flex items-start gap-3 ${
              isCorrect
                ? "bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800"
                : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            )}
            <div>
              <p
                className={`font-bold text-sm mb-1 ${
                  isCorrect
                    ? "text-green-700 dark:text-green-400"
                    : "text-red-700 dark:text-red-400"
                }`}
              >
                {isCorrect ? "Правилно! 🎉" : `Грешно! Изгуби живот ❤️`}
              </p>
              <p className="text-sm text-muted-foreground">{q.explanation}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Action button */}
      {!showFeedback ? (
        <Button
          size="lg"
          className="w-full h-12 rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white disabled:opacity-40"
          disabled={!selectedAnswer}
          onClick={onSubmitAnswer}
        >
          Потвърди отговора
        </Button>
      ) : !gameOver ? (
        <Button
          size="lg"
          className="w-full h-12 rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white"
          onClick={onNext}
        >
          {isLast ? "Финал!" : "Следваща задача"}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      ) : null}

      {/* Correct count tracker */}
      <p className="text-center text-xs text-muted-foreground mt-3 font-medium">
        Верни отговори: {correctCount} / {currentIndex + (showFeedback ? 1 : 0)}
      </p>

      {/* Game over overlay */}
      {gameOver && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-6 animate-in fade-in duration-300">
          <Card className="p-8 rounded-3xl max-w-sm w-full text-center animate-in zoom-in-95 duration-300 shadow-2xl">
            <div className="text-6xl mb-4">💀</div>
            <h2 className="text-2xl font-black mb-2">Изгуби всички животи!</h2>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Остана в стаята... Но всяко приключение е урок. Опитай отново!
            </p>
            <Button
              size="lg"
              className="w-full rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white"
              onClick={onRetry}
            >
              <RotateCcw className="w-4 h-4 mr-2" /> Опитай отново
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}

// ─── 5. Results ───────────────────────────────────────────────────────────────

function ResultsScreen({
  room,
  correctCount,
  onNewAdventure,
  onRetry,
}: {
  room: EscapeRoom;
  correctCount: number;
  onNewAdventure: () => void;
  onRetry: () => void;
}) {
  const total = room.questions.length;
  const pct = Math.round((correctCount / total) * 100);
  const escaped = pct >= 50;

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto w-full animate-in fade-in duration-500">
      {/* Hero */}
      <div className="text-center mb-8">
        <div
          className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg ${
            escaped
              ? "bg-green-100 dark:bg-green-900/30 shadow-green-200/50"
              : "bg-red-100 dark:bg-red-900/30 shadow-red-200/50"
          }`}
        >
          {escaped ? (
            <Unlock className="w-12 h-12 text-green-600 dark:text-green-400" />
          ) : (
            <Lock className="w-12 h-12 text-red-500 dark:text-red-400" />
          )}
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-black mb-2">
          {escaped ? "Успя да избягаш! 🎉" : "Остана в стаята... 🔒"}
        </h2>
        <p className="text-muted-foreground font-medium">{room.scenarioTitle}</p>
      </div>

      {/* Score grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card
          className={`p-5 rounded-2xl text-center border-0 ${
            escaped
              ? "bg-green-100 dark:bg-green-900/20"
              : "bg-red-100 dark:bg-red-900/20"
          }`}
        >
          <div
            className={`text-4xl font-black ${
              escaped ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
            }`}
          >
            {pct}%
          </div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Успеваемост</div>
        </Card>
        <Card className="p-5 rounded-2xl text-center border-0 bg-amber-100 dark:bg-amber-900/20">
          <div className="text-4xl font-black text-amber-600 dark:text-amber-400">{correctCount}</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Верни</div>
        </Card>
        <Card className="p-5 rounded-2xl text-center border-0 bg-muted/40">
          <div className="text-4xl font-black text-muted-foreground">{total - correctCount}</div>
          <div className="text-xs text-muted-foreground mt-1 font-semibold">Грешни</div>
        </Card>
      </div>

      {/* Message */}
      <Card
        className={`p-5 rounded-2xl mb-8 border-0 ${
          escaped
            ? "bg-green-50 dark:bg-green-900/10"
            : "bg-amber-50 dark:bg-amber-900/10"
        }`}
      >
        <p
          className={`text-center font-semibold text-sm leading-relaxed ${
            escaped
              ? "text-green-800 dark:text-green-300"
              : "text-amber-800 dark:text-amber-300"
          }`}
        >
          {escaped
            ? "Браво! Разбра всички шифри и избяга от стаята. Ти си истински математик!"
            : "Не се отказвай! Всяко приключение е нов шанс да затвърдиш знанията си. Опитай пак!"}
        </p>
      </Card>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          size="lg"
          variant="outline"
          className="flex-1 h-12 rounded-xl font-bold"
          onClick={onRetry}
        >
          <RotateCcw className="w-4 h-4 mr-2" /> Опитай пак
        </Button>
        <Button
          size="lg"
          className="flex-1 h-12 rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white"
          onClick={onNewAdventure}
        >
          <Lock className="w-4 h-4 mr-2" /> Ново приключение
        </Button>
      </div>

      <div className="mt-4 text-center">
        <Link href="/test-mode">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Home className="w-4 h-4 mr-1" /> Всички тестове
          </Button>
        </Link>
      </div>
    </div>
  );
}
