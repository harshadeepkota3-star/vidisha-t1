
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const ContactPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="min-h-screen pt-32 pb-20 px-6 bg-[#0c0a1d]"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-9xl font-bold text-white tracking-tighter mb-6">Get in <span className="text-[#FF8A65]">Touch</span></h1>
          <p className="text-white/30 text-xl font-light">Available for consultations, campus tours, and academic guidance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: <Mail />, label: "Email", value: "hello@vidisha.edu" },
                { icon: <Phone />, label: "Phone", value: "+91 800 123 4567" },
                { icon: <MapPin />, label: "Office", value: "Knowledge Park, V4" },
              ].map(item => (
                <div key={item.label} className="glass p-8 rounded-3xl border border-white/5">
                   <div className="text-[#FF8A65] mb-4">{item.icon}</div>
                   <div className="text-white/30 text-[10px] uppercase font-bold tracking-widest mb-1">{item.label}</div>
                   <div className="text-white font-medium">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="flex space-x-4">
               {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-white/40 hover:text-[#FF8A65] hover:border-[#FF8A65]/30 transition-all border border-white/10">
                   <Icon size={20} />
                 </a>
               ))}
            </div>
          </div>

          <div className="glass p-10 rounded-[3rem] border border-white/10 shadow-3xl">
            <form className="space-y-6">
              <input type="text" placeholder="Your Name" className="w-full bg-white/5 px-8 py-5 rounded-2xl border border-white/5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all" />
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 px-8 py-5 rounded-2xl border border-white/5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-white/5 px-8 py-5 rounded-2xl border border-white/5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all resize-none"></textarea>
              <button className="w-full bg-[#FF8A65] py-5 rounded-2xl text-white font-bold text-lg flex items-center justify-center group shadow-xl">
                Deploy Inquiry <Send className="ml-3 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
