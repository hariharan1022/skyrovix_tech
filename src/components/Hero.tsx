import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Shield, Sparkles, Terminal } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiNextdotjs, SiExpress } from 'react-icons/si';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 overflow-hidden bg-white">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/30 z-0" />
      <motion.div 
        className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-blue-200/30 blur-3xl"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute -bottom-1/3 -left-1/4 w-[600px] h-[600px] rounded-full bg-purple-200/20 blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating tech logo icons */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 left-[8%] text-[#E34F26] pointer-events-none"
      >
        <FaHtml5 size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 right-[12%] text-[#1572B6] pointer-events-none"
      >
        <FaCss3Alt size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, -15, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[5%] text-[#F7DF1E] pointer-events-none"
      >
        <FaJs size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] right-[6%] text-[#61DAFB] pointer-events-none"
      >
        <FaReact size={30} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[55%] left-[10%] text-[#06B6D4] pointer-events-none"
      >
        <SiTailwindcss size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[60%] right-[8%] text-[#47A248] pointer-events-none"
      >
        <SiMongodb size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] left-[20%] text-black pointer-events-none"
      >
        <SiNextdotjs size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] right-[22%] text-black pointer-events-none"
      >
        <SiExpress size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -22, 0], x: [0, -10, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[70%] left-[6%] text-[#3776AB] pointer-events-none"
      >
        <FaPython size={28} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[75%] right-[5%] text-[#ED8B00] pointer-events-none"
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
          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-50 border border-blue-200 text-[9px] font-black text-blue-600 shadow-lg shadow-blue-100 uppercase tracking-[0.4em]">
            <Sparkles size={14} className="text-blue-600 animate-pulse" />
            <span>Premium Web Development</span>
          </div>
        </motion.div>
        
        {/* Iconic Heading - Enhanced */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-outfit leading-[0.95] mb-6 md:mb-8 text-slate-900 tracking-tighter"
        >
          Build Elite <br />
          <span className="relative inline-block text-gradient">
             Digital Products
          </span>
        </motion.h1>
        
        {/* Value Prop - Enhanced */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-3xl text-sm sm:text-lg md:text-xl text-slate-600 mb-10 md:mb-12 leading-relaxed font-medium px-2"
        >
          We architect high-performance digital experiences through <span className="text-blue-700 font-black">cinematic design</span> and <span className="text-purple-700 font-black">world-class engineering</span>. From concept to launch, we transform visionary ideas into market-leading products.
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
          <p className="text-center text-[8px] font-black uppercase tracking-[0.35em] text-slate-400 mb-8">
            Trusted by Startups · Scale-ups · Enterprises
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50 shadow-md">
                <Zap size={20} className="text-blue-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">20+</h4>
              <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest text-center">Projects Done</p>
              <p className="text-[8px] font-medium text-slate-600 text-center leading-tight">Real impact, measurable results</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-purple-50/50 border border-purple-100/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-50 shadow-md">
                <Shield size={20} className="text-purple-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">100%</h4>
              <p className="text-[9px] font-black text-purple-600 uppercase tracking-widest text-center">Satisfaction</p>
              <p className="text-[8px] font-medium text-slate-600 text-center leading-tight">On-time delivery, every time</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-50 shadow-md">
                <Terminal size={20} className="text-indigo-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">10+</h4>
              <p className="text-[9px] font-black text-indigo-600 uppercase tracking-widest text-center">Tech Stacks</p>
              <p className="text-[8px] font-medium text-slate-600 text-center leading-tight">Modern & scalable solutions</p>
            </motion.div>
            <motion.div whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-pink-50/50 border border-pink-100/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-pink-100 to-pink-50 shadow-md">
                <Sparkles size={20} className="text-pink-600" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black font-outfit text-slate-900 leading-none">5y+</h4>
              <p className="text-[9px] font-black text-pink-600 uppercase tracking-widest text-center">Experience</p>
              <p className="text-[8px] font-medium text-slate-600 text-center leading-tight">Proven track record</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
