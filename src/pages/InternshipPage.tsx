import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Sparkles } from 'lucide-react';
import Internship from '../components/Internship';

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.7, ease: "easeOut" as any } }),
};

const InternshipPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* HERO BANNER */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px] opacity-30" />
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-400/10 blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.35em] mb-8 shadow-xl">
            <Zap size={12} className="text-yellow-400" />
            Virtual Internship
          </motion.div>

          <motion.h1 initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-8xl font-black font-outfit text-slate-900 leading-[0.95] tracking-tighter mb-8">
            Kickstart Your <span className="text-gradient">Career</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="text-lg sm:text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
            Task-based virtual internships designed to build{' '}
            <span className="text-slate-900 font-black">real-world skills</span> and portfolio-ready projects.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://skyrovixvirtualinternship.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group px-10 py-5 rounded-2xl text-sm sm:text-base shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:shadow-primary/20"
            >
              Apply Now <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <Link to="/contact" className="btn-outline px-10 py-5 rounded-2xl text-sm sm:text-base">
              Talk to Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 md:py-28 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-[10px] font-black uppercase tracking-[0.35em] text-slate-400 mb-4">
              Why Join
            </motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-3xl sm:text-5xl md:text-7xl font-black font-outfit text-slate-900 tracking-tighter leading-[1] mb-5">
              Built for <span className="text-gradient">Growth</span>
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="text-slate-500 text-base md:text-xl max-w-2xl mx-auto font-medium">
              Every internship is structured to take you from learning to building — with real tasks, not just theory.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap size={22} />, title: 'Task-Based Learning', desc: 'Complete 5 hands-on tasks per domain — build real projects, not dummy exercises.', accent: 'from-blue-500 to-indigo-600' },
              { icon: <Sparkles size={22} />, title: 'Portfolio Ready', desc: 'Every task becomes a portfolio piece. Showcase your work to future employers.', accent: 'from-purple-500 to-pink-600' },
              { icon: <ArrowUpRight size={22} />, title: 'Self-Paced', desc: 'Learn at your own speed with no deadlines. Balance internship with your schedule.', accent: 'from-emerald-500 to-teal-600' },
              { icon: <Zap size={22} />, title: 'Certificate', desc: 'Earn a completion certificate to validate your skills and boost your resume.', accent: 'from-amber-500 to-orange-600' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-30px' }}
                variants={fadeUp}
                custom={i % 4}
                whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300 } }}
                className="bg-white rounded-2xl border border-slate-100 p-7 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.accent} text-white flex items-center justify-center mb-5 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-base font-black font-outfit text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <Internship />
    </motion.div>
  );
};

export default InternshipPage;
