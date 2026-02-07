import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { ChatAssistant } from './components/ChatAssistant';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <HashRouter>
      <main className="min-h-screen bg-gray-50 dark:bg-background selection:bg-accent selection:text-slate-900 flex flex-col transition-colors duration-300">
        <Navbar />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/portfolio" element={<div className="mt-16"><Portfolio /></div>} />
            <Route path="/assistant" element={<div className="mt-16"><ChatAssistant /></div>} />
          </Routes>
        </div>
        
        <Footer />
        
        {/* Floating Action Button for quick contact on mobile */}
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <a 
            href="https://wa.me/201015068900" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-14 bg-green-600 text-white rounded-full shadow-lg shadow-green-500/30 hover:bg-green-500 transition-colors"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            </svg>
          </a>
        </div>
      </main>
    </HashRouter>
  );
}

export default App;