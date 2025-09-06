import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./components/Login";
import { ThemeProvider, useTheme } from "next-themes";

const queryClient = new QueryClient();

const AppContent = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const user = localStorage.getItem("currentUser") || "";
    setIsLoggedIn(loggedIn);
    setCurrentUser(user);
  }, []);

  const handleLogin = (success: boolean) => {
    setIsLoggedIn(success);
    const user = localStorage.getItem("currentUser") || "";
    setCurrentUser(user);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <button
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="fixed top-4 right-4 z-50 rounded bg-primary px-4 py-2 text-primary-foreground transition hover:bg-primary-dark"
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index currentUser={currentUser} />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const App = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
