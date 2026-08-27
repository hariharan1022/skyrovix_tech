import { motion } from 'framer-motion';
import { Sparkles, ExternalLink } from 'lucide-react';
import chessImg from '../assets/img/project/chess.png';
import nursingImg from '../assets/img/project/nursing.png';
import project3Img from '../assets/img/project/project3.png';
import internshipPlatformImg from '../assets/img/project/skyrovix internship and learning platform.png';
import aiGroupDiscussionImg from '../assets/img/project/mzcet Ai group discusstion.png';
import reportAutomationImg from '../assets/img/project/mzcet-weekly report automatio n.png';

const projects = [
  {
    title: 'Master Chess Academy',
    category: 'Elite Academy Platform',
    image: chessImg,
    tech: ['React 19', 'Framer Motion', 'Tailwind v4'],
    demo: 'https://hariharan1022.github.io/chess_mca/',
  },
  {
    title: 'Mount Zion College of Nursing',
    category: 'Institutional Web Platform',
    image: nursingImg,
    tech: ['Vite', 'TypeScript', 'SEO Engine'],
    demo: 'https://www.mzcn.in/',
  },
  {
    title: 'Tamilrockes Cinema Hub',
    category: 'Streaming & Media Engine',
    image: project3Img,
    tech: ['REST API Core', 'Motion UI', 'Tailwind'],
    demo: 'https://hariharan1022.github.io/tamilrockes/',
  },
  {
    title: 'Skyrovix Virtual Internship',
    category: 'Certificate & Real Projects Platform',
    image: internshipPlatformImg,
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://www.skyrovix.online/',
  },
  {
    title: 'MZCET AI Discussion Hub',
    category: 'AI Collaboration System',
    image: aiGroupDiscussionImg,
    tech: ['Python AI', 'React', 'Tailwind'],
    demo: '#',
  },
  {
    title: 'MZCET Faculty Report Engine',
    category: 'Enterprise Automation System',
    image: reportAutomationImg,
    tech: ['TypeScript', 'Node.js', 'Vercel API'],
    demo: 'https://mzcet-faculty-report.vercel.app/',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-50/70 relative overflow-hidden border-t border-slate-100">
      {/* Glow Orbs */}
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-black text-amber-700 uppercase tracking-widest">
            <Sparkles size={14} /> Showcase Portfolio
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 mb-4 tracking-tight"
        >
          Featured <span className="text-gradient">Innovations</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-medium"
        >
          Explore live web applications, AI platforms, and enterprise automation engines built with world-class design aesthetics.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 backdrop-blur-xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-xs">
                <a
                  href={project.demo}
                  target={project.demo !== '#' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>

            <div className="p-6">
              <span className="text-xs font-black uppercase text-blue-600 tracking-wider block mb-2">
                {project.category}
              </span>
              <h3 className="text-xl font-black font-outfit text-slate-900 mb-4">
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
