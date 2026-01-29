
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import CoursesPage from './components/CoursesPage';
import AdmissionsPage from './components/AdmissionsPage';
import ContactPage from './components/ContactPage';
import Achievements from './components/Achievements';
import { Home } from 'lucide-react';

type View = 'home' | 'courses' | 'admissions' | 'achievements' | 'contact';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  // Smooth scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <Hero setView={setView} />
            <Achievements />
          </motion.div>
        );
      case 'courses':
        return <CoursesPage key="courses" onBack={() => setView('home')} />;
      case 'admissions':
        return <AdmissionsPage key="admissions" onBack={() => setView('home')} />;
      case 'contact':
        return <ContactPage key="contact" onBack={() => setView('home')} />;
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="relative bg-[#0c0a1d] min-h-screen">
      {/* Universal Floating Home Button - visible on subpages */}
      <AnimatePresence>
        {view !== 'home' && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setView('home')}
            className="fixed top-8 left-8 z-[100] w-14 h-14 glass rounded-2xl flex items-center justify-center text-white border border-white/20 hover:scale-110 transition-transform shadow-2xl"
          >
            <Home size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {renderView()}
      </AnimatePresence>

      <footer className="py-20 bg-[#080614] border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center font-bold text-white border border-white/10 text-xs">V</div>
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                © 2024 Vidisha Junior College. Fluid Excellence.
              </span>
            </div>
            <div className="flex space-x-8 text-white/20 text-[10px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <button onClick={() => setView('contact')} className="hover:text-white transition-colors uppercase">Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
