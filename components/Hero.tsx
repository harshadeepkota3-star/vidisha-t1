
import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface HeroProps {
  setView: (view: any) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const { scrollY } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const contentOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const contentScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const navLinks = [
    { name: 'Home', action: () => setView('home') },
    { name: 'Courses', action: () => setView('courses') },
    { name: 'Admissions', action: () => setView('admissions') },
    { name: 'Contact', action: () => setView('contact') }
  ];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0c0a1d]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div style={{ y: y1 }} className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#2D1B69]/30 rounded-full blur-[120px]" />
        <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF8A65]/20 rounded-full blur-[100px]" />
      </div>

      <motion.header className="relative z-50 w-full px-6 pt-10">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => setView('home')}>
              <div className="w-12 h-12 bg-gradient-to-tr from-[#2D1B69] to-[#FF8A65] rounded-xl flex items-center justify-center font-bold text-white text-2xl shadow-lg group-hover:scale-110 transition-transform">V</div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl tracking-tighter leading-none">VIDISHA</span>
                <span className="text-[#FF8A65] text-[10px] font-bold tracking-[0.2em] uppercase">Junior College</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-2">
              <div className="glass px-8 py-3 rounded-2xl flex items-center space-x-8 border border-white/5 backdrop-blur-md">
                {navLinks.map((link) => (
                  <button 
                    key={link.name} 
                    onClick={link.action}
                    className="text-white/60 hover:text-[#FFFDE7] transition-all font-medium text-sm tracking-wide relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF8A65] transition-all group-hover:w-full" />
                  </button>
                ))}
              </div>
              <button onClick={() => setView('admissions')} className="ml-4 bg-white text-[#2D1B69] px-8 py-3 rounded-2xl font-bold text-sm shadow-xl hover:scale-105 transition-all">
                APPLY 2024
              </button>
            </div>

            <button className="lg:hidden w-12 h-12 glass rounded-xl flex items-center justify-center text-white border border-white/10" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      <div className="flex-grow flex items-center justify-center pt-10 pb-20">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} style={{ opacity: contentOpacity, scale: contentScale }}>
            <span className="inline-block px-5 py-2 glass rounded-full text-[#FFFDE7] text-[10px] font-bold tracking-[0.3em] mb-8 border border-white/10 uppercase bg-white/5">Future Ready Excellence</span>
            <h1 className="text-6xl md:text-[10rem] font-bold text-white mb-10 tracking-tighter leading-[0.85]">Beyond <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFDE7] via-[#FF8A65] to-[#81C784]">Gravity</span></h1>
            <p className="text-white/50 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light tracking-tight">Experience education redefined through fluid boundaries and 3D learning ecosystems.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={() => setView('courses')} className="bg-gradient-to-br from-white to-gray-200 text-[#2D1B69] px-10 py-5 rounded-3xl font-bold text-lg shadow-2xl min-w-[200px] hover:scale-105 transition-transform">Our Courses</button>
              <button onClick={() => setView('contact')} className="glass text-white px-10 py-5 rounded-3xl font-bold text-lg border border-white/10 hover:bg-white/5 transition-colors min-w-[200px]">Talk to Us</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
