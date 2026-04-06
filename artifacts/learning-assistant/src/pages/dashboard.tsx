import { useAuth } from "@workspace/replit-auth-web";
import { useGetProfile, useListOpenaiConversations, useListTests } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, FileText, Star, ChevronRight, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { CreateChatDialog } from "@/components/create-chat-dialog";
import { useLanguage } from "@/lib/i18n";
import { useOnboarding, OnboardingOverlay } from "@/components/onboarding";

// ─── Helper: clean display title for any test ───────────────────────────────

function formatTestTitle(test: {
  topic?: string | null;
  subject?: string | null;
  examType?: string | null;
}): string {
  const raw = (test.topic ?? "").trim();
  const subject = (test.subject ?? "").trim();

  // НВО тестове — topic е смислен текст, не JSON
  if (test.examType === "nvo_bel") {
    if (raw && !raw.startsWith("{")) return raw;
    return subject ? `НВО БЕЛ – ${subject}` : "НВО – Български език и литература";
  }

  // Custom тестове — topic е JSON стринг
  if (raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      const innerTopic: string = (parsed.topic ?? "").trim();
      const innerSubject: string = subject;
      if (innerTopic && innerSubject) return `${innerSubject} – ${innerTopic}`;
      if (innerTopic) return innerTopic;
      if (innerSubject) return `Тест по ${innerSubject}`;
    } catch {
      // JSON parse failed — don't show raw string
      if (subject) return `Тест по ${subject}`;
      return "Незаписан тест";
    }
  }

  // Plain topic string
  if (raw) return raw;
  if (subject) return `Тест по ${subject}`;
  return "Незаписан тест";
}

// ─── Helper: correct navigation path per test type ───────────────────────────

function getTestNavigationPath(test: {
  id?: number | null;
  examType?: string | null;
}): string | null {
  if (!test.id) return null;

  if (test.examType === "nvo_bel") {
    return `/nvo-bel/${test.id}`;
  }

  if (test.examType === "custom") {
    // Completed custom tests navigate to the setup page (no session restore yet)
    return `/custom-test`;
  }

  // Fallback for old tests without examType
  return `/test-mode`;
}

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  useGetProfile();
  const { data: chats } = useListOpenaiConversations();
  const { data: tests } = useListTests();
  const { showOnboarding, dismissOnboarding } = useOnboarding();

  const completedTests = tests?.filter(t => t.completedAt != null) || [];
  const avgScore = completedTests.length ? completedTests.reduce((a,b) => a + (b.score || 0), 0) / completedTests.length : 0;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-12 animate-in fade-in duration-500">
      {showOnboarding && <OnboardingOverlay onDismiss={dismissOnboarding} />}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground tracking-tight">{t.welcomeBack}, {user?.firstName || 'Student'}! 👋</h1>
          <p className="text-lg md:text-xl text-muted-foreground mt-3">{t.readyToLearn}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <CreateChatDialog>
            <Button size="lg" className="rounded-2xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all h-14 px-6 text-base bg-gradient-to-r from-primary to-primary/90">
              <MessageSquare className="w-5 h-5 mr-2.5" /> {t.newTutoringChat}
            </Button>
          </CreateChatDialog>
          <Button size="lg" variant="secondary" asChild className="rounded-2xl font-bold shadow-md hover:-translate-y-0.5 transition-all h-14 px-6 text-base bg-secondary/10 text-secondary border-0 hover:bg-secondary/20">
             <Link href="/test-mode"><BookOpen className="w-5 h-5 mr-2.5" /> {t.takeAPracticeTest}</Link>
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden p-8 rounded-[2rem] shadow-sm border-border/40 bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-t-[2rem]" />
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/8 rounded-full" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">{t.totalChats}</p>
          <div className="flex items-end justify-between">
            <h3 className="text-5xl font-display font-black text-foreground">{chats?.length || 0}</h3>
            <div className="p-3 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary/15 transition-colors">
              <MessageSquare className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card className="relative overflow-hidden p-8 rounded-[2rem] shadow-sm border-border/40 bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-secondary/50 rounded-t-[2rem]" />
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-secondary/8 rounded-full" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">{t.testsTaken}</p>
          <div className="flex items-end justify-between">
            <h3 className="text-5xl font-display font-black text-foreground">{completedTests.length}</h3>
            <div className="p-3 bg-secondary/10 text-secondary rounded-2xl group-hover:bg-secondary/15 transition-colors">
              <FileText className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card className="relative overflow-hidden p-8 rounded-[2rem] shadow-sm border-border/40 bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary/50 rounded-t-[2rem]" />
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/8 rounded-full" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">{t.avgScore}</p>
          <div className="flex items-end justify-between">
            <h3 className="text-5xl font-display font-black text-foreground">{Math.round(avgScore)}%</h3>
            <div className="p-3 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary/15 transition-colors">
              <Star className="w-6 h-6" />
            </div>
          </div>
          {completedTests.length > 0 && (
            <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                style={{ width: `${Math.round(avgScore)}%` }}
              />
            </div>
          )}
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold flex items-center gap-3"><MessageSquare className="w-6 h-6 text-primary"/> {t.recentChatsTitle}</h2>
          </div>
          <div className="space-y-3">
            {chats?.slice(0, 5).map(chat => (
              <Link key={chat.id} href={`/chat/${chat.id}`}>
                <Card className="p-5 rounded-2xl shadow-sm border-border/60 hover:shadow-md hover:border-primary/40 cursor-pointer transition-all flex justify-between items-center group bg-card/50 backdrop-blur-sm">
                  <div>
                    <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{chat.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold px-2 py-0.5 bg-primary/10 text-primary rounded-md capitalize">{chat.subject || t.general}</span>
                      <span className="text-sm text-muted-foreground">{format(new Date(chat.createdAt), "MMM d, yyyy")}</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <ChevronRight className="text-muted-foreground group-hover:text-primary transition-colors w-5 h-5" />
                  </div>
                </Card>
              </Link>
            ))}
            {chats?.length === 0 && <p className="text-muted-foreground p-8 bg-muted/20 rounded-2xl border border-dashed border-border/60 text-center font-medium">{t.noRecentChats}</p>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold flex items-center gap-3"><FileText className="w-6 h-6 text-secondary"/> {t.recentTestsTitle}</h2>
          </div>
          <div className="space-y-3">
            {tests?.slice(0, 5).map(test => {
              const title = formatTestTitle(test);
              const navPath = getTestNavigationPath(test);
              const isClickable = !!navPath;

              const cardContent = (
                <Card className={`p-5 rounded-2xl shadow-sm border-border/60 transition-all flex justify-between items-center group bg-card/50 backdrop-blur-sm ${isClickable ? "hover:shadow-md hover:border-secondary/40 cursor-pointer" : "opacity-70 cursor-default"}`}>
                  <div className="min-w-0 flex-1 mr-3">
                    <h4 className={`font-bold text-lg truncate ${isClickable ? "group-hover:text-secondary transition-colors" : ""}`}>{title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold px-2 py-0.5 bg-secondary/10 text-secondary rounded-md capitalize truncate max-w-[120px]">{test.subject || t.general}</span>
                      <span className="text-sm text-muted-foreground shrink-0">{test.score != null ? `${t.score}: ${Math.round(test.score)}%` : t.inProgress}</span>
                    </div>
                  </div>
                  {isClickable && (
                    <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-secondary/10 transition-colors shrink-0">
                      <ChevronRight className="text-muted-foreground group-hover:text-secondary transition-colors w-5 h-5" />
                    </div>
                  )}
                </Card>
              );

              return isClickable ? (
                <Link key={test.id} href={navPath!}>{cardContent}</Link>
              ) : (
                <div key={test.id}>{cardContent}</div>
              );
            })}
            {tests?.length === 0 && <p className="text-muted-foreground p-8 bg-muted/20 rounded-2xl border border-dashed border-border/60 text-center font-medium">{t.noRecentTests}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
