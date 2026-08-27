import { motion } from 'framer-motion';
import {
  Code2, Monitor, Server, Database, Brain,
  Palette, Terminal, Coffee, Shield, Target, ArrowUpRight,
} from 'lucide-react';

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.6, ease: "easeOut" as any } }),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const domains = [
  { icon: <Code2 size={20} />, title: 'Full Stack Development', desc: 'End-to-end web apps with React, Node.js, and databases.', accent: 'from-blue-500 to-indigo-600', shadow: 'rgba(99,102,241,0.15)' },
  { icon: <Monitor size={20} />, title: 'Frontend Development', desc: 'Beautiful, responsive UIs with modern React and Tailwind.', accent: 'from-purple-500 to-pink-600', shadow: 'rgba(168,85,247,0.15)' },
  { icon: <Server size={20} />, title: 'Backend Development', desc: 'APIs, databases, and server architecture.', accent: 'from-pink-500 to-rose-600', shadow: 'rgba(236,72,153,0.15)' },
  { icon: <Database size={20} />, title: 'Data Science', desc: 'Turn raw data into actionable insights.', accent: 'from-cyan-500 to-blue-600', shadow: 'rgba(6,182,212,0.15)' },
  { icon: <Brain size={20} />, title: 'AI & Machine Learning', desc: 'Build intelligent systems with ML and LLMs.', accent: 'from-emerald-500 to-teal-600', shadow: 'rgba(16,185,129,0.15)' },
  { icon: <Palette size={20} />, title: 'UI / UX Design', desc: 'Human-centered design that delights users.', accent: 'from-amber-500 to-orange-600', shadow: 'rgba(245,158,11,0.15)' },
  { icon: <Terminal size={20} />, title: 'Python Development', desc: 'Versatile Python for web, automation, and data.', accent: 'from-violet-500 to-purple-600', shadow: 'rgba(139,92,246,0.15)' },
  { icon: <Coffee size={20} />, title: 'Java Development', desc: 'Enterprise-grade backends with Spring Boot.', accent: 'from-red-500 to-orange-600', shadow: 'rgba(239,68,68,0.15)' },
  { icon: <Shield size={20} />, title: 'Cyber Security', desc: 'Defend systems, hunt vulnerabilities.', accent: 'from-rose-500 to-red-600', shadow: 'rgba(244,63,94,0.15)' },
  { icon: <Target size={20} />, title: 'Digital Marketing', desc: 'SEO, ads, and growth strategy.', accent: 'from-green-500 to-emerald-600', shadow: 'rgba(34,197,94,0.15)' },
];

const Internship = () => {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:36px_36px] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14 md:mb-16">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-[10px] font-black uppercase tracking-[0.35em] text-slate-400 mb-4">
            Virtual Internship
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
            className="text-3xl sm:text-5xl md:text-7xl font-black font-outfit text-slate-900 tracking-tighter leading-[1] mb-4">
            Task-Based <span className="text-gradient">Internships</span>
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
            className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto font-medium">
            Each domain offers a <span className="text-slate-900 font-black">5-task curriculum</span> designed to build real, portfolio-ready skills.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
        >
          {domains.map((domain, i) => (
            <motion.div
              key={domain.title}
              variants={fadeUp}
              custom={i % 4}
              whileHover={{ y: -6, scale: 1.03, transition: { type: 'spring', stiffness: 300 } }}
              className="relative bg-white rounded-2xl border border-slate-100 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-primary/20 transition-all duration-500 group overflow-hidden"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${domain.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${domain.accent} text-white flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                {domain.icon}
              </div>
              <h3 className="text-sm font-black font-outfit text-slate-900 mb-1.5">{domain.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">{domain.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4}
          className="text-center mt-12">
          <motion.a
            href="https://skyrovixvirtualinternship.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2.5 bg-slate-900 text-white px-8 py-4 rounded-xl font-black text-sm hover:bg-primary transition-all duration-500 shadow-2xl shadow-slate-900/20"
          >
            Apply Now <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Internship;
