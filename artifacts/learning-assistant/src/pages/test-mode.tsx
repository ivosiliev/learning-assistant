import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calculator, ChevronRight, GraduationCap, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function TestModePage() {
  const { t } = useLanguage();

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-12 text-center">
        <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <GraduationCap className="w-10 h-10 text-secondary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">
          {t.practiceTests}
        </h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">
          {t.practiceTestsDesc || "Симулирай официален НВО изпит с автентична структура и AI оценяване"}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Link href="/nvo-bel">
          <Card className="group relative p-8 rounded-[2rem] shadow-lg border-2 border-border/50 bg-gradient-to-br from-card to-secondary/5 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-8 translate-x-8" />
            <div className="relative">
              <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors">
                <BookOpen className="w-7 h-7 text-secondary" />
              </div>
              <Badge className="mb-3 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800 font-semibold">
                {t.available || "Активен"}
              </Badge>
              <h2 className="text-2xl font-display font-black tracking-tight mb-2">
                НВО – БЕЛ
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Български език и литература след VII клас
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">26 задачи</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">100 точки</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">2 части</span>
              </div>
              <div className="flex items-center gap-2 text-secondary font-bold text-sm group-hover:gap-3 transition-all">
                <span>{t.startExam || "Стартирай изпит"}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Card>
        </Link>

        <Card className="relative p-8 rounded-[2rem] shadow-sm border-2 border-dashed border-border/40 bg-muted/20 overflow-hidden opacity-70 cursor-not-allowed">
          <div className="absolute top-0 right-0 w-32 h-32 bg-muted/20 rounded-full -translate-y-8 translate-x-8" />
          <div className="relative">
            <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mb-5">
              <Calculator className="w-7 h-7 text-muted-foreground" />
            </div>
            <Badge variant="secondary" className="mb-3 font-semibold">
              {t.comingSoon || "В разработка"}
            </Badge>
            <h2 className="text-2xl font-display font-black tracking-tight mb-2 text-muted-foreground">
              НВО – Математика
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Математика след VII клас
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold rounded-full">Скоро</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground font-bold text-sm">
              <span>{t.comingSoon || "Очаквайте скоро"}</span>
            </div>
          </div>
        </Card>
      </div>

      <Link href="/custom-test">
        <Card className="group relative p-8 rounded-[2rem] shadow-lg border-2 border-border/50 bg-gradient-to-br from-card to-primary/5 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-12 translate-x-12" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 font-semibold">
                Активен · I – VII клас
              </Badge>
              <h2 className="text-2xl font-display font-black tracking-tight mb-2">
                Генерирай тест за самоподготовка
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                За ученици от I до VII клас включително. Избери клас, предмет, тема и AI генерира персонализиран тест съобразен с учебните програми на МОН.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">БЕЛ</span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">Математика</span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">История</span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">Природни науки</span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">и още...</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all shrink-0">
              <span>Създай тест</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </Card>
      </Link>
    </div>
  );
}
