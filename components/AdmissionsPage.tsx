
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileText, Info, ArrowRight } from 'lucide-react';
import { ADMISSION_STEPS } from '../constants';

const AdmissionsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="min-h-screen pt-32 pb-20 px-6 bg-[#0c0a1d]"
    >
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-16 text-center">Your <span className="text-[#81C784]">Quantum</span> Leap</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <Info className="mr-3 text-[#FF8A65]" /> The Enrollment Journey
              </h2>
              {ADMISSION_STEPS.map((step, idx) => (
                <div key={step.id} className="glass p-8 rounded-3xl border border-white/5 flex gap-8 items-start group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF8A65] font-bold shrink-0 group-hover:bg-[#FF8A65] group-hover:text-white transition-colors">
                    0{step.id}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-white/40 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="glass p-8 rounded-[2.5rem] border border-[#81C784]/20 bg-[#81C784]/5">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <FileText className="mr-3 text-[#81C784]" /> Requirements
                </h3>
                <ul className="space-y-4">
                  {['10th Grade Marksheet', 'Transfer Certificate', 'Identity Proof (Aadhar)', '4 Passport Photos', 'Community Certificate'].map(item => (
                    <li key={item} className="flex items-center text-white/60 text-sm">
                      <CheckCircle2 size={16} className="mr-3 text-[#81C784]" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass p-8 rounded-[2.5rem] border border-white/10 text-center">
                <h3 className="text-white font-bold mb-4">Need Assistance?</h3>
                <p className="text-white/40 text-sm mb-6">Our help desk is available 24/7 for enrollment queries.</p>
                <button className="w-full bg-white text-[#2D1B69] py-4 rounded-2xl font-bold text-sm flex items-center justify-center hover:scale-105 transition-all">
                  Chat with Us <ArrowRight className="ml-2" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdmissionsPage;
