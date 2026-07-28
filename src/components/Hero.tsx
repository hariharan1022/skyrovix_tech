import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Shield, Sparkles, Terminal } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiNextdotjs, SiExpress } from 'react-icons/si';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center pt-8 pb-8 px-4 sm:px-6 overflow-hidden bg-[#0a0e27]">
      {/* Gradient background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 via-transparent to-blue-600/5 z-0" />
      <motion.div 
        className="absolute top-1/4 -right-1/3 w-[800px] h-[800px] rounded-full bg-orange-600/10 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating tech logo icons */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 left-[8%] text-orange-500 pointer-events-none"
      >
        <FaHtml5 size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 right-[12%] text-cyan-400 pointer-events-none"
      >
        <FaCss3Alt size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, -15, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[5%] text-yellow-400 pointer-events-none"
      >
        <FaJs size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] right-[6%] text-cyan-500 pointer-events-none"
      >
        <FaReact size={30} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[55%] left-[10%] text-cyan-400 pointer-events-none"
      >
        <SiTailwindcss size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[60%] right-[8%] text-emerald-400 pointer-events-none"
      >
        <SiMongodb size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] left-[20%] text-slate-300 pointer-events-none"
      >
        <SiNextdotjs size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] right-[22%] text-slate-400 pointer-events-none"
      >
        <SiExpress size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -22, 0], x: [0, -10, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[70%] left-[6%] text-blue-400 pointer-events-none"
      >
        <FaPython size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[75%] right-[5%] text-orange-400 pointer-events-none"
      >
        <FaJava size={28} />
      </motion.div>

      <div className="max-w-7xl mx-auto w-full relative z-[10] flex flex-col items-center text-center">
        
        {/* Elite Badge */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900/50 border border-orange-600/40 text-[9px] font-black text-orange-400 shadow-xl shadow-orange-600/20 uppercase tracking-[0.4em]">
            <Sparkles size={14} className="text-orange-500 animate-pulse" />
            <span>Premium Web Development</span>
          </div>
        </motion.div>
        
        {/* Iconic Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black font-outfit leading-[0.9] mb-6 md:mb-8 text-slate-100 tracking-tighter"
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
          className="max-w-3xl text-sm sm:text-lg md:text-2xl text-slate-400 mb-8 md:mb-10 leading-relaxed font-medium px-2"
        >
          We craft elite digital products that <span className="text-cyan-400 font-black italic">convert vision into reality</span> through cinematic design and world-class engineering.
        </motion.p>
        
        {/* High-Performance CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-8 md:mb-10"
        >
          <Link to="/get-started" className="btn-primary group text-sm sm:text-lg px-6 sm:px-10 py-3 sm:py-5 rounded-[1.5rem] sm:rounded-[2rem]">
            Get Started <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <a href="/portfolio" className="btn-outline group text-sm sm:text-lg px-6 sm:px-10 py-3 sm:py-5 rounded-[1.5rem] sm:rounded-[2rem]">
            Check Showcase
          </a>
        </motion.div>

        {/* Startup Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="w-full max-w-5xl pt-4"
        >
          <p className="text-center text-[8px] font-black uppercase tracking-[0.35em] text-slate-500 mb-6">
            Growing · Innovating · Delivering
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,rgba(255,107,53,0.1),rgba(255,107,53,0.05))", boxShadow: "0 8px 24px rgba(255,107,53,0.1)" }}>
                <Zap size={18} className="text-orange-500" />
              </div>
              <h4 className="text-2xl md:text-3xl font-black font-outfit text-slate-100 leading-none">3+</h4>
              <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest text-center">Projects Live</p>
              <p className="text-[8px] font-semibold text-slate-500 text-center leading-tight">Real clients, real results</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,rgba(34,197,94,0.1),rgba(34,197,94,0.05))", boxShadow: "0 8px 24px rgba(34,197,94,0.1)" }}>
                <Shield size={18} className="text-emerald-400" />
              </div>
              <h4 className="text-2xl md:text-3xl font-black font-outfit text-slate-100 leading-none">100%</h4>
              <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest text-center">Client Happy</p>
              <p className="text-[8px] font-semibold text-slate-500 text-center leading-tight">Every delivery, on time</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,rgba(0,212,255,0.1),rgba(0,212,255,0.05))", boxShadow: "0 8px 24px rgba(0,212,255,0.1)" }}>
                <Terminal size={18} className="text-cyan-400" />
              </div>
              <h4 className="text-2xl md:text-3xl font-black font-outfit text-slate-100 leading-none">5+</h4>
              <p className="text-[9px] font-black text-cyan-400 uppercase tracking-widest text-center">Tech Stacks</p>
              <p className="text-[8px] font-semibold text-slate-500 text-center leading-tight">React · Node · Next & more</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.1),rgba(139,92,246,0.05))", boxShadow: "0 8px 24px rgba(139,92,246,0.1)" }}>
                <Sparkles size={18} className="text-purple-400" />
              </div>
              <h4 className="text-2xl md:text-3xl font-black font-outfit text-slate-100 leading-none">∞</h4>
              <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest text-center">Ambition</p>
              <p className="text-[8px] font-semibold text-slate-500 text-center leading-tight">Growing every single day</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
