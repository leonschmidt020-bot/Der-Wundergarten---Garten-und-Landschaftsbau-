import React, { useState, useEffect } from 'react';
import Navigation from './layout/Navigation';
import Footer from './layout/Footer';
import FloatingCallButton from './layout/FloatingCallButton';
import { routes } from './data/routes';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Force scroll to top whenever currentPage changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Instant jump instead of smooth to ensure user sees top immediately
    });
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    // Map 'about' to 'philosophy' if needed or vice versa, to ensure consistency
    // The previous app used 'philosophy' for About page.
    // Navigation items use 'philosophy'.
    // routes has both.
    setCurrentPage(page);
  };

  const renderPage = () => {
    const Component = routes[currentPage] || routes['home'];
    return <Component onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans overflow-x-hidden w-full">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow pt-[104px] md:pt-[120px] w-full">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingCallButton />
    </div>
  );
}

export default App;