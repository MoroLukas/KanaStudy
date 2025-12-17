import { useEffect } from "react";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import StudyPage from "./pages/StudyPage";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import HiraganaPage from "./pages/HiraganaPage";
import KatakanaPage from "./pages/KatakanaPage";
import SettingsPage from "./pages/SettingsPage";

// Componente interno che gestisce lo scroll
const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll immediato quando cambia la location
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    scrollToTop();
    
    // Doppio check
    const timeoutId = setTimeout(scrollToTop, 0);
    const rafId = requestAnimationFrame(() => {
      scrollToTop();
      requestAnimationFrame(scrollToTop);
    });
    
    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-purple-950">
      <Navbar />
      <Routes>
          <Route path="/" element={<Navigate to="/study" replace />} />
          <Route path="/hiragana" element={<HiraganaPage />} />
          <Route path="/katakana" element={<KatakanaPage />} />
          <Route path="/study" element={<StudyPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/study" replace />} />
      </Routes>
      <Toaster />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
