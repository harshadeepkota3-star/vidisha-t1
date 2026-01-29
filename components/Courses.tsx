
import React from 'react';
import { motion } from 'framer-motion';
import { COURSES } from '../constants';

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24 bg-[#0c0a1d] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Curated <span className="text-[#FF8A65]">Pathways</span>
            </motion.h2>
            <p className="text-white/60 text-lg">
              Our multidisciplinary approach ensures students are prepared for both local excellence and global challenges.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex space-x-2"
          >
            <div className="w-12 h-1 bg-[#FF8A65] rounded-full" />
            <div className="w-4 h-1 bg-white/10 rounded-full" />
            <div className="w-4 h-1 bg-white/10 rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COURSES.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-8 rounded-[2rem] border border-white/10 hover:border-[#FF8A65]/40 transition-all group flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-[#2D1B69] rounded-2xl flex items-center justify-center text-[#FFFDE7] mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-[#2D1B69]/30">
                {course.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FFFDE7] transition-colors">
                {course.title}
              </h3>
              <p className="text-white/50 mb-8 flex-grow leading-relaxed">
                {course.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {course.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full text-white/40">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="text-[#FF8A65] font-semibold flex items-center group-hover:translate-x-2 transition-transform">
                Course Details
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Side Parallax Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 w-96 h-96 bg-[#FF8A65]/5 blur-[120px] pointer-events-none" />
    </section>
  );
};

export default Courses;
