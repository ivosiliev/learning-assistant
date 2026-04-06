import { useAuth } from "@workspace/replit-auth-web";
import { useLocation, Link } from "wouter";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Loader2, BrainCircuit, FileText, Camera, Atom, FlaskConical, Dna, Globe, Monitor, Landmark } from "lucide-react";
import { ThemeToggle } from "@/components/layout/app-layout";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/layout/language-selector";
import { ColorThemePicker } from "@/components/layout/color-theme-picker";

export default function Landing() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (isAuthenticated) setLocation("/dashboard");
  }, [isAuthenticated, setLocation]);

  const features = [
    {
      icon: BrainCircuit,
      title: t.feature1Title,
      desc: t.feature1Desc,
      color: "text-primary",
      bg: "bg-primary/10",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      icon: FileText,
      title: t.feature2Title,
      desc: t.feature2Desc,
      color: "text-secondary",
      bg: "bg-secondary/10",
      gradient: "from-secondary/20 to-secondary/5",
    },
    {
      icon: Camera,
      title: t.feature3Title,
      desc: t.feature3Desc,
      color: "text-primary",
      bg: "bg-primary/10",
      gradient: "from-primary/15 to-secondary/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          className="w-full h-full object-cover opacity-60 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-0 -right-32 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0 dark:opacity-40" />
      <div className="absolute -bottom-20 -left-32 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none z-0 dark:opacity-30" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-primary/15 to-secondary/15 rounded-xl ring-1 ring-primary/20 shadow-sm">
            <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
              <path d="M14 2L4 8v12l10 6 10-6V8L14 2z" fill="currentColor" className="text-primary" opacity="0.15"/>
              <path d="M14 2L4 8v12l10 6 10-6V8L14 2z" stroke="currentColor" className="text-primary" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M9 12.5c0-1.5 1-3 3-3.5" stroke="currentColor" className="text-primary" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="16.5" cy="11" r="1.5" fill="currentColor" className="text-secondary"/>
              <circle cx="11.5" cy="15" r="1.5" fill="currentColor" className="text-secondary"/>
              <path d="M13 17.5c1.5 1 3.5 0.5 4.5-0.5" stroke="currentColor" className="text-primary" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M14 2v6M4 8l6 4M24 8l-6 4" stroke="currentColor" className="text-primary" strokeWidth="1" opacity="0.3"/>
            </svg>
          </div>
          <span className="text-2xl font-bold font-display tracking-tight text-foreground">ELAI</span>
        </div>
        <div className="flex items-center gap-1">
          <LanguageSelector />
          <ColorThemePicker />
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 relative z-10 px-6 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full pt-8 pb-24">
          <div className="flex flex-col items-start gap-8 max-w-2xl">
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm rounded-full font-semibold shadow-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 transition-colors"
            >
              {t.tagline}
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.08] tracking-tight text-foreground">
              {t.heroTitle1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {t.heroTitle2}
              </span>{" "}
              <br />
              {t.heroTitle3}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{t.heroDesc}</p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <Link href="/register" className="w-full sm:w-auto">
                <Button
                  disabled={isLoading}
                  size="lg"
                  className="h-14 px-10 text-lg rounded-2xl shadow-xl shadow-primary/25 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 font-bold bg-gradient-to-r from-primary to-primary/80 text-white w-full border-0"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : t.getStarted}
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center relative w-full h-[560px] items-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-lighten" />
            <img
              src={`${import.meta.env.BASE_URL}images/learning-3d.png`}
              className="w-full h-full object-contain relative z-10 drop-shadow-2xl animate-in slide-in-from-bottom-12 fade-in duration-1000"
              alt="3D Learning Experience"
            />
          </div>
        </div>

        {/* Feature Cards */}
        <section className="pb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-foreground">
              {t.featuresTitle}
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className={`relative group rounded-[2rem] p-8 border border-border/40 bg-gradient-to-br ${f.gradient} backdrop-blur-sm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-card/60 rounded-[2rem]" />
                <div className="relative z-10">
                  <div className={`w-14 h-14 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    <f.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 text-foreground">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subjects Showcase */}
        <section className="pb-24">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: BrainCircuit, label: t.math, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20" },
              { icon: Atom, label: t.physics, color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20" },
              { icon: FlaskConical, label: t.chemistry, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
              { icon: Dna, label: t.biology, color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
              { icon: Landmark, label: t.history, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
              { icon: Globe, label: t.geography, color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20" },
              { icon: BookOpen, label: t.english, color: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20" },
              { icon: BookOpen, label: t.bulgarian, color: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20" },
              { icon: Monitor, label: t.computerScience, color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20" },
            ].map((s, i) => (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl border ${s.color} font-semibold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-sm`}
              >
                <s.icon className="w-4.5 h-4.5" />
                {s.label}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
