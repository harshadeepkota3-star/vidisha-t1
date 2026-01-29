
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COURSES } from '../constants';
import { ChevronLeft, Filter } from 'lucide-react';

const CoursesPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Sciences', 'Mathematics', 'Humanities', 'Design'];

  const filteredCourses = filter === 'All' 
    ? COURSES 
    : COURSES.filter(c => c.title.toLowerCase().includes(filter.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-20 px-6 bg-[#0c0a1d]"
    >
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
          <div>
            <button onClick={onBack} className="flex items-center text-[#FF8A65] text-sm font-bold uppercase tracking-widest mb-6 hover:-translate-x-2 transition-transform">
              <ChevronLeft className="mr-2" size={16} /> Back to Hub
            </button>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">Academic <span className="text-[#FFFDE7]">Architecture</span></h1>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-[#FF8A65] text-white' : 'glass text-white/40 border-white/5 hover:border-white/20'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCourses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-10 rounded-[3rem] border border-white/10 group hover:border-[#FF8A65]/30 transition-all flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-20 h-20 bg-[#2D1B69] rounded-2xl flex items-center justify-center text-[#FFFDE7] shrink-0 group-hover:rotate-12 transition-transform shadow-2xl">
                {course.icon}
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.tags.map(t => <span key={t} className="text-[10px] text-[#FF8A65] font-bold uppercase tracking-widest">{t}</span>)}
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{course.title}</h3>
                <p className="text-white/40 leading-relaxed mb-6">{course.description}</p>
                <div className="flex items-center space-x-6">
                   <div className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Duration: 2 Years</div>
                   <div className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Level: Pre-University</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CoursesPage;
