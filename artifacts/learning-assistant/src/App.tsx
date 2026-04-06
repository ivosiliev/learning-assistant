import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { ThemeProvider } from "@/lib/theme-provider";
import { LanguageProvider } from "@/lib/i18n";
import { ColorThemeProvider } from "@/lib/color-theme";
import Landing from "@/pages/landing";
import LoginPage from "@/pages/login";
import RegisterPage from "@/pages/register";
import Dashboard from "@/pages/dashboard";
import ChatPage from "@/pages/chat";
import TestModePage from "@/pages/test-mode";
import NVOBelPage from "@/pages/nvo-bel";
import CustomTestPage from "@/pages/custom-test";
import EscapeRoomPage from "@/pages/escape-room";
import StudyBooksPage from "@/pages/study-books";
import ProfilePage from "@/pages/profile";
import PricingPage from "@/pages/pricing";
import { Protected } from "@/components/layout/protected";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/dashboard"><Protected><Dashboard /></Protected></Route>
      <Route path="/chat/:id?"><Protected><ChatPage /></Protected></Route>
      <Route path="/test-mode/:id?"><Protected><TestModePage /></Protected></Route>
      <Route path="/nvo-bel/:id?"><Protected><NVOBelPage /></Protected></Route>
      <Route path="/custom-test/:id?"><Protected><CustomTestPage /></Protected></Route>
      <Route path="/escape-room"><Protected><EscapeRoomPage /></Protected></Route>
      <Route path="/study-books"><Protected><StudyBooksPage /></Protected></Route>
      <Route path="/pricing"><Protected><PricingPage /></Protected></Route>
      <Route path="/profile"><Protected><ProfilePage /></Protected></Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
      <ThemeProvider defaultTheme="light">
      <ColorThemeProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ColorThemeProvider>
      </ThemeProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
