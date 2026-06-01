import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Shield, Sparkles, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-white z-0" />

      <div className="max-w-7xl mx-auto w-full relative z-[10] flex flex-col items-center text-center">
        
        {/* Elite Badge */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-black text-slate-800 shadow-xl shadow-slate-200/40 uppercase tracking-[0.4em]">
            <Sparkles size={14} className="text-primary animate-pulse" />
            <span>The Premium Web Lab</span>
          </div>
        </motion.div>
        
        {/* Iconic Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-[9.5rem] font-black font-outfit leading-[0.9] mb-8 md:mb-12 text-slate-900 tracking-tighter"
        >
          SKYROVIX <br />
          <span className="relative inline-block text-[0.6em] md:text-[0.65em] lg:text-[0.7em] text-gradient">
             BUILD THE FUTURE
          </span>
        </motion.h1>
        
        {/* Value Prop */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-3xl text-base sm:text-xl md:text-3xl text-slate-500 mb-10 md:mb-16 leading-relaxed font-medium px-2"
        >
          We architect elite digital products that <span className="text-slate-900 font-black italic">convert vision into reality</span> through cinematic design and world-class engineering.
        </motion.p>
        
        {/* High-Performance CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mb-16 md:mb-32"
        >
          <Link to="/get-started" className="btn-primary group text-sm sm:text-xl px-8 sm:px-14 py-4 sm:py-7 rounded-[1.5rem] sm:rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.1)] hover:shadow-primary/30">
            Get Started <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <a href="/portfolio" className="btn-outline group text-sm sm:text-xl px-8 sm:px-14 py-4 sm:py-7 rounded-[1.5rem] sm:rounded-[2rem]">
            Check Showcase
          </a>
        </motion.div>

        {/* Startup Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="w-full max-w-5xl border-t border-slate-100 pt-10 md:pt-16"
        >
          <p className="text-center text-[9px] font-black uppercase tracking-[0.35em] text-slate-300 mb-8 md:mb-10">
            Early Stage · Big Vision
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-6">
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1" style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)", boxShadow: "0 8px 24px rgba(59,130,246,0.12)" }}>
                <Zap size={22} className="text-blue-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">3+</h4>
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest text-center">Projects Live</p>
              <p className="text-[9px] font-semibold text-slate-400 text-center leading-tight">Real clients, real results</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1" style={{ background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", boxShadow: "0 8px 24px rgba(34,197,94,0.12)" }}>
                <Shield size={22} className="text-emerald-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">100%</h4>
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest text-center">Client Happy</p>
              <p className="text-[9px] font-semibold text-slate-400 text-center leading-tight">Every delivery, on time</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1" style={{ background: "linear-gradient(135deg,#faf5ff,#ede9fe)", boxShadow: "0 8px 24px rgba(139,92,246,0.12)" }}>
                <Terminal size={22} className="text-purple-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">5+</h4>
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest text-center">Tech Stacks</p>
              <p className="text-[9px] font-semibold text-slate-400 text-center leading-tight">React · Node · Next & more</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1" style={{ background: "linear-gradient(135deg,#fff7ed,#ffedd5)", boxShadow: "0 8px 24px rgba(251,146,60,0.12)" }}>
                <Sparkles size={22} className="text-orange-500" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">∞</h4>
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest text-center">Ambition</p>
              <p className="text-[9px] font-semibold text-slate-400 text-center leading-tight">Growing every single day</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
