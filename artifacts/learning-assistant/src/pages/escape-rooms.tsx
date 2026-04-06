import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useLanguage } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Gamepad2, Coins, ArrowLeft, Lock, Unlock, Check, X,
  Lightbulb, Trophy, Pyramid, FlaskConical, Castle, BookOpen,
  Landmark, Rocket, Search as SearchIcon, Skull
} from "lucide-react";

type EscapeRoom = {
  id: number;
  roomKey: string;
  subject: string;
  gradeMin: number;
  gradeMax: number;
  difficulty: string;
  name: string;
  description: string;
  theme: string;
  puzzleCount: number;
  coinReward: number;
  lastSession: {
    completed: boolean;
    puzzlesCorrect: number;
    totalPuzzles: number;
    coinsEarned: number;
  } | null;
};

type GameState = {
  sessionId: number;
  roomName: string;
  theme: string;
  totalPuzzles: number;
  currentPuzzle: number;
  puzzle: { question: string; hint: string; storyBeat?: string };
  coinReward: number;
};

type AnswerResult = {
  correct: boolean;
  explanation?: string;
  storyBeat?: string;
  hint?: string;
  completed: boolean;
  currentPuzzle?: number;
  totalPuzzles: number;
  puzzle?: { question: string; hint: string };
  puzzlesCorrect?: number;
  coinsEarned?: number;
  newBalance?: number;
};

const themeIcons: Record<string, React.ReactNode> = {
  "ancient-egypt": <Pyramid className="w-10 h-10" />,
  "science-lab": <FlaskConical className="w-10 h-10" />,
  "medieval-castle": <Castle className="w-10 h-10" />,
  "magical-library": <BookOpen className="w-10 h-10" />,
  "history-museum": <Landmark className="w-10 h-10" />,
  "space-station": <Rocket className="w-10 h-10" />,
  "detective-mystery": <SearchIcon className="w-10 h-10" />,
  "pirate-island": <Skull className="w-10 h-10" />,
};

const themeColors: Record<string, string> = {
  "ancient-egypt": "from-amber-500 to-yellow-600",
  "science-lab": "from-green-500 to-emerald-600",
  "medieval-castle": "from-red-500 to-rose-600",
  "magical-library": "from-violet-500 to-purple-600",
  "history-museum": "from-stone-500 to-stone-600",
  "space-station": "from-blue-500 to-indigo-600",
  "detective-mystery": "from-slate-600 to-slate-700",
  "pirate-island": "from-orange-500 to-red-500",
};

const difficultyColors: Record<string, string> = {
  easy: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  hard: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

function GameView({ game, onBack }: { game: GameState; onBack: () => void }) {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState(game.puzzle);
  const [currentIndex, setCurrentIndex] = useState(game.currentPuzzle);
  const [storyText, setStoryText] = useState(game.puzzle.storyBeat || "");
  const [completed, setCompleted] = useState(false);
  const [finalResult, setFinalResult] = useState<{ puzzlesCorrect: number; total: number; coins: number } | null>(null);

  const submitAnswer = useMutation({
    mutationFn: async (ans: string) => {
      const res = await fetch(`/api/escape-rooms/${game.sessionId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ sessionId: game.sessionId, answer: ans }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json() as Promise<AnswerResult>;
    },
    onSuccess: (data) => {
      setResult(data);
      if (data.correct) {
        if (data.storyBeat) setStoryText(data.storyBeat);
        if (data.completed) {
          setCompleted(true);
          setFinalResult({
            puzzlesCorrect: data.puzzlesCorrect || 0,
            total: data.totalPuzzles,
            coins: data.coinsEarned || 0,
          });
          queryClient.invalidateQueries({ queryKey: ["coins"] });
          queryClient.invalidateQueries({ queryKey: ["escape-rooms"] });
        } else if (data.puzzle) {
          setTimeout(() => {
            setCurrentPuzzle(data.puzzle!);
            setCurrentIndex(data.currentPuzzle!);
            setResult(null);
            setAnswer("");
            setShowHint(false);
          }, 2000);
        }
      }
    },
  });

  const handleSubmit = () => {
    if (!answer.trim()) return;
    submitAnswer.mutate(answer.trim());
  };

  if (completed && finalResult) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-3xl p-8 text-center text-white mb-6 shadow-2xl">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-200" />
          <h2 className="text-3xl font-bold font-display mb-2">{t.roomComplete || "Room Complete!"}</h2>
          <p className="text-white/80 mb-4">{game.roomName}</p>
          <div className="flex items-center justify-center gap-8 mt-6">
            <div>
              <p className="text-4xl font-bold">{finalResult.puzzlesCorrect}/{finalResult.total}</p>
              <p className="text-sm text-white/70">{t.puzzlesSolved || "puzzles solved"}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-4xl font-bold">
                <Coins className="w-8 h-8 text-yellow-200" />
                +{finalResult.coins}
              </div>
              <p className="text-sm text-white/70">{t.coinsEarned || "coins earned"}</p>
            </div>
          </div>
        </div>
        <Button onClick={onBack} variant="outline" className="w-full rounded-xl h-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> {t.backToRooms || "Back to Escape Rooms"}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 font-medium">
        <ArrowLeft className="w-4 h-4" /> {t.backToRooms || "Back to Escape Rooms"}
      </button>

      <div className={`bg-gradient-to-r ${themeColors[game.theme] || "from-gray-500 to-gray-600"} rounded-2xl p-6 mb-6 text-white`}>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold font-display">{game.roomName}</h2>
          <Badge className="bg-white/20 text-white border-0">
            {t.puzzle || "Puzzle"} {currentIndex + 1}/{game.totalPuzzles}
          </Badge>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden mt-3">
          <div
            className="h-full bg-white/60 rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / game.totalPuzzles) * 100}%` }}
          />
        </div>
      </div>

      {storyText && (
        <div className="bg-violet-50 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-800 rounded-2xl p-5 mb-6 animate-in fade-in duration-500">
          <p className="text-violet-800 dark:text-violet-200 italic">{storyText}</p>
        </div>
      )}

      <Card className="p-6 mb-4 border-2">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <p className="text-lg font-medium">{currentPuzzle.question}</p>
        </div>

        {result && !result.correct && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-4 animate-in slide-in-from-top duration-300">
            <p className="text-red-700 dark:text-red-300 font-medium flex items-center gap-2">
              <X className="w-4 h-4" /> {t.wrongAnswer || "Not quite right. Try again!"}
            </p>
            {result.hint && (
              <p className="text-red-600/70 dark:text-red-400/70 text-sm mt-2">
                <Lightbulb className="w-3 h-3 inline mr-1" /> {result.hint}
              </p>
            )}
          </div>
        )}

        {result && result.correct && !result.completed && (
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-4 animate-in slide-in-from-top duration-300">
            <p className="text-green-700 dark:text-green-300 font-medium flex items-center gap-2">
              <Unlock className="w-4 h-4" /> {t.correctAnswer || "Correct!"}
            </p>
            {result.explanation && (
              <p className="text-green-600/70 dark:text-green-400/70 text-sm mt-2">{result.explanation}</p>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder={t.typeAnswer || "Type your answer..."}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none transition-colors text-base"
            disabled={submitAnswer.isPending || (result?.correct && !result?.completed)}
          />
          <Button
            onClick={handleSubmit}
            disabled={!answer.trim() || submitAnswer.isPending || (result?.correct && !result?.completed)}
            className="rounded-xl px-6"
          >
            {submitAnswer.isPending ? "..." : (t.submit || "Submit")}
          </Button>
        </div>

        {!showHint && currentPuzzle.hint && !result?.correct && (
          <button
            onClick={() => setShowHint(true)}
            className="text-sm text-muted-foreground hover:text-primary transition-colors mt-4 flex items-center gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5" /> {t.showHint || "Show hint"}
          </button>
        )}

        {showHint && currentPuzzle.hint && (
          <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-xl text-sm text-amber-700 dark:text-amber-300 animate-in fade-in duration-300">
            <Lightbulb className="w-3.5 h-3.5 inline mr-1.5" /> {currentPuzzle.hint}
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between text-sm text-muted-foreground px-1">
        <span>{t.reward || "Reward"}: <Coins className="w-3.5 h-3.5 inline text-amber-500" /> {game.coinReward} {t.coins || "coins"}</span>
      </div>
    </div>
  );
}

export default function EscapeRoomsPage() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [activeGame, setActiveGame] = useState<GameState | null>(null);
  const [startingRoom, setStartingRoom] = useState<number | null>(null);

  const { data, isLoading } = useQuery<{ rooms: EscapeRoom[] }>({
    queryKey: ["escape-rooms"],
    queryFn: async () => {
      const res = await fetch("/api/escape-rooms", { credentials: "include" });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const startRoom = useMutation({
    mutationFn: async (roomId: number) => {
      const res = await fetch(`/api/escape-rooms/${roomId}/start`, {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed");
      return res.json() as Promise<GameState>;
    },
    onSuccess: (game) => {
      setActiveGame(game);
      setStartingRoom(null);
    },
  });

  const handleStart = async (roomId: number) => {
    setStartingRoom(roomId);
    startRoom.mutate(roomId);
  };

  const rooms = data?.rooms ?? [];
  const subjectGroups: Record<string, EscapeRoom[]> = {};
  for (const room of rooms) {
    (subjectGroups[room.subject] ??= []).push(room);
  }

  const subjectLabels: Record<string, string> = {
    math: t.mathBook || "Math",
    bulgarian: t.bulgarianBook || "Bulgarian",
    english: t.englishBook || "English",
  };

  if (activeGame) {
    return (
      <AppLayout>
        <div className="p-6 md:p-10 animate-in fade-in duration-500">
          <GameView game={activeGame} onBack={() => { setActiveGame(null); queryClient.invalidateQueries({ queryKey: ["escape-rooms"] }); }} />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto p-6 md:p-10 animate-in fade-in duration-500">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-3">
            <Gamepad2 className="w-8 h-8 text-violet-500" />
            {t.escapeRoomsTitle || "Escape Rooms"}
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">{t.escapeRoomsDesc || "Solve puzzles, escape rooms, and earn coins!"}</p>
        </header>

        {Object.entries(subjectGroups).map(([subject, rooms]) => (
          <section key={subject} className="mb-10">
            <h2 className="text-xl font-bold font-display mb-5">{subjectLabels[subject] || subject}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rooms.map(room => (
                <Card key={room.id} className="overflow-hidden border-2 hover:shadow-lg transition-all">
                  <div className={`bg-gradient-to-br ${themeColors[room.theme] || "from-gray-500 to-gray-600"} p-6 text-white flex items-center gap-4`}>
                    {themeIcons[room.theme] || <Gamepad2 className="w-10 h-10" />}
                    <div>
                      <h3 className="font-bold text-lg">{room.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={`text-xs border-0 ${difficultyColors[room.difficulty] || difficultyColors.medium}`}>
                          {room.difficulty}
                        </Badge>
                        <span className="text-xs text-white/70">{t.grades || "Grades"} {room.gradeMin}-{room.gradeMax}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{room.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-muted-foreground">{room.puzzleCount} {t.puzzles || "puzzles"}</span>
                      <div className="flex items-center gap-1.5 text-sm">
                        <Coins className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-amber-700 dark:text-amber-300">{room.coinReward}</span>
                      </div>
                    </div>
                    {room.lastSession?.completed && (
                      <div className="mb-3 p-2 rounded-lg bg-green-50 dark:bg-green-950/20 text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
                        <Trophy className="w-3.5 h-3.5" />
                        {t.completed || "Completed"} — {room.lastSession.puzzlesCorrect}/{room.lastSession.totalPuzzles} ({room.lastSession.coinsEarned} {t.coins || "coins"})
                      </div>
                    )}
                    <Button
                      className="w-full rounded-xl"
                      onClick={() => handleStart(room.id)}
                      disabled={startingRoom !== null}
                    >
                      {startingRoom === room.id ? (t.loading || "Starting...") : room.lastSession?.completed ? (t.playAgain || "Play Again") : (t.startRoom || "Start Room")}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        )}
      </div>
    </AppLayout>
  );
}
