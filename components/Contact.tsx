
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#0a0817] relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Let's Start a <br />
              <span className="text-[#FF8A65]">Conversation</span>
            </h2>
            <p className="text-white/50 text-lg mb-12">
              Have questions about our curriculum or campus life? Our advisors are ready to help you navigate your future.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail className="w-6 h-6" />, label: "Email Us", value: "admissions@vidisha.edu.in", color: "text-[#81C784]" },
                { icon: <Phone className="w-6 h-6" />, label: "Call Us", value: "+91 98765 43210", color: "text-[#FFFDE7]" },
                { icon: <MapPin className="w-6 h-6" />, label: "Visit Campus", value: "Plot 42, Academic District, Vidisha Road", color: "text-[#FF8A65]" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-6 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className={`w-14 h-14 glass rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</div>
                    <div className="text-white font-medium text-lg">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-3xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name" 
                    className="w-full glass px-6 py-4 rounded-2xl border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="name@email.com" 
                    className="w-full glass px-6 py-4 rounded-2xl border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="How can we help you?" 
                  className="w-full glass px-6 py-4 rounded-2xl border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF8A65]/50 transition-all resize-none"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-[#FF8A65] to-[#FF7043] py-5 rounded-2xl text-white font-bold text-lg flex items-center justify-center group shadow-xl hover:shadow-[#FF8A65]/20 transition-all">
                Send Inquiry
                <Send className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>

        {/* Floating Map Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 h-[400px] rounded-[3rem] overflow-hidden border border-white/10 relative group"
        >
          <img 
            src="https://picsum.photos/seed/map/1200/400" 
            alt="Campus Map" 
            className="w-full h-full object-cover filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
          />
          <div className="absolute inset-0 bg-[#2D1B69]/30 pointer-events-none group-hover:bg-transparent transition-all" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass px-8 py-4 rounded-2xl border border-white/20 backdrop-blur-2xl">
              <span className="text-white font-bold tracking-widest text-sm">CLICK TO EXPAND MAP</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
