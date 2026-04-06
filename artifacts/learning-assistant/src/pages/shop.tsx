import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useLanguage } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Coins, Crown, Gem, Rainbow, Star, MessageCirclePlus,
  GraduationCap, Brain, SmilePlus, TreePine, Waves, Sparkles,
  Check, ShoppingBag
} from "lucide-react";

type ShopItem = {
  id: number;
  itemKey: string;
  category: string;
  cost: number;
  name: string;
  description: string;
  icon: string | null;
  owned: boolean;
};

const iconMap: Record<string, React.ReactNode> = {
  crown: <Crown className="w-8 h-8" />,
  gem: <Gem className="w-8 h-8" />,
  rainbow: <Rainbow className="w-8 h-8" />,
  stars: <Sparkles className="w-8 h-8" />,
  waves: <Waves className="w-8 h-8" />,
  "tree-pine": <TreePine className="w-8 h-8" />,
  "message-circle-plus": <MessageCirclePlus className="w-8 h-8" />,
  "graduation-cap": <GraduationCap className="w-8 h-8" />,
  brain: <Brain className="w-8 h-8" />,
  "smile-plus": <SmilePlus className="w-8 h-8" />,
};

const categoryColors: Record<string, { bg: string; border: string; icon: string }> = {
  customization: { bg: "from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30", border: "border-violet-200 dark:border-violet-800", icon: "text-violet-500" },
  credits: { bg: "from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30", border: "border-blue-200 dark:border-blue-800", icon: "text-blue-500" },
};

export default function ShopPage() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [purchasingId, setPurchasingId] = useState<number | null>(null);
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);

  const { data, isLoading } = useQuery<{ balance: number; items: ShopItem[] }>({
    queryKey: ["shop"],
    queryFn: async () => {
      const res = await fetch("/api/shop/items", { credentials: "include" });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const purchase = useMutation({
    mutationFn: async (itemId: number) => {
      const res = await fetch("/api/shop/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ itemId }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error);
      }
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["shop"] });
      queryClient.invalidateQueries({ queryKey: ["coins"] });
      setPurchaseMessage(t.purchaseSuccess || "Purchase successful!");
      setTimeout(() => setPurchaseMessage(null), 3000);
    },
  });

  const handlePurchase = async (itemId: number) => {
    setPurchasingId(itemId);
    try {
      await purchase.mutateAsync(itemId);
    } catch {
    } finally {
      setPurchasingId(null);
    }
  };

  const balance = data?.balance ?? 0;
  const items = data?.items ?? [];

  const customizations = items.filter(i => i.category === "customization");
  const credits = items.filter(i => i.category === "credits");

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto p-6 md:p-10 animate-in fade-in duration-500">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display">{t.shopTitle || "EL AI Shop"}</h1>
            <p className="text-muted-foreground mt-2">{t.shopDesc || "Spend your coins on customizations and bonuses"}</p>
          </div>
          <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/40 dark:to-yellow-950/40 border border-amber-200 dark:border-amber-800 shadow-sm">
            <Coins className="w-6 h-6 text-amber-500" />
            <span className="text-2xl font-bold font-display text-amber-700 dark:text-amber-300">{balance}</span>
            <span className="text-sm text-amber-600/70 dark:text-amber-400/70">{t.coins || "coins"}</span>
          </div>
        </div>

        {purchaseMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-medium flex items-center gap-2 animate-in slide-in-from-top duration-300">
            <Check className="w-5 h-5" />
            {purchaseMessage}
          </div>
        )}

        {purchase.isError && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 font-medium animate-in slide-in-from-top duration-300">
            {purchase.error?.message || "Purchase failed"}
          </div>
        )}

        <section className="mb-12">
          <h2 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-violet-500" />
            {t.customizations || "Customizations"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {customizations.map(item => {
              const colors = categoryColors[item.category] || categoryColors.customization;
              return (
                <Card key={item.id} className={`overflow-hidden border-2 ${colors.border} transition-all hover:shadow-lg`}>
                  <div className={`bg-gradient-to-br ${colors.bg} p-6 flex items-center justify-center`}>
                    <div className={colors.icon}>
                      {iconMap[item.icon || ""] || <ShoppingBag className="w-8 h-8" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-base">{item.name}</h3>
                      {item.owned && <Badge variant="secondary" className="text-xs">{t.owned || "Owned"}</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-amber-700 dark:text-amber-300">{item.cost}</span>
                      </div>
                      {item.owned ? (
                        <Button disabled variant="outline" size="sm" className="rounded-xl">
                          <Check className="w-4 h-4 mr-1" /> {t.owned || "Owned"}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="rounded-xl"
                          disabled={balance < item.cost || purchasingId !== null}
                          onClick={() => handlePurchase(item.id)}
                        >
                          {purchasingId === item.id ? (t.loading || "...") : (t.buy || "Buy")}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
            <MessageCirclePlus className="w-5 h-5 text-blue-500" />
            {t.bonusCredits || "Bonus Credits"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {credits.map(item => {
              const colors = categoryColors[item.category] || categoryColors.credits;
              return (
                <Card key={item.id} className={`overflow-hidden border-2 ${colors.border} transition-all hover:shadow-lg`}>
                  <div className={`bg-gradient-to-br ${colors.bg} p-6 flex items-center justify-center`}>
                    <div className={colors.icon}>
                      {iconMap[item.icon || ""] || <ShoppingBag className="w-8 h-8" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-amber-700 dark:text-amber-300">{item.cost}</span>
                      </div>
                      <Button
                        size="sm"
                        className="rounded-xl"
                        disabled={balance < item.cost || purchasingId !== null}
                        onClick={() => handlePurchase(item.id)}
                      >
                        {purchasingId === item.id ? (t.loading || "...") : (t.buy || "Buy")}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        )}
      </div>
    </AppLayout>
  );
}
