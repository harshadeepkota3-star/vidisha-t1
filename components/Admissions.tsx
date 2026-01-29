
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ADMISSION_STEPS } from '../constants';

const Admissions: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.3, 0.6], [0.8, 1]);

  return (
    <section id="admissions" className="py-24 bg-[#0a0817] relative">
      <div className="container mx-auto px-6">
        <motion.div 
          style={{ scale }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Joining the <span className="text-[#FFFDE7]">Community</span>
            </h2>
            <p className="text-white/50 text-lg">
              Our admission process is designed to find potential, passion, and purpose.
            </p>
          </div>

          <div className="relative">
            {/* Central Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#2D1B69] via-[#FF8A65] to-[#81C784] hidden md:block" />

            <div className="space-y-24">
              {ADMISSION_STEPS.map((step, idx) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex items-center w-full ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="w-full md:w-1/2 flex justify-center md:justify-start px-8">
                    <div className={`glass p-8 rounded-3xl border border-white/10 relative max-w-sm ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                       <span className="absolute top-4 right-6 text-4xl font-bold text-white/5 pointer-events-none">0{step.id}</span>
                       <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                       <p className="text-white/40 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  
                  {/* Circle indicator for mobile/desktop */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border-2 border-white/20 items-center justify-center z-10 bg-[#0a0817]">
                     <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-[#FF8A65]' : idx === 1 ? 'bg-[#2D1B69]' : idx === 2 ? 'bg-[#FFFDE7]' : 'bg-[#81C784]'}`} />
                  </div>

                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="mt-24 text-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-gradient-to-r from-[#2D1B69] to-[#FF8A65] rounded-full text-white font-bold text-xl shadow-2xl shadow-purple-500/20"
            >
              Start Registration Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Admissions;
