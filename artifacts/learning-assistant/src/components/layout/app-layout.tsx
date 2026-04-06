import { useAuth } from "@workspace/replit-auth-web";
import { Link, useLocation } from "wouter";
import { SidebarProvider, SidebarTrigger, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, FileText, User, LogOut, BookOpen, Plus, MessageSquare, Sun, Moon, Library, Crown, Coins, ShoppingBag, Gamepad2 } from "lucide-react";
import { useListOpenaiConversations } from "@workspace/api-client-react";
import { CreateChatDialog } from "@/components/create-chat-dialog";
import { useTheme } from "@/lib/theme-provider";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/layout/language-selector";
import { ColorThemePicker } from "@/components/layout/color-theme-picker";
import { useQuery } from "@tanstack/react-query";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")} className="rounded-full hover-elevate">
      <Sun className="h-5 w-5 dark:hidden text-muted-foreground" />
      <Moon className="h-5 w-5 hidden dark:block text-muted-foreground" />
    </Button>
  );
}

export function CoinDisplay() {
  const { data } = useQuery<{ balance: number }>({
    queryKey: ["coins"],
    queryFn: async () => {
      const res = await fetch("/api/coins", { credentials: "include" });
      if (!res.ok) return { balance: 0 };
      return res.json();
    },
    refetchInterval: 30000,
  });
  const { t } = useLanguage();

  return (
    <Link href="/shop">
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 cursor-pointer hover:shadow-md transition-all">
        <Coins className="w-4 h-4 text-amber-500" />
        <span className="font-bold text-sm text-amber-700 dark:text-amber-300">{data?.balance ?? 0}</span>
        <span className="text-xs text-amber-600/70 dark:text-amber-400/70">{t.coins || "coins"}</span>
      </div>
    </Link>
  );
}

export function AppSidebar() {
  const [location] = useLocation();
  const { data: chats } = useListOpenaiConversations();
  const { t } = useLanguage();

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="p-4 bg-gradient-to-b from-primary/8 to-transparent">
        <div className="flex items-center gap-2.5 px-2 pb-4 pt-2">
          <div className="p-1.5 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl ring-1 ring-primary/20 shadow-sm">
            <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none">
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
        <CoinDisplay />
        <CreateChatDialog>
          <Button className="w-full justify-start gap-2 shadow-md font-semibold rounded-xl h-11 hover:-translate-y-0.5 transition-all bg-gradient-to-r from-primary to-secondary text-white border-0 mt-2">
            <Plus className="w-4 h-4" /> {t.newChat}
          </Button>
        </CreateChatDialog>
      </SidebarHeader>
      
      <SidebarContent className="p-2 gap-6 bg-transparent">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 px-3">{t.menu}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/dashboard"} className="rounded-xl h-11 data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-semibold transition-all">
                  <Link href="/dashboard">
                    <Home className="w-4 h-4" />
                    <span>{t.dashboard}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.startsWith("/test-mode") || location.startsWith("/nvo-bel")} className="rounded-xl h-11 data-[active=true]:bg-secondary/10 data-[active=true]:text-secondary data-[active=true]:font-semibold transition-all">
                  <Link href="/test-mode">
                    <FileText className="w-4 h-4" />
                    <span>{t.practiceTests}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.startsWith("/study-books")} className="rounded-xl h-11 data-[active=true]:bg-emerald-500/10 data-[active=true]:text-emerald-600 data-[active=true]:font-semibold transition-all">
                  <Link href="/study-books">
                    <Library className="w-4 h-4" />
                    <span>{t.studyBooks}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/shop"} className="rounded-xl h-11 data-[active=true]:bg-amber-500/10 data-[active=true]:text-amber-600 data-[active=true]:font-semibold transition-all">
                  <Link href="/shop">
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.shop || "Shop"}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.startsWith("/escape-rooms")} className="rounded-xl h-11 data-[active=true]:bg-violet-500/10 data-[active=true]:text-violet-600 data-[active=true]:font-semibold transition-all">
                  <Link href="/escape-rooms">
                    <Gamepad2 className="w-4 h-4" />
                    <span>{t.escapeRooms || "Escape Rooms"}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/pricing"} className="rounded-xl h-11 data-[active=true]:bg-gray-500/10 data-[active=true]:text-gray-600 data-[active=true]:font-semibold transition-all">
                  <Link href="/pricing">
                    <Crown className="w-4 h-4" />
                    <span>{t.pricing}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 px-3 flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5" /> {t.recentChats}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {chats?.slice(0, 10).map(chat => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton asChild isActive={location === `/chat/${chat.id}`} className="rounded-xl h-10 text-sm transition-all">
                    <Link href={`/chat/${chat.id}`}>
                      <span className="truncate">{chat.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {chats?.length === 0 && (
                <div className="px-4 py-3 text-xs font-medium text-muted-foreground bg-muted/30 rounded-xl border border-dashed">{t.noChatsYet}</div>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const style = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  } as React.CSSProperties;

  return (
    <SidebarProvider style={style}>
      <div className="flex h-screen w-full bg-background overflow-hidden selection:bg-primary/20 selection:text-primary">
        <AppSidebar />
        <div className="flex flex-col flex-1 w-full overflow-hidden relative">
          <header className="flex-none flex items-center justify-between px-4 py-3 border-b border-border/40 bg-card/60 backdrop-blur-xl z-20">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-muted/50 transition-colors rounded-xl w-10 h-10" />
              <div className="font-display font-bold text-xl md:hidden text-primary">ELAI</div>
            </div>
            <div className="flex items-center gap-1">
              <LanguageSelector />
              <ColorThemePicker />
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full overflow-hidden hover:ring-2 ring-primary/20 transition-all">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={user?.profileImageUrl || undefined} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-bold">{user?.firstName?.[0] || 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 rounded-2xl shadow-xl border-border/50 p-2">
                  <div className="p-3 mb-1">
                    <p className="font-bold font-display truncate text-base">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <DropdownMenuItem asChild className="p-3 cursor-pointer rounded-xl font-medium focus:bg-primary/10 focus:text-primary transition-colors">
                    <Link href="/profile"><User className="w-4 h-4 mr-3"/> {t.profileSettings}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout} className="p-3 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10 rounded-xl font-medium transition-colors mt-1">
                    <LogOut className="w-4 h-4 mr-3"/> {t.logOut}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto w-full relative z-10">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
