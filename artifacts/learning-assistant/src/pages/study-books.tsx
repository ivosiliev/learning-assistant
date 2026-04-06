import { useState, useCallback } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useLanguage } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calculator, Languages, ArrowLeft, Check, ChevronRight, X, RotateCcw, Trophy, Sparkles, Star, Lock, Crown } from "lucide-react";
import { getLessons, isLessonComplete, markLessonComplete, getLocalizedTitle, getLocalizedDescription } from "@/data/books";
import type { BookSubject, BookLesson, BookExercise, Language } from "@/data/books";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

function ExerciseCard({ exercise, index, onComplete }: { exercise: BookExercise; index: number; onComplete: () => void }) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | string | boolean | null>(null);
  const [checked, setChecked] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const { t } = useLanguage();

  const isCorrect = checked && (() => {
    if (exercise.type === 'mc') return selectedAnswer === exercise.answer;
    if (exercise.type === 'tf') return selectedAnswer === exercise.answer;
    if (exercise.type === 'fb') return inputValue.trim().toLowerCase() === String(exercise.answer).toLowerCase();
    return false;
  })();

  const handleCheck = () => {
    setChecked(true);
    if (exercise.type === 'mc' && selectedAnswer === exercise.answer) onComplete();
    else if (exercise.type === 'tf' && selectedAnswer === exercise.answer) onComplete();
    else if (exercise.type === 'fb' && inputValue.trim().toLowerCase() === String(exercise.answer).toLowerCase()) onComplete();
  };

  const handleRetry = () => {
    setChecked(false);
    setSelectedAnswer(null);
    setInputValue("");
  };

  const canCheck = exercise.type === 'mc' ? selectedAnswer !== null :
    exercise.type === 'tf' ? selectedAnswer !== null :
    exercise.type === 'fb' ? inputValue.trim().length > 0 : false;

  return (
    <div className={`rounded-2xl border-2 p-5 transition-all ${checked ? (isCorrect ? 'border-green-400 bg-green-50 dark:bg-green-950/30' : 'border-red-400 bg-red-50 dark:bg-red-950/30') : 'border-border bg-card'}`}>
      <div className="flex items-start gap-3 mb-4">
        <span className="flex-none w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">{index + 1}</span>
        <p className="font-medium text-foreground pt-1">{exercise.question}</p>
      </div>

      {exercise.type === 'mc' && exercise.options && (
        <div className="space-y-2 ml-11">
          {exercise.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => !checked && setSelectedAnswer(i)}
              disabled={checked}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                checked
                  ? i === exercise.answer
                    ? 'border-green-500 bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200'
                    : i === selectedAnswer
                      ? 'border-red-500 bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200'
                      : 'border-border/50 opacity-50'
                  : selectedAnswer === i
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span> {opt}
            </button>
          ))}
        </div>
      )}

      {exercise.type === 'tf' && (
        <div className="flex gap-3 ml-11">
          {[true, false].map(val => (
            <button
              key={String(val)}
              onClick={() => !checked && setSelectedAnswer(val)}
              disabled={checked}
              className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all font-medium ${
                checked
                  ? val === exercise.answer
                    ? 'border-green-500 bg-green-100 dark:bg-green-900/40'
                    : val === selectedAnswer
                      ? 'border-red-500 bg-red-100 dark:bg-red-900/40'
                      : 'border-border/50 opacity-50'
                  : selectedAnswer === val
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
              }`}
            >
              {val ? '✓ True' : '✗ False'}
            </button>
          ))}
        </div>
      )}

      {exercise.type === 'fb' && (
        <div className="ml-11">
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && canCheck && !checked && handleCheck()}
            disabled={checked}
            placeholder={t.typeYourAnswer || "Type your answer..."}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all font-medium bg-background ${
              checked
                ? isCorrect
                  ? 'border-green-500 bg-green-50 dark:bg-green-950/30'
                  : 'border-red-500 bg-red-50 dark:bg-red-950/30'
                : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20'
            }`}
          />
          {checked && !isCorrect && (
            <p className="text-green-600 dark:text-green-400 text-sm mt-2 font-medium">{t.correctAnswerIs || "Correct answer:"} {String(exercise.answer)}</p>
          )}
        </div>
      )}

      <div className="ml-11 mt-4 flex items-center gap-3">
        {!checked ? (
          <Button onClick={handleCheck} disabled={!canCheck} size="sm" className="rounded-xl">
            <Check className="w-4 h-4 mr-1" /> {t.checkAnswer}
          </Button>
        ) : (
          <>
            {!isCorrect && (
              <Button onClick={handleRetry} variant="outline" size="sm" className="rounded-xl">
                <RotateCcw className="w-4 h-4 mr-1" /> {t.tryAgain}
              </Button>
            )}
            {isCorrect && <span className="text-green-600 dark:text-green-400 font-bold text-sm flex items-center gap-1"><Sparkles className="w-4 h-4" /> {t.correct}!</span>}
          </>
        )}
      </div>

      {checked && (
        <div className={`ml-11 mt-3 p-3 rounded-xl text-sm ${isCorrect ? 'bg-green-100/50 dark:bg-green-900/20 text-green-800 dark:text-green-200' : 'bg-amber-100/50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200'}`}>
          <strong>{t.explanation || "Explanation"}:</strong> {exercise.explanation}
        </div>
      )}
    </div>
  );
}

function LessonViewer({ lesson, subject, grade, onBack, onNext, onPrev, hasNext, hasPrev }: {
  lesson: BookLesson;
  subject: BookSubject;
  grade: number;
  onBack: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}) {
  const { t, language } = useLanguage();
  const [completedExercises, setCompletedExercises] = useState(new Set<number>());
  const allDone = completedExercises.size === lesson.exercises.length;

  const handleExerciseComplete = useCallback((index: number) => {
    setCompletedExercises(prev => {
      const next = new Set(prev);
      next.add(index);
      if (next.size === lesson.exercises.length) {
        markLessonComplete(subject, grade, lesson.id);
      }
      return next;
    });
  }, [lesson, subject, grade]);

  const subjectColors: Record<BookSubject, string> = {
    math: 'from-blue-500 to-indigo-600',
    bulgarian: 'from-emerald-500 to-teal-600',
    english: 'from-orange-500 to-red-500',
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 font-medium">
        <ArrowLeft className="w-4 h-4" /> {t.backToLessons}
      </button>

      <div className={`bg-gradient-to-r ${subjectColors[subject]} rounded-2xl p-6 mb-8 text-white`}>
        <p className="text-white/70 text-sm font-medium mb-1">{t.lesson} {lesson.id} / 25</p>
        <h1 className="text-2xl md:text-3xl font-bold font-display">{getLocalizedTitle(lesson, language as Language)}</h1>
        <p className="text-white/80 mt-2">{getLocalizedDescription(lesson, language as Language)}</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> {t.theory}
          </h2>
          <div className="bg-card rounded-2xl border p-6 prose dark:prose-invert max-w-none">
            {lesson.content.split('\n').map((line, i) => {
              if (!line.trim()) return <br key={i} />;
              if (line.startsWith('## ')) return <h3 key={i} className="text-lg font-bold mt-4 mb-2">{line.slice(3)}</h3>;
              if (line.startsWith('• ') || line.startsWith('- ')) return <p key={i} className="flex gap-2 ml-2"><span className="text-primary">•</span><span>{line.slice(2)}</span></p>;
              if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold text-primary">{line.slice(2, -2)}</p>;
              return <p key={i} className="leading-relaxed">{line}</p>;
            })}
          </div>
        </section>

        {lesson.examples.length > 0 && (
          <section>
            <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" /> {t.examples}
            </h2>
            <div className="space-y-4">
              {lesson.examples.map((ex, i) => (
                <div key={i} className="bg-amber-50 dark:bg-amber-950/20 border-2 border-amber-200 dark:border-amber-800 rounded-2xl p-5">
                  <p className="font-medium text-amber-900 dark:text-amber-200 mb-2">{ex.problem}</p>
                  <div className="border-t border-amber-200 dark:border-amber-800 pt-3 mt-3">
                    <p className="text-amber-800 dark:text-amber-300">{ex.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {lesson.exercises.length > 0 && (
          <section>
            <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-violet-500" /> {t.practiceExercises} ({completedExercises.size}/{lesson.exercises.length})
            </h2>
            <div className="space-y-4">
              {lesson.exercises.map((ex, i) => (
                <ExerciseCard key={`${lesson.id}-${i}`} exercise={ex} index={i} onComplete={() => handleExerciseComplete(i)} />
              ))}
            </div>
          </section>
        )}

        {allDone && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white text-center">
            <Trophy className="w-12 h-12 mx-auto mb-3 text-yellow-300" />
            <h3 className="text-xl font-bold font-display mb-2">{t.lessonComplete}</h3>
            <p className="text-white/80 mb-4">{t.allExercisesDone}</p>
          </div>
        )}

        {lesson.funFact && (
          <div className="bg-violet-50 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-800 rounded-2xl p-5">
            <p className="font-medium text-violet-800 dark:text-violet-200 flex items-center gap-2"><Sparkles className="w-5 h-5" /> {t.funFact}</p>
            <p className="text-violet-700 dark:text-violet-300 mt-2">{lesson.funFact}</p>
          </div>
        )}

        <div className="flex justify-between pt-4 pb-8">
          <Button onClick={onPrev} disabled={!hasPrev} variant="outline" className="rounded-xl">
            <ArrowLeft className="w-4 h-4 mr-2" /> {t.previousLesson}
          </Button>
          <Button onClick={onNext} disabled={!hasNext} className="rounded-xl">
            {t.nextLesson} <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function StudyBooksPage() {
  const { t, language } = useLanguage();
  const [selectedSubject, setSelectedSubject] = useState<BookSubject | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  const { data: profile } = useQuery<{ plan: string }>({
    queryKey: ["/api/profile"],
    queryFn: async () => {
      const res = await fetch("/api/profile", { credentials: "include" });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const userPlan = profile?.plan ?? "free";
  const hasBookAccess = userPlan === "plus" || userPlan === "ultra";

  const lessons = selectedSubject && selectedGrade ? getLessons(selectedSubject, selectedGrade) : [];
  const currentLesson = lessons.find(l => l.id === selectedLessonId) || null;
  const currentIndex = lessons.findIndex(l => l.id === selectedLessonId);

  const subjectConfig: Record<BookSubject, { icon: React.ReactNode; gradient: string; bg: string; label: string; desc: string }> = {
    math: {
      icon: <Calculator className="w-10 h-10" />,
      gradient: 'from-blue-500 to-indigo-600',
      bg: 'bg-blue-50 dark:bg-blue-950/30',
      label: t.mathBook,
      desc: t.mathBookDesc,
    },
    bulgarian: {
      icon: <Languages className="w-10 h-10" />,
      gradient: 'from-emerald-500 to-teal-600',
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      label: t.bulgarianBook,
      desc: t.bulgarianBookDesc,
    },
    english: {
      icon: <BookOpen className="w-10 h-10" />,
      gradient: 'from-orange-500 to-red-500',
      bg: 'bg-orange-50 dark:bg-orange-950/30',
      label: t.englishBook,
      desc: t.englishBookDesc,
    },
  };

  if (!hasBookAccess) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-6">
            <Lock className="w-12 h-12 text-amber-600" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-3 text-foreground">{t.booksLocked}</h2>
          <p className="text-lg text-muted-foreground max-w-md mb-8">{t.booksLockedDesc}</p>
          <Link href="/pricing">
            <Button size="lg" className="rounded-2xl font-bold text-base h-14 px-8 shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all gap-2">
              <Crown className="w-5 h-5" /> {t.viewPlans}
            </Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
        {!selectedSubject && (
          <>
            <header className="mb-10">
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground tracking-tight">{t.studyBooksTitle}</h1>
              <p className="text-lg text-muted-foreground mt-3">{t.studyBooksDesc}</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(['math', 'bulgarian', 'english'] as BookSubject[]).map(subj => {
                const cfg = subjectConfig[subj];
                return (
                  <Card
                    key={subj}
                    onClick={() => setSelectedSubject(subj)}
                    className="cursor-pointer group overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-xl rounded-2xl"
                  >
                    <div className={`bg-gradient-to-br ${cfg.gradient} p-8 flex items-center justify-center text-white`}>
                      {cfg.icon}
                    </div>
                    <div className="p-6">
                      <h2 className="text-xl font-bold font-display group-hover:text-primary transition-colors">{cfg.label}</h2>
                      <p className="text-muted-foreground text-sm mt-2">{cfg.desc}</p>
                      <p className="text-xs text-muted-foreground mt-3">12 {t.grades} • 25 {t.lessonsPerGrade}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </>
        )}

        {selectedSubject && !selectedGrade && (
          <>
            <button
              onClick={() => setSelectedSubject(null)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> {t.backToBooks}
            </button>
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subjectConfig[selectedSubject].gradient} text-white flex items-center justify-center`}>
                  {subjectConfig[selectedSubject].icon}
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-extrabold">{subjectConfig[selectedSubject].label}</h1>
              </div>
              <p className="text-muted-foreground">{t.selectGrade}</p>
            </header>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {Array.from({ length: 12 }, (_, i) => i + 1).map(grade => {
                const gradeLessons = getLessons(selectedSubject, grade);
                const completedCount = gradeLessons.filter(l => isLessonComplete(selectedSubject, grade, l.id)).length;
                const pct = gradeLessons.length > 0 ? Math.round((completedCount / gradeLessons.length) * 100) : 0;
                return (
                  <Card
                    key={grade}
                    onClick={() => setSelectedGrade(grade)}
                    className="cursor-pointer group p-6 hover:border-primary/50 transition-all hover:shadow-lg rounded-2xl border-2 relative overflow-hidden"
                  >
                    <div className="text-3xl font-bold font-display text-foreground group-hover:text-primary transition-colors">{grade}</div>
                    <p className="text-sm text-muted-foreground mt-1">{t.grade} {grade}</p>
                    <p className="text-xs text-muted-foreground mt-2">{gradeLessons.length} {t.lessonsLabel}</p>
                    {completedCount > 0 && (
                      <div className="mt-3">
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">{pct}%</p>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </>
        )}

        {selectedSubject && selectedGrade && !selectedLessonId && (
          <>
            <button
              onClick={() => setSelectedGrade(null)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> {t.backToGrades}
            </button>
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subjectConfig[selectedSubject].gradient} text-white flex items-center justify-center`}>
                  {subjectConfig[selectedSubject].icon}
                </div>
                <h1 className="text-3xl font-display font-extrabold">{subjectConfig[selectedSubject].label} — {t.grade} {selectedGrade}</h1>
              </div>
              <p className="text-muted-foreground">{lessons.length} {t.lessonsLabel}</p>
            </header>
            <div className="space-y-3">
              {lessons.map(lesson => {
                const completed = isLessonComplete(selectedSubject, selectedGrade, lesson.id);
                return (
                  <Card
                    key={lesson.id}
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`cursor-pointer group flex items-center gap-4 p-4 hover:border-primary/50 transition-all hover:shadow-md rounded-2xl border-2 ${completed ? 'bg-green-50/50 dark:bg-green-950/10 border-green-200 dark:border-green-900' : ''}`}
                  >
                    <div className={`flex-none w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${completed ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                      {completed ? <Check className="w-5 h-5" /> : lesson.id}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold group-hover:text-primary transition-colors truncate">{getLocalizedTitle(lesson, language as Language)}</h3>
                      <p className="text-sm text-muted-foreground truncate">{getLocalizedDescription(lesson, language as Language)}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-none" />
                  </Card>
                );
              })}
              {lessons.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-medium">{t.comingSoon}</p>
                </div>
              )}
            </div>
          </>
        )}

        {selectedSubject && selectedGrade && currentLesson && (
          <LessonViewer
            lesson={currentLesson}
            subject={selectedSubject}
            grade={selectedGrade}
            onBack={() => setSelectedLessonId(null)}
            onNext={() => {
              if (currentIndex < lessons.length - 1) {
                setSelectedLessonId(lessons[currentIndex + 1].id);
              }
            }}
            onPrev={() => {
              if (currentIndex > 0) {
                setSelectedLessonId(lessons[currentIndex - 1].id);
              }
            }}
            hasNext={currentIndex < lessons.length - 1}
            hasPrev={currentIndex > 0}
          />
        )}
      </div>
    </AppLayout>
  );
}
