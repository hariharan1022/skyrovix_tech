import { motion } from 'framer-motion';
import { Sparkles, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import project1 from '../assets/img/project/project1.png';
import project2 from '../assets/img/project/project2.png';
import project3 from '../assets/img/project/project3.png';

const projects = [
  {
    title: 'Master Chess Academy',
    category: 'Elite Academy Platform',
    image: project1,
    tech: ['React', 'Framer', 'Tailwind'],
    demo: 'https://hariharan1022.github.io/chess_mca/',
    github: '#',
  },
  {
    title: 'Nursing College Portal',
    category: 'Institutional Portal',
    image: project2,
    tech: ['Vite', 'Modern Design', 'SEO'],
    demo: 'https://hariharan1022.github.io/nursing/',
    github: '#',
  },
  {
    title: 'Tamilrockes Cinema',
    category: 'Streaming Ecosystem',
    image: project3,
    tech: ['API Core', 'Motion UI'],
    demo: 'https://hariharan1022.github.io/tamilrockes/',
    github: '#',
  },
];

const allProjects = [...projects, ...projects, ...projects];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6"
        >
          <Sparkles size={14} className="text-blue-600" />
          <span>Showcase Portfolio</span>
        </motion.div>
        <h2 className="text-5xl md:text-7xl font-black font-outfit text-slate-900 mb-6 leading-tight">
          Our Latest <span className="text-gradient">Innovations</span>
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl font-medium">
          A collection of digital products meticulously crafted to define the next generation of performance and aesthetics.
        </p>
      </div>

      {/* Project Marquee */}
      <div className="relative flex overflow-hidden group">
        <motion.div 
          className="flex whitespace-nowrap gap-12 py-12"
          animate={{ x: [0, -1800] }} 
          transition={{
            x: {
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            },
          }}
        >
          {allProjects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -20 }}
              transition={{ duration: 0.3 }}
              className="inline-block w-[285px] sm:w-[450px] md:w-[600px] shrink-0 group/card relative"
            >
              {/* Card Container with gradient border effect */}
              <div className="relative rounded-[2.5rem] sm:rounded-[4rem] overflow-hidden bg-gradient-to-br from-white to-slate-50 border border-slate-200 group-hover/card:border-blue-300 shadow-lg group-hover/card:shadow-2xl transition-all duration-500">
                {/* Gradient accent bar at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                
                {/* Image Container */}
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  
                  {/* Premium overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                  
                  {/* Actions Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-500 transform">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="flex gap-6"
                    >
                      <motion.a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center hover:from-blue-600 hover:to-blue-700 transition-all shadow-xl transform"
                      >
                        <ExternalLink size={28} />
                      </motion.a>
                      <motion.a 
                        href={project.github}
                        whileHover={{ scale: 1.15, rotate: -5 }}
                        className="w-16 h-16 rounded-3xl border-2 border-white/70 text-white flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm shadow-xl transform"
                      >
                        <FaGithub size={28} />
                      </motion.a>
                    </motion.div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 sm:p-10">
                  {/* Category Badge with gradient */}
                  <div className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 mb-4">
                    <span className="text-blue-700 text-[10px] font-black tracking-[0.15em] uppercase">{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-black font-outfit text-slate-900 mb-4 line-clamp-2 leading-tight">
                    {project.title}
                  </h3>

                  {/* Tech Stack Display */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <motion.div 
                        key={t}
                        whileHover={{ scale: 1.1 }}
                        className="px-3 py-1 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wide transition-all"
                      >
                        {t}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gradient fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white/80 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/80 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
};

export default Portfolio;
