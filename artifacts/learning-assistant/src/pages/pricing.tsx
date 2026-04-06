import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Crown, Zap, Sparkles } from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

type SubscriptionData = {
  plan: "free" | "plus" | "ultra";
  planExpiresAt: string | null;
  messagesUsed: number;
  messagesLimit: number;
  testsUsed: number;
  testsLimit: number;
  studyBooksAccess: boolean;
};

function useSubscription() {
  return useQuery<SubscriptionData>({
    queryKey: ["subscription"],
    queryFn: async () => {
      const res = await fetch("/api/subscription", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch subscription");
      return res.json();
    },
  });
}

function useChangePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (plan: string) => {
      const res = await fetch("/api/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ plan }),
      });
      if (!res.ok) throw new Error("Failed to change plan");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
    },
  });
}

export default function PricingPage() {
  const { t } = useLanguage();
  const { data: sub, isLoading } = useSubscription();
  const changePlan = useChangePlan();
  const [changingTo, setChangingTo] = useState<string | null>(null);

  const handleChangePlan = async (planId: string) => {
    setChangingTo(planId);
    try {
      await changePlan.mutateAsync(planId);
    } finally {
      setChangingTo(null);
    }
  };

  const currentPlan = sub?.plan ?? "free";

  const plans = [
    {
      id: "free",
      name: t.freePlan,
      price: t.freePlanPrice,
      icon: Zap,
      color: "text-muted-foreground",
      bgGradient: "from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900",
      borderColor: "border-border",
      features: [
        { text: `10 ${t.messagesPerDay}`, included: true },
        { text: `5 ${t.testsPerWeek}`, included: true },
        { text: t.studyBooksAccess, included: false },
      ],
    },
    {
      id: "plus",
      name: t.plusPlan,
      price: t.plusPlanPrice,
      icon: Crown,
      color: "text-blue-500",
      bgGradient: "from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50",
      borderColor: "border-blue-200 dark:border-blue-800",
      features: [
        { text: `30 ${t.messagesPerDay}`, included: true },
        { text: `10 ${t.testsPerWeek}`, included: true },
        { text: t.studyBooksAccess, included: true },
      ],
    },
    {
      id: "ultra",
      name: t.ultraPlan,
      price: t.ultraPlanPrice,
      icon: Sparkles,
      color: "text-amber-500",
      bgGradient: "from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/50",
      borderColor: "border-amber-200 dark:border-amber-800",
      features: [
        { text: `${t.unlimited} ${t.messagesPerDay}`, included: true },
        { text: `${t.unlimited} ${t.testsPerWeek}`, included: true },
        { text: t.studyBooksAccess, included: true },
      ],
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto p-6 md:p-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-3">{t.pricingTitle}</h1>
          <p className="text-muted-foreground text-lg">{t.pricingDesc}</p>
        </div>

        {sub && !isLoading && (
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-card border shadow-sm">
              <span className="text-sm text-muted-foreground">{t.currentPlan}:</span>
              <Badge variant={currentPlan === "ultra" ? "default" : currentPlan === "plus" ? "secondary" : "outline"} className="text-sm px-3 py-1">
                {currentPlan === "free" ? t.freePlan : currentPlan === "plus" ? t.plusPlan : t.ultraPlan}
              </Badge>
              {sub.planExpiresAt && currentPlan !== "free" && (
                <span className="text-xs text-muted-foreground">
                  {t.planExpires}: {new Date(sub.planExpiresAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const isCurrent = currentPlan === plan.id;
            const isUpgrade = (currentPlan === "free" && plan.id !== "free") ||
                              (currentPlan === "plus" && plan.id === "ultra");
            const isDowngrade = (currentPlan === "ultra" && plan.id !== "ultra") ||
                                (currentPlan === "plus" && plan.id === "free");
            const Icon = plan.icon;

            return (
              <Card
                key={plan.id}
                className={`relative overflow-hidden transition-all hover:shadow-lg ${
                  isCurrent ? "ring-2 ring-primary shadow-lg" : ""
                } ${plan.id === "plus" ? "md:shadow-xl md:z-10" : ""}`}
              >
                {isCurrent && (
                  <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-bl-xl">
                    {t.planActive}
                  </div>
                )}
                <CardHeader className={`bg-gradient-to-br ${plan.bgGradient} pb-6`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-xl bg-white/80 dark:bg-black/20 shadow-sm`}>
                      <Icon className={`w-6 h-6 ${plan.color}`} />
                    </div>
                    <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-display">{plan.price === "0" ? t.freePlanPrice : plan.price}</span>
                    {plan.price !== "0" && (
                      <span className="text-muted-foreground text-sm">{t.perMonth}</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-6 pb-8 space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-emerald-600" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                            <X className="w-3 h-3 text-red-500" />
                          </div>
                        )}
                        <span className={`text-sm ${feature.included ? "" : "text-muted-foreground line-through"}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    {isCurrent ? (
                      <Button disabled className="w-full rounded-xl h-11" variant="outline">
                        {t.currentPlan}
                      </Button>
                    ) : isUpgrade ? (
                      <Button
                        className="w-full rounded-xl h-11 bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-md hover:-translate-y-0.5 transition-all"
                        onClick={() => handleChangePlan(plan.id)}
                        disabled={changingTo !== null}
                      >
                        {changingTo === plan.id ? t.loading : t.upgrade}
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        className="w-full rounded-xl h-11"
                        onClick={() => handleChangePlan(plan.id)}
                        disabled={changingTo !== null}
                      >
                        {changingTo === plan.id ? t.loading : t.downgrade}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {sub && !isLoading && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.messagesPerDay}</span>
                <span className="font-bold">
                  {sub.messagesLimit === -1 ? (
                    <span className="text-emerald-600">{t.unlimited}</span>
                  ) : (
                    `${sub.messagesUsed} / ${sub.messagesLimit}`
                  )}
                </span>
              </div>
              {sub.messagesLimit !== -1 && (
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      sub.messagesUsed >= sub.messagesLimit ? "bg-red-500" : "bg-primary"
                    }`}
                    style={{ width: `${Math.min(100, (sub.messagesUsed / sub.messagesLimit) * 100)}%` }}
                  />
                </div>
              )}
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.testsPerWeek}</span>
                <span className="font-bold">
                  {sub.testsLimit === -1 ? (
                    <span className="text-emerald-600">{t.unlimited}</span>
                  ) : (
                    `${sub.testsUsed} / ${sub.testsLimit}`
                  )}
                </span>
              </div>
              {sub.testsLimit !== -1 && (
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      sub.testsUsed >= sub.testsLimit ? "bg-red-500" : "bg-secondary"
                    }`}
                    style={{ width: `${Math.min(100, (sub.testsUsed / sub.testsLimit) * 100)}%` }}
                  />
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
