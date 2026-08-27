import { motion } from 'framer-motion';
import { GraduationCap, Mail, Award, Code2, Globe, Sparkles, CheckCircle2 } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import founderImg from '../assets/img/team/founder.jpeg';

const skills = [
  'React 19 & Next.js 15',
  'TypeScript',
  'Node.js & Express',
  'UI/UX Architecture',
  'MongoDB & PostgreSQL',
  'Tailwind CSS v4'
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white relative">
      {/* Background Ambient Glows & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-[0.2em] shadow-xs">
            <Sparkles size={14} className="text-blue-600" />
            <span>The Leadership & Vision</span>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          {/* ── PHOTO SIDE (Left) ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-5/12 relative"
          >
            <div className="relative group mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow & Accent Frame */}
              <div className="absolute -inset-4 rounded-[3.5rem] bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-700 pointer-events-none" />

              {/* Founder Image Card */}
              <div className="relative overflow-hidden rounded-[3rem] bg-white border-4 border-white shadow-2xl shadow-slate-200 aspect-[4/5]">
                <img
                  src={founderImg}
                  alt="Hariharan S - Founder & Lead Developer"
                  className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400 block mb-1">
                    Founder &amp; Chief Architect
                  </span>
                  <h3 className="text-2xl font-black font-outfit">Hariharan S</h3>
                  <p className="text-xs text-slate-300 font-medium">B.Tech IT • Mount Zion College</p>
                </div>
              </div>

              {/* Floating Live Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 -right-2 sm:-right-4 bg-white/95 backdrop-blur-2xl rounded-2xl p-4 shadow-xl border border-slate-200/90 max-w-[200px] z-20"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Active Engineer</span>
                </div>
                <p className="font-black text-slate-900 text-xs leading-snug">Architecting High-Speed Web Solutions</p>
              </motion.div>

            </div>
          </motion.div>

          {/* ── CONTENT SIDE (Right) ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12"
          >
            {/* Role Header Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 font-black text-xs uppercase tracking-wider mb-4 shadow-xs">
              <Award size={16} />
              <span>Full-Stack Engineer &amp; Tech Entrepreneur</span>
            </div>

            {/* Main Headline Name */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-outfit text-slate-900 mb-6 tracking-tight leading-[1.05]">
              Driven by <span className="text-gradient">Precision Code</span> &amp; Modern Design.
            </h2>

            {/* Italic Philosophy Banner */}
            <div className="p-4 rounded-2xl bg-slate-50 border-l-4 border-blue-600 mb-6">
              <p className="text-slate-700 text-sm sm:text-base font-bold italic leading-relaxed">
                "Bridging high-speed engineering with cinematic design aesthetics — from 3rd Year B.Tech IT at Mount Zion College."
              </p>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 font-medium">
              I founded <span className="text-slate-900 font-black">Skyrovix</span> to eliminate clunky web experiences and empower businesses with world-class digital platforms. Alongside web software development, I engineer and manage scalable e-commerce systems across Etsy, eBay, Print on Demand, and custom platforms.
            </p>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {skills.map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/90 text-xs font-black text-slate-800 shadow-xs hover:border-blue-300 transition-colors"
                >
                  <CheckCircle2 size={13} className="text-blue-600" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center gap-4 hover:border-blue-300 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-xs uppercase tracking-wider">Education</h4>
                  <p className="text-xs font-bold text-slate-500 mt-0.5">3rd Year, B.Tech IT • Mount Zion</p>
                </div>
              </div>

              <div className="p-4.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center gap-4 hover:border-purple-300 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <Code2 size={22} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-xs uppercase tracking-wider">Focus Area</h4>
                  <p className="text-xs font-bold text-slate-500 mt-0.5">React 19, TypeScript &amp; Node.js</p>
                </div>
              </div>
            </div>

            {/* Social Links Ribbon */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Mail size={16} />, link: 'mailto:skyrovix@gmail.com', label: 'Email' },
                { icon: <FaLinkedin size={16} />, link: '#', label: 'LinkedIn' },
                { icon: <FaGithub size={16} />, link: 'https://github.com/hariharan1022', label: 'GitHub' },
                { icon: <Globe size={16} />, link: 'https://hariharan1022.github.io/hariharan_portfolio/', label: 'Portfolio' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target={social.link.startsWith('http') ? '_blank' : undefined}
                  rel={social.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 flex items-center justify-center shadow-xs"
                >
                  {social.icon}
                </a>
              ))}
              <div className="ml-2 h-[1px] flex-1 bg-slate-200" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Skyrovix Lab</span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
