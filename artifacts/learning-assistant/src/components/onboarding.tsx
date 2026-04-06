import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { BrainCircuit, FileText, Camera, GraduationCap, Sparkles, ChevronRight, ChevronLeft, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const ONBOARDING_KEY = "elai-onboarding-seen";

export function useOnboarding() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);
    if (!seen) setShow(true);
  }, []);

  const dismiss = () => {
    setShow(false);
    localStorage.setItem(ONBOARDING_KEY, "true");
  };

  return { showOnboarding: show, dismissOnboarding: dismiss };
}

export function OnboardingOverlay({ onDismiss }: { onDismiss: () => void }) {
  const [step, setStep] = useState(0);
  const { t } = useLanguage();

  const steps = [
    {
      icon: Sparkles,
      title: t.onboardingWelcome,
      desc: t.onboardingWelcomeDesc,
      color: "from-primary to-secondary",
      iconBg: "bg-primary/15",
      iconColor: "text-primary",
    },
    {
      icon: BrainCircuit,
      title: t.onboardingChat,
      desc: t.onboardingChatDesc,
      color: "from-blue-500 to-indigo-500",
      iconBg: "bg-blue-500/15",
      iconColor: "text-blue-500",
    },
    {
      icon: FileText,
      title: t.onboardingTests,
      desc: t.onboardingTestsDesc,
      color: "from-violet-500 to-purple-500",
      iconBg: "bg-violet-500/15",
      iconColor: "text-violet-500",
    },
    {
      icon: Camera,
      title: t.onboardingImage,
      desc: t.onboardingImageDesc,
      color: "from-emerald-500 to-teal-500",
      iconBg: "bg-emerald-500/15",
      iconColor: "text-emerald-500",
    },
    {
      icon: GraduationCap,
      title: t.onboardingNEA,
      desc: t.onboardingNEADesc,
      color: "from-amber-500 to-orange-500",
      iconBg: "bg-amber-500/15",
      iconColor: "text-amber-500",
    },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onDismiss} />

      <div className="relative w-full max-w-lg bg-card rounded-[2rem] shadow-2xl border border-border/50 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-500">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className={`h-2 bg-gradient-to-r ${current.color} transition-all duration-500`} />

        <div className="p-8 md:p-10 text-center">
          <div className={`w-20 h-20 ${current.iconBg} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm animate-in zoom-in-50 duration-500`}>
            <current.icon className={`w-10 h-10 ${current.iconColor}`} />
          </div>

          <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {current.title}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-md mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
            {current.desc}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 pb-4">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? `w-8 bg-gradient-to-r ${current.color}` : 'w-2 bg-border hover:bg-muted-foreground/40'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between p-6 pt-2">
          <Button
            variant="ghost"
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="rounded-xl font-semibold"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            {t.onboardingBack}
          </Button>

          {isLast ? (
            <Button
              onClick={onDismiss}
              className={`rounded-xl font-bold px-8 h-12 text-base bg-gradient-to-r ${current.color} text-white border-0 shadow-lg hover:-translate-y-0.5 transition-all`}
            >
              {t.onboardingStart}
            </Button>
          ) : (
            <Button
              onClick={() => setStep(s => s + 1)}
              className={`rounded-xl font-bold px-8 h-12 text-base bg-gradient-to-r ${current.color} text-white border-0 shadow-lg hover:-translate-y-0.5 transition-all`}
            >
              {t.onboardingNext}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
