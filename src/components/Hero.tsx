import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Sparkles, 
  Star, 
  Cpu, 
  ShieldCheck, 
  Zap
} from 'lucide-react';
import { FaReact } from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs, SiMongodb, SiTypescript } from 'react-icons/si';
import heroBg from '../assets/img/hero background.png';

const DYNAMIC_PHRASES = [
  'Scalable Web Apps',
  'Next-Gen AI Labs',
  'Cloud Architecture',
  'Cinematic Digital Products'
];

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % DYNAMIC_PHRASES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      
      {/* ══ HERO BACKGROUND IMAGE LAYER ══ */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover object-top opacity-85"
        />
        {/* Soft gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/65 to-white" />
      </div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Floating Ambient Tech Badges */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-28 left-[6%] items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 text-blue-600 shadow-md shadow-slate-200/40 backdrop-blur-xl z-20"
      >
        <FaReact className="text-lg text-blue-500 animate-spin-slow" />
        <span className="text-xs font-black tracking-wide text-slate-800">React 19</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-[48%] left-[4%] items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 text-slate-900 shadow-md shadow-slate-200/40 backdrop-blur-xl z-20"
      >
        <SiNextdotjs className="text-lg text-slate-900" />
        <span className="text-xs font-black tracking-wide text-slate-800">Next.js 15</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute bottom-24 left-[7%] items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 text-cyan-600 shadow-md shadow-slate-200/40 backdrop-blur-xl z-20"
      >
        <SiTailwindcss className="text-lg text-cyan-500" />
        <span className="text-xs font-black tracking-wide text-slate-800">Tailwind v4</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-28 right-[6%] items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 text-emerald-600 shadow-md shadow-slate-200/40 backdrop-blur-xl z-20"
      >
        <SiMongodb className="text-lg text-emerald-500" />
        <span className="text-xs font-black tracking-wide text-slate-800">MongoDB</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-[50%] right-[5%] items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 text-blue-600 shadow-md shadow-slate-200/40 backdrop-blur-xl z-20"
      >
        <SiTypescript className="text-lg text-blue-600" />
        <span className="text-xs font-black tracking-wide text-slate-800">TypeScript</span>
      </motion.div>

      <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-[10px] sm:text-xs font-black text-blue-700 shadow-xs uppercase tracking-[0.15em] sm:tracking-[0.2em]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            <span className="truncate">The Premium Web Architecture Lab</span>
          </div>
        </motion.div>

        {/* Iconic Centered Heading (Responsive for All Screens) */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-outfit leading-[1.08] sm:leading-[1.04] tracking-tight text-slate-900 mb-4 sm:mb-6 max-w-4xl"
        >
          Architecting <span className="text-blue-600">Future-</span> <br />
          <span className="text-purple-600">Proof</span> <br />
          <div className="h-[1.18em] relative overflow-hidden inline-block w-full">
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute left-0 right-0 top-0 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 bg-clip-text text-transparent font-black drop-shadow-xs"
              >
                {DYNAMIC_PHRASES[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.h1>

        {/* Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-sm sm:text-lg text-slate-600 mb-6 sm:mb-8 max-w-2xl font-medium leading-relaxed px-2 sm:px-4"
        >
          We transform ambitious visions into high-performing web applications, sleek software platforms, and scalable digital systems engineered for growth.
        </motion.p>

        {/* Action Buttons (Full Width on Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 w-full sm:w-auto px-2"
        >
          <Link to="/get-started" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center justify-center gap-2 group">
            <span>Start Your Build</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          
          <Link to="/portfolio" className="w-full sm:w-auto bg-white border border-slate-200 text-slate-800 font-black text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-sm hover:border-slate-300 hover:scale-105 transition-all flex items-center justify-center gap-2 group">
            <Sparkles size={16} className="text-amber-500 group-hover:rotate-12 transition-transform" />
            <span>View Portfolio</span>
          </Link>
        </motion.div>

        {/* Client Trust & Rating Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-4 border-t border-slate-100 w-full max-w-md mb-4 sm:mb-12"
        >
          <div className="flex -space-x-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 border-2 border-white flex items-center justify-center text-[10px] sm:text-[11px] font-bold text-white shadow-sm">SK</div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 border-2 border-white flex items-center justify-center text-[10px] sm:text-[11px] font-bold text-white shadow-sm">VX</div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 border-2 border-white flex items-center justify-center text-[10px] sm:text-[11px] font-bold text-white shadow-sm">AI</div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-[8px] sm:text-[9px] font-bold text-white shadow-sm">+25</div>
          </div>

          <div className="text-left">
            <div className="flex items-center gap-1 text-amber-500 mb-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill="currentColor" />
              ))}
              <span className="text-[11px] sm:text-xs font-black text-slate-900 ml-1">5.0 / 5.0 Rating</span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-medium text-slate-500">Trusted by founders & innovation labs</p>
          </div>
        </motion.div>

        {/* BOTTOM METRICS RIBBON (Hidden on Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="hidden sm:grid w-full grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-6 border border-slate-200/90 rounded-2xl sm:rounded-3xl hover:border-blue-400 group shadow-sm hover:shadow-xl text-center flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
              <Zap size={18} className="sm:w-5 sm:h-5" />
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-0.5 sm:mb-1">100%</h3>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Clean Code</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-6 border border-slate-200/90 rounded-2xl sm:rounded-3xl hover:border-emerald-400 group shadow-sm hover:shadow-xl text-center flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
              <ShieldCheck size={18} className="sm:w-5 sm:h-5" />
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-0.5 sm:mb-1">3x</h3>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Faster Build</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-6 border border-slate-200/90 rounded-2xl sm:rounded-3xl hover:border-purple-400 group shadow-sm hover:shadow-xl text-center flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
              <Cpu size={18} className="sm:w-5 sm:h-5" />
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-0.5 sm:mb-1">10+</h3>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Tech Stacks</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-6 border border-slate-200/90 rounded-2xl sm:rounded-3xl hover:border-amber-400 group shadow-sm hover:shadow-xl text-center flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
              <Star size={18} className="sm:w-5 sm:h-5" />
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-0.5 sm:mb-1">99.9%</h3>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Happy Clients</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
