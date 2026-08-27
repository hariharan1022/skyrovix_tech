import About from '../components/About';
import { motion } from 'framer-motion';
import { Cpu, Target, ShieldCheck, Zap, Sparkles } from 'lucide-react';

const AboutPage = () => {
  const corePhilosophy = [
    {
      title: 'Absolute Performance',
      icon: <Zap className="text-amber-600" size={22} />,
      desc: 'Optimized rendering pipelines, sub-second load speeds, and lightweight architecture.'
    },
    {
      title: 'Cinematic Aesthetics',
      icon: <Cpu className="text-purple-600" size={22} />,
      desc: 'Glassmorphic compositions, harmonious typography, micro-animations, and responsive layouts.'
    },
    {
      title: 'Data-Driven Growth',
      icon: <Target className="text-rose-600" size={22} />,
      desc: 'Conversion optimization loops and analytics embedded directly into every digital product.'
    },
    {
      title: 'Enterprise Security',
      icon: <ShieldCheck className="text-emerald-600" size={22} />,
      desc: 'Production-ready security layers, validated API schemas, and iron-clad deployment protections.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-20 pb-20 relative overflow-hidden"
    >
      {/* ══ HERO HEADER (Clean Crisp Light Theme) ══ */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background Grid & Soft Ambient Blurs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-[0.2em] shadow-xs">
              <Sparkles size={14} className="text-blue-600" />
              <span>Who We Are &amp; What We Do</span>
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black font-outfit text-slate-900 leading-[1.05] tracking-tight mb-6"
          >
            Architecting the <span className="text-gradient">Digital Frontier</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Skyrovix combines full-stack code engineering, modern design aesthetics, and scalable web software systems designed for velocity and growth.
          </motion.p>
        </div>
      </section>

      {/* ══ MAIN FOUNDER SHOWCASE ══ */}
      <About />

      {/* ══ CORE PHILOSOPHY SECTION ══ */}
      <section className="py-20 bg-slate-50/80 rounded-[3rem] border border-slate-200/80 mx-4 sm:mx-6 lg:mx-8 my-12 overflow-hidden relative shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black uppercase tracking-widest text-blue-700 inline-block mb-3">
              Our Blueprint
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 tracking-tight">
              Philosophies We <span className="text-gradient">Live By</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {corePhilosophy.map((philosophy, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-200/80 p-8 rounded-3xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 text-slate-900">
                  {philosophy.icon}
                </div>
                <h3 className="text-xl font-black font-outfit text-slate-900 mb-3">{philosophy.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">{philosophy.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default AboutPage;
