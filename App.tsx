
import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import CourseDetails from './pages/CourseDetails';
import Membership from './pages/Membership';
import Profile from './pages/Profile';
import LanguageSettings from './pages/LanguageSettings';
import PaymentRegister from './pages/PaymentRegister';
import PaymentSuccess from './pages/PaymentSuccess';
import ColumnDetail from './pages/ColumnDetail';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourseId(courseId);
    handleNavigate('details');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={handleNavigate} onCourseSelect={handleCourseSelect} />;
      case 'details': return <CourseDetails onNavigate={handleNavigate} courseId={selectedCourseId} />;
      case 'membership': return <Membership onNavigate={handleNavigate} />;
      case 'profile': return <Profile onNavigate={handleNavigate} />;
      case 'settings': return <LanguageSettings onNavigate={handleNavigate} />;
      case 'payment-register': return <PaymentRegister onNavigate={handleNavigate} />;
      case 'payment-success': return <PaymentSuccess onNavigate={handleNavigate} />;
      case 'column-detail': return <ColumnDetail onNavigate={handleNavigate} />;
      default: return <Home onNavigate={handleNavigate} onCourseSelect={handleCourseSelect} />;
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-300 dark:bg-background-dark bg-background-light text-slate-900 dark:text-white font-sans max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed top-20 right-4 z-[99] size-10 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/30 text-primary"
      >
        <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
      </button>

      {renderPage()}
    </div>
  );
};

export default App;
