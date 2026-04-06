import { useState, useEffect } from "react";
import { useAuth } from "@workspace/replit-auth-web";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, UserPlus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ThemeToggle } from "@/components/layout/app-layout";
import { LanguageSelector } from "@/components/layout/language-selector";
import { ColorThemePicker } from "@/components/layout/color-theme-picker";

export default function RegisterPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) setLocation("/dashboard");
  }, [isAuthenticated, setLocation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, firstName, lastName }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      <div className="absolute top-0 -right-32 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0 dark:opacity-40" />
      <div className="absolute -bottom-20 -left-32 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none z-0 dark:opacity-30" />

      <header className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-3 no-underline">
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
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSelector />
          <ColorThemePicker />
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 relative z-10 flex items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-display tracking-tight">{t.registerTitle}</h1>
            <p className="text-muted-foreground mt-2">{t.registerSubtitle}</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
            {error && (
              <div className="mb-6 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t.firstNameLabel}</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                    className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t.lastNameLabel}</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    autoComplete="family-name"
                    className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">{t.emailLabel}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">{t.passwordLabel}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-xl font-semibold bg-gradient-to-r from-primary to-primary/80 text-white mt-2"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <span className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    {t.registerButton}
                  </span>
                )}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 text-muted-foreground">{t.orContinueWith}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                disabled
                className="flex items-center justify-center h-11 rounded-xl border border-border bg-background hover:bg-muted/50 transition-colors opacity-60 cursor-not-allowed"
                title={t.comingSoon}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </button>
              <button
                type="button"
                disabled
                className="flex items-center justify-center h-11 rounded-xl border border-border bg-background hover:bg-muted/50 transition-colors opacity-60 cursor-not-allowed"
                title={t.comingSoon}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
              </button>
              <button
                type="button"
                disabled
                className="flex items-center justify-center h-11 rounded-xl border border-border bg-background hover:bg-muted/50 transition-colors opacity-60 cursor-not-allowed"
                title={t.comingSoon}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 5.5A2.5 2.5 0 015.5 3h5v8.5H3V5.5zM13.5 3h5A2.5 2.5 0 0121 5.5v6H13.5V3zM3 14.5h7.5V21H5.5A2.5 2.5 0 013 18.5v-4zM13.5 14.5H21v4a2.5 2.5 0 01-2.5 2.5h-5v-6.5z"/>
                </svg>
              </button>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              {t.haveAccount}{" "}
              <Link href="/login" className="text-primary font-semibold hover:underline">
                {t.loginButton}
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
