
import React from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS } from '../constants';

const CountUp: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold">
      {count}{suffix}
    </span>
  );
};

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative bg-[#0c0a1d] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#81C784]/5 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Legacy of <span className="text-[#81C784]">Excellence</span>
          </motion.h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Decades of commitment to academic rigor and holistic development have resulted in these remarkable milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group"
            >
              <div className="text-[#FFFDE7] mb-4">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#FF8A65] transition-colors uppercase tracking-widest text-xs">
                {stat.label}
              </h3>
              <p className="text-white/30 text-sm leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Floating Badges Visualization */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
           {[...Array(6)].map((_, i) => (
             <motion.div
               key={i}
               animate={{ 
                 y: [0, -10, 0],
                 rotate: [0, i % 2 === 0 ? 3 : -3, 0]
               }}
               transition={{ 
                 duration: 4 + i, 
                 repeat: Infinity, 
                 ease: "easeInOut",
                 delay: i * 0.2
               }}
               className="flex flex-col items-center"
             >
               <div className="w-20 h-20 glass rounded-full flex items-center justify-center border border-white/10 mb-4 bg-white/5 p-4 shadow-lg">
                  <img src={`https://picsum.photos/seed/badge${i}/80/80`} alt="Badge" className="w-full h-full object-contain rounded-full opacity-60" />
               </div>
               <span className="text-[10px] text-white/30 font-bold uppercase tracking-tighter">Accredited 2024</span>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
