import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LoginModal } from "./components/LoginModal";
import { LandingPage } from "./pages/LandingPage";
import { UploadAnalyzePage } from "./pages/UploadAnalyzePage";
import { DashboardPage } from "./pages/DashboardPage";
import { HistoryPage } from "./pages/HistoryPage";
import { PricingPage } from "./pages/PricingPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AboutPage } from "./pages/AboutPage";
import { DEMO_ANALYSIS, INITIAL_HISTORY } from "./data/mockData";
import type { AnalysisResult, PageId } from "./types";

const HISTORY_STORAGE_KEY = "resumelytics_history_v1";

export function App() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [history, setHistory] = useState<AnalysisResult[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_HISTORY;
    } catch {
      return INITIAL_HISTORY;
    }
  });
  const [currentAnalysis, setCurrentAnalysis] =
    useState<AnalysisResult>(DEMO_ANALYSIS);
  const [apiBaseUrl, setApiBaseUrl] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setCurrentAnalysis(result);
    setHistory((prev) => [result, ...prev]);
    navigate("dashboard");
  };

  const handleRunDemo = () => {
    setCurrentAnalysis(DEMO_ANALYSIS);
    navigate("dashboard");
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06070d] text-white">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onOpenLogin={() => setLoginOpen(true)}
        userEmail={userEmail}
      />

      <main className="flex-1">
        {activePage === "home" && (
          <LandingPage
            onAnalyzeClick={() => navigate("upload")}
            onDemoClick={handleRunDemo}
          />
        )}

        {activePage === "upload" && (
          <UploadAnalyzePage
            apiBaseUrl={apiBaseUrl}
            onAnalysisComplete={handleAnalysisComplete}
            onRunDemo={handleRunDemo}
          />
        )}

        {activePage === "dashboard" && (
          <DashboardPage
            analysis={currentAnalysis}
            onNewAnalysis={() => navigate("upload")}
          />
        )}

        {activePage === "history" && (
          <HistoryPage
            history={history}
            onSelect={(item) => {
              setCurrentAnalysis(item);
              navigate("dashboard");
            }}
            onDelete={handleDeleteHistory}
          />
        )}

        {activePage === "pricing" && (
          <PricingPage onSelectPlan={() => navigate("upload")} />
        )}

        {activePage === "settings" && (
          <SettingsPage
            apiBaseUrl={apiBaseUrl}
            onSaveApiBaseUrl={setApiBaseUrl}
          />
        )}

        {activePage === "about" && <AboutPage />}
      </main>

      <Footer onNavigate={navigate} />

      <LoginModal
        isOpen={loginOpen}
        userEmail={userEmail}
        onClose={() => setLoginOpen(false)}
        onLogin={(email) => setUserEmail(email)}
        onLogout={() => setUserEmail(null)}
      />
    </div>
  );
}

export default App;
