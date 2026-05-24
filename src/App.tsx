import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useThemeStore } from './store/useThemeStore';

// Layouts
import MainLayout from './components/layout/MainLayout';
import WorkspaceLayout from './components/layout/WorkspaceLayout';

// Pages
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import DeveloperPage from './pages/DeveloperPage';
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/SettingsPage';
import CalculatorPage from './pages/CalculatorPage';
import GraphPage from './pages/GraphPage';
import MatrixPage from './pages/MatrixPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const { theme, isDark } = useThemeStore();

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Remove all previous theme classes
    root.classList.remove('theme-sage', 'theme-clay', 'theme-ivory', 'theme-olive', 'theme-frost', 'theme-midnight', 'dark');
    
    // Add current theme class
    root.classList.add(`theme-${theme}`);
    
    // Add dark mode
    if (isDark) {
      root.classList.add('dark');
    }
  }, [theme, isDark]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/developer" element={<DeveloperPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* App Workspace Routes with WorkspaceLayout */}
        <Route path="/app" element={<WorkspaceLayout />}>
          <Route index element={<Navigate to="/app/calculator" replace />} />
          <Route path="calculator" element={<CalculatorPage />} />
          <Route path="graph" element={<GraphPage />} />
          <Route path="matrix" element={<MatrixPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
