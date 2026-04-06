import { useState } from "react";
import { useParams, useLocation, Link } from "wouter";
import { useCreateTest, useGetTest, useSubmitTest, CreateTestBodySubject } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2, UploadCloud, FileText, CheckCircle2, XCircle, GraduationCap, AlertTriangle } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { useLanguage } from "@/lib/i18n";
import type { CreateTestBodyDifficulty } from "@workspace/api-client-react";

const fileToBase64 = (file: File): Promise<string> => new Promise((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve((reader.result as string).split(',')[1]);
  reader.readAsDataURL(file);
});

export default function TestModePage() {
  const { id } = useParams<{ id: string }>();
  if (id) return <TakeTest id={Number(id)} />;
  return <CreateTest />;
}

const QUESTION_COUNTS = [4, 6, 10, 20, 30] as const;
type QuestionCount = typeof QUESTION_COUNTS[number];

function CreateTest() {
  const [, setLocation] = useLocation();
  const createTest = useCreateTest();
  const [tab, setTab] = useState<"text" | "image">("text");
  const [image, setImage] = useState<File | null>(null);
  const [questionCount, setQuestionCount] = useState<QuestionCount>(6);
  const [difficulty, setDifficulty] = useState<CreateTestBodyDifficulty>("medium");
  const [isNEA, setIsNEA] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(5);
  const [testLimitError, setTestLimitError] = useState<{ used: number; limit: number } | null>(null);
  const { t } = useLanguage();

  const NEA_GRADES = [4, 7, 10, 12] as const;
  const isNEAGrade = NEA_GRADES.includes(selectedGrade as any);
  const DIFFICULTIES: { value: CreateTestBodyDifficulty; label: string; color: string }[] = [
    { value: "easy", label: t.difficultyEasy, color: "bg-green-500" },
    { value: "medium", label: t.difficultyMedium, color: "bg-yellow-500" },
    { value: "hard", label: t.difficultyHard, color: "bg-orange-500" },
    { value: "exam", label: t.difficultyExam, color: "bg-red-500" },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    
    let base64 = null;
    let mime = null;
    if (tab === "image" && image) {
      base64 = await fileToBase64(image);
      mime = image.type;
    }

    const effectiveNEA = isNEA && isNEAGrade;
    setTestLimitError(null);
    createTest.mutate({
      data: {
        topic: fd.get("topic") as string || (image ? "Image based test" : ""),
        subject: fd.get("subject") as CreateTestBodySubject,
        grade: selectedGrade,
        questionCount,
        difficulty: effectiveNEA ? "exam" : difficulty,
        isNEA: effectiveNEA,
        imageBase64: base64,
        mimeType: mime,
      }
    }, {
      onSuccess: (test) => setLocation(`/test-mode/${test.id}`),
      onError: (error: any) => {
        if (error?.status === 429 && error?.data?.error === "TEST_LIMIT") {
          setTestLimitError({ used: error.data.used, limit: error.data.limit });
        }
      },
    });
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-10 text-center">
         <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
           <FileText className="w-10 h-10 text-secondary" />
         </div>
         <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{t.generateTest}</h1>
         <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">{t.generateTestDesc}</p>
      </div>

      <Card className="p-8 rounded-[2rem] shadow-xl border-border/40 bg-card/80 backdrop-blur-xl">
        <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 rounded-2xl p-1.5 bg-muted/50 h-14">
            <TabsTrigger value="text" className="rounded-xl text-base font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">{t.textTopic}</TabsTrigger>
            <TabsTrigger value="image" className="rounded-xl text-base font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">{t.uploadImage}</TabsTrigger>
          </TabsList>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {tab === "text" && (
              <div className="space-y-3">
                <Label className="text-base font-bold">{t.whatTestedOn}</Label>
                <Textarea name="topic" required={tab === "text"} placeholder={t.topicPlaceholderTest} className="rounded-2xl min-h-[120px] text-lg p-4 bg-background border-border/60 focus-visible:ring-secondary/20" />
              </div>
            )}
            
            {tab === "image" && (
              <div className="space-y-3">
                <Label className="text-base font-bold">{t.uploadHomework}</Label>
                <div className="border-3 border-dashed border-border/60 rounded-2xl p-10 flex flex-col items-center justify-center text-center bg-muted/10 hover:bg-secondary/5 hover:border-secondary/30 transition-all cursor-pointer group" onClick={() => document.getElementById('test-image')?.click()}>
                  <div className="p-4 bg-background shadow-sm rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-8 h-8 text-secondary" />
                  </div>
                  <span className="font-bold text-lg text-foreground">{image ? image.name : t.clickOrDrag}</span>
                  <span className="text-sm text-muted-foreground mt-2">{t.supportsFormats}</span>
                  <input type="file" id="test-image" className="hidden" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)} />
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <Label className="text-base font-bold">{t.subjectLabel}</Label>
                <Select name="subject" defaultValue="general" required>
                  <SelectTrigger className="rounded-2xl h-14 text-base bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="general">{t.general}</SelectItem>
                    <SelectItem value="math">{t.math}</SelectItem>
                    <SelectItem value="english">{t.english}</SelectItem>
                    <SelectItem value="bulgarian">{t.bulgarian}</SelectItem>
                    <SelectItem value="physics">{t.physics}</SelectItem>
                    <SelectItem value="chemistry">{t.chemistry}</SelectItem>
                    <SelectItem value="biology">{t.biology}</SelectItem>
                    <SelectItem value="history">{t.history}</SelectItem>
                    <SelectItem value="geography">{t.geography}</SelectItem>
                    <SelectItem value="computerScience">{t.computerScience}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-base font-bold">{t.gradeLevelLabel}</Label>
                <Select name="grade" defaultValue="5" required onValueChange={(v) => setSelectedGrade(Number(v))}>
                  <SelectTrigger className="rounded-2xl h-14 text-base bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {[...Array(12)].map((_, i) => (
                      <SelectItem key={i+1} value={(i+1).toString()}>
                        {t.grade} {i+1}
                        {[4,7,10,12].includes(i+1) ? " (НВО)" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-base font-bold">{t.numberOfQuestions}</Label>
                <div className="flex gap-2 flex-wrap">
                  {QUESTION_COUNTS.map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setQuestionCount(n)}
                      className={`flex-1 min-w-[2.5rem] h-14 rounded-2xl text-base font-bold border-2 transition-all duration-200 ${
                        questionCount === n
                          ? 'bg-secondary text-white border-secondary shadow-lg shadow-secondary/30 scale-105'
                          : 'bg-background border-border/60 text-foreground hover:border-secondary/50 hover:text-secondary'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isNEAGrade && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <button
                  type="button"
                  onClick={() => setIsNEA(!isNEA)}
                  className={`w-full h-16 rounded-2xl text-base font-bold border-2 transition-all duration-200 flex items-center justify-center gap-3 ${
                    isNEA
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-500 shadow-lg shadow-amber-500/30 scale-[1.02]'
                      : 'bg-background border-border/60 text-foreground hover:border-amber-500/50 hover:text-amber-600'
                  }`}
                >
                  <GraduationCap className="w-6 h-6" />
                  <span>{t.neaMode} — {selectedGrade === 12 ? t.neaGrade12 : selectedGrade === 10 ? t.neaGrade10 : selectedGrade === 7 ? t.neaGrade7 : t.neaGrade4}</span>
                </button>
                {isNEA && (
                  <p className="text-sm text-muted-foreground text-center px-4 animate-in fade-in duration-200">{t.neaDesc}</p>
                )}
              </div>
            )}

            {!(isNEA && isNEAGrade) && (
            <div className="space-y-3">
              <Label className="text-base font-bold">{t.difficultyLabel}</Label>
              <div className="flex gap-2">
                {DIFFICULTIES.map(d => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setDifficulty(d.value)}
                    className={`flex-1 h-14 rounded-2xl text-base font-bold border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                      difficulty === d.value
                        ? 'bg-secondary text-white border-secondary shadow-lg shadow-secondary/30 scale-105'
                        : 'bg-background border-border/60 text-foreground hover:border-secondary/50 hover:text-secondary'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${d.color} ${difficulty === d.value ? 'ring-2 ring-white/50' : ''}`} />
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            )}

            {testLimitError && (
              <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl animate-in fade-in slide-in-from-top-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-bold text-amber-800 dark:text-amber-200 text-sm">
                    {t.testLimitReached} ({testLimitError.used}/{testLimitError.limit})
                  </p>
                  <p className="text-amber-700 dark:text-amber-300 text-xs mt-0.5">{t.upgradeToContinue}</p>
                </div>
                <Link href="/pricing">
                  <Button size="sm" className="rounded-xl text-xs">{t.viewPlans}</Button>
                </Link>
              </div>
            )}

            <Button type="submit" disabled={createTest.isPending || (tab === 'image' && !image)} className="w-full h-16 rounded-2xl text-xl font-bold shadow-xl shadow-secondary/20 hover:-translate-y-1 transition-all bg-gradient-to-r from-secondary to-secondary/80 text-white border-0">
              {createTest.isPending ? <Loader2 className="w-8 h-8 animate-spin" /> : t.generatePracticeTest}
            </Button>
          </form>
        </Tabs>
      </Card>
    </div>
  );
}

function TakeTest({ id }: { id: number }) {
  const { data: test, isLoading } = useGetTest(id);
  const submitTest = useSubmitTest();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const { t } = useLanguage();

  if (isLoading) return <div className="p-12 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-secondary" /></div>;
  if (!test) return <div className="p-12 text-center text-xl text-muted-foreground font-medium">{t.testNotFound}</div>;

  const isCompleted = test.completedAt != null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedAnswers = Object.entries(answers).map(([qId, ans]) => ({
      questionId: Number(qId),
      answer: ans
    }));
    submitTest.mutate({ id, data: { answers: formattedAnswers } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['/api/tests', id] });
        queryClient.invalidateQueries({ queryKey: ['/api/tests'] });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="p-4 md:p-10 max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-card border border-border/50 p-6 md:p-8 rounded-[2rem] shadow-sm">
         <div>
           <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight">{test.topic}</h1>
           <div className="flex items-center gap-3 mt-4">
             <span className="px-3 py-1 bg-secondary/10 text-secondary font-bold rounded-lg text-sm capitalize">{test.subject}</span>
             <span className="px-3 py-1 bg-muted font-bold text-muted-foreground rounded-lg text-sm">{t.grade} {test.grade}</span>
           </div>
         </div>
         {isCompleted && test.score != null && (
           <div className="text-left md:text-right bg-background p-4 rounded-2xl border border-border/50 min-w-[150px]">
             <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">{t.finalScore}</p>
             <div className="text-5xl font-black text-secondary font-display">{Math.round(test.score)}%</div>
           </div>
         )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {test.questions.map((q, idx) => (
          <Card key={q.id} className={`p-6 md:p-8 rounded-[2rem] shadow-sm border ${
            isCompleted 
              ? (q.isCorrect 
                  ? 'bg-green-50/30 dark:bg-green-950/10 border-green-200 dark:border-green-900/50' 
                  : 'bg-red-50/30 dark:bg-red-950/10 border-red-200 dark:border-red-900/50') 
              : 'bg-card border-border/50'
          }`}>
            <h3 className="text-xl font-bold mb-6 flex items-start gap-3">
              <span className="flex-none w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm">{idx + 1}</span> 
              <span className="mt-0.5 leading-snug">{q.question}</span>
            </h3>
            
            {!isCompleted ? (
              q.questionType === 'multiple_choice' && q.options ? (
                <RadioGroup onValueChange={(val) => setAnswers(p => ({...p, [q.id]: val}))} className="space-y-3 ml-11">
                  {q.options.map((opt, i) => (
                    <div key={i} className="flex items-center space-x-4 bg-background border border-border/60 p-4 rounded-2xl hover:border-secondary/40 transition-all">
                      <RadioGroupItem value={opt} id={`q${q.id}-opt${i}`} className="w-5 h-5 text-secondary" />
                      <Label htmlFor={`q${q.id}-opt${i}`} className="flex-1 cursor-pointer text-base font-medium">{opt}</Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <div className="ml-11">
                  <Textarea 
                    placeholder={t.noAnswerProvided}
                    className="rounded-2xl min-h-[120px] text-base p-4 bg-background"
                    onChange={(e) => setAnswers(p => ({...p, [q.id]: e.target.value}))}
                  />
                </div>
              )
            ) : (
              <div className="space-y-6 ml-11">
                <div className="flex flex-col gap-3 text-base bg-background p-5 rounded-2xl border border-border/50">
                  <div className="flex items-start gap-3">
                    <span className="font-bold w-28 flex-none text-muted-foreground">{t.yourAnswer}</span>
                    <span className={`font-semibold flex items-center gap-2 ${q.isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                      {q.isCorrect ? <CheckCircle2 className="w-5 h-5"/> : <XCircle className="w-5 h-5"/>}
                      {q.userAnswer || t.noAnswerProvided}
                    </span>
                  </div>
                  {!q.isCorrect && (
                    <div className="flex items-start gap-3">
                      <span className="font-bold w-28 flex-none text-muted-foreground">{t.correct}</span>
                      <span className="text-green-600 dark:text-green-400 font-bold">{q.correctAnswer}</span>
                    </div>
                  )}
                </div>
                {q.feedback && (
                  <div className="p-5 bg-secondary/5 rounded-2xl border border-secondary/20">
                    <strong className="block mb-2 text-secondary font-bold">{t.tutorFeedback}</strong>
                    <div className="text-secondary-foreground/80">
                      <Markdown content={q.feedback} />
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>
        ))}

        <div className="pt-4">
          {!isCompleted ? (
            <Button type="submit" disabled={submitTest.isPending} size="lg" className="w-full h-16 text-xl rounded-2xl shadow-xl shadow-secondary/20 hover:-translate-y-1 transition-all font-bold bg-gradient-to-r from-secondary to-secondary/80">
              {submitTest.isPending ? <Loader2 className="w-8 h-8 animate-spin" /> : t.submitTest}
            </Button>
          ) : (
            <Button type="button" onClick={() => setLocation('/test-mode')} size="lg" variant="outline" className="w-full h-16 text-xl rounded-2xl font-bold border-2 hover:bg-secondary/5 hover:text-secondary hover:border-secondary transition-colors">
              {t.takeAnotherTest}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
