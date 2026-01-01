import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCallButton from './components/FloatingCallButton';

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
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'philosophy':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans overflow-x-hidden w-full">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow pt-[104px] md:pt-[120px] w-full">
        {renderPage()}
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}

export default App;