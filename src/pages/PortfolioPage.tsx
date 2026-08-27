import { motion } from 'framer-motion';
import { Sparkles, ExternalLink, ArrowUpRight, Code2, Layout, Zap, Rocket, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import chessImg from '../assets/img/project/chess.png';
import nursingImg from '../assets/img/project/nursing.png';
import project3Img from '../assets/img/project/project3.png';
import internshipPlatformImg from '../assets/img/project/skyrovix internship and learning platform.png';
import aiGroupDiscussionImg from '../assets/img/project/mzcet Ai group discusstion.png';
import reportAutomationImg from '../assets/img/project/mzcet-weekly report automatio n.png';

const projects = [
  {
    id: 1,
    title: 'Master Chess Academy',
    category: 'Educational Platforms',
    categorySlug: 'educational',
    image: chessImg,
    tech: ['React 19', 'Framer Motion', 'Tailwind v4'],
    demo: 'https://hariharan1022.github.io/chess_mca/',
    description: 'A premium, high-performance academy platform with cinematic animations and tournament schedules.',
    featured: true,
  },
  {
    id: 2,
    title: 'Mount Zion College of Nursing',
    category: 'Educational Platforms',
    categorySlug: 'educational',
    image: nursingImg,
    tech: ['Vite', 'TypeScript', 'SEO Engine'],
    demo: 'https://www.mzcn.in/',
    description: 'An institutional web portal designed for maximum clarity, fast delivery, and student information management.',
    featured: false,
  },
  {
    id: 3,
    title: 'Tamilrockes Cinema Hub',
    category: 'Media & Streaming',
    categorySlug: 'media',
    image: project3Img,
    tech: ['REST API Core', 'Motion UI', 'Tailwind'],
    demo: 'https://hariharan1022.github.io/tamilrockes/',
    description: 'A cutting-edge streaming ecosystem with immersive dark/light UI, fast search, and video previews.',
    featured: false,
  },
  {
    id: 4,
    title: 'Skyrovix Virtual Internship',
    category: 'EdTech & Portals',
    categorySlug: 'edtech',
    image: internshipPlatformImg,
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://www.skyrovix.online/',
    description: 'Comprehensive online virtual internship, certificate verification, and student real projects tracking platform.',
    featured: true,
  },
  {
    id: 5,
    title: 'MZCET AI Discussion Hub',
    category: 'AI & Automation',
    categorySlug: 'ai',
    image: aiGroupDiscussionImg,
    tech: ['Python AI', 'React', 'Tailwind'],
    demo: '#',
    description: 'AI-powered collaborative group discussion analysis, participant scoring, and natural language analytics system.',
    featured: false,
  },
  {
    id: 6,
    title: 'MZCET Faculty Report Engine',
    category: 'AI & Automation',
    categorySlug: 'ai',
    image: reportAutomationImg,
    tech: ['TypeScript', 'Node.js', 'Vercel API'],
    demo: 'https://mzcet-faculty-report.vercel.app/',
    description: 'Automated faculty weekly report generation and PDF compilation distribution engine.',
    featured: false,
  },
];

const PortfolioPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-20 pb-20 relative overflow-hidden"
    >
      {/* ══ HERO BANNER ══ */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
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
              <Sparkles size={14} className="text-amber-500" />
              <span>Digital Innovations Showcase</span>
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black font-outfit text-slate-900 leading-[1.05] tracking-tight mb-6"
          >
            Crafting High-Performance <br />
            <span className="text-gradient">Digital Products</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Explore our curated gallery of web applications, AI systems, and enterprise platforms engineered with precision code and cinematic UI aesthetics.
          </motion.p>
        </div>
      </section>

      {/* ══ SHOWCASE GRID ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between group"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Pill Overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-xs">
                    {project.category}
                  </span>
                </div>

                {/* Hover Overlay with Live Demo Trigger */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 backdrop-blur-xs">
                  <a
                    href={project.demo}
                    target={project.demo !== '#' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xs px-6 py-3 rounded-full shadow-lg shadow-blue-600/30 flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-7 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-black font-outfit text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span 
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[10px] font-bold text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={project.demo}
                    target={project.demo !== '#' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 p-1.5 rounded-full hover:bg-blue-50 transition-colors"
                    title="Open Demo"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ FEATURED FLAGSHIP SPOTLIGHT ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="p-8 sm:p-12 rounded-[3rem] bg-slate-50 border border-slate-200/90 shadow-sm relative overflow-hidden flex flex-col lg:flex-row items-center gap-10">
          <div className="w-full lg:w-1/2">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest inline-block mb-4">
              Flagship Platform
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-outfit text-slate-900 mb-4 tracking-tight">
              Skyrovix | Virtual Internship &amp; Projects
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium mb-6">
              A live production learning ecosystem providing virtual internships, verified digital certificate generation, and hands-on real project development tracking.
            </p>
            <div className="space-y-2.5 mb-8">
              {['Virtual internship certificate verification', 'Real-world project repository tracking', 'Live domain hosting at www.skyrovix.online'].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  <span className="text-xs sm:text-sm font-bold text-slate-800">{item}</span>
                </div>
              ))}
            </div>
            <a
              href="https://www.skyrovix.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-md shadow-blue-600/25 inline-flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <span>Visit www.skyrovix.online</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl border border-slate-200/90 shadow-xl">
            <img
              src={internshipPlatformImg}
              alt="Skyrovix Virtual Internship Platform Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ══ INNOVATION STATS BANNER ══ */}
      <section className="py-16 bg-slate-50/70 border-t border-b border-slate-100 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Lines of Code', val: '250K+', icon: <Code2 size={22} className="text-blue-600" /> },
              { label: 'Visual Prototypes', val: '120+', icon: <Layout size={22} className="text-purple-600" /> },
              { label: 'Live Deployments', val: '50+', icon: <Rocket size={22} className="text-emerald-600" /> },
              { label: 'Client Satisfaction', val: '99.9%', icon: <Zap size={22} className="text-amber-600" /> },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center">
                  {s.icon}
                </div>
                <div>
                  <h4 className="text-3xl font-black font-outfit text-slate-900">{s.val}</h4>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-0.5">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ LIGHT THEME CTA SECTION ══ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-black uppercase tracking-widest mb-6">
            <Rocket size={14} className="text-blue-600" />
            <span>Ready to Build?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-outfit text-slate-900 tracking-tight leading-tight mb-6">
            Have a Project <span className="text-gradient">Ready to Ship?</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            Let's collaborate to build a bespoke digital product that elevates your brand and sets the industry standard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/get-started"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <span>Start Your Project</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link 
              to="/services"
              className="bg-white border border-slate-200 text-slate-800 font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-xs hover:border-slate-300 hover:scale-105 transition-all"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default PortfolioPage;
