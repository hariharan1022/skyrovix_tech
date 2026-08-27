import { motion } from 'framer-motion';
import { Cloud } from 'lucide-react';
import { 
  SiJavascript, 
  SiReact, 
  SiNextdotjs, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiPostgresql, 
  SiTailwindcss, 
  SiTypescript, 
  SiFramer,
  SiVite,
  SiPython,
  SiDocker,
  SiHtml5,
  SiCss,
  SiFigma,
  SiRedux,
  SiPostman
} from 'react-icons/si';

const techRow1 = [
  { icon: <SiReact size={32} />, name: 'React 19', color: 'text-cyan-500' },
  { icon: <SiNextdotjs size={32} />, name: 'Next.js 15', color: 'text-slate-900' },
  { icon: <SiTypescript size={32} />, name: 'TypeScript', color: 'text-blue-600' },
  { icon: <SiTailwindcss size={32} />, name: 'Tailwind v4', color: 'text-cyan-600' },
  { icon: <SiNodedotjs size={32} />, name: 'Node.js', color: 'text-emerald-600' },
  { icon: <SiExpress size={32} />, name: 'Express.js', color: 'text-slate-700' },
  { icon: <SiPython size={32} />, name: 'Python AI', color: 'text-amber-500' },
  { icon: <SiMongodb size={32} />, name: 'MongoDB', color: 'text-green-600' },
  { icon: <SiPostgresql size={32} />, name: 'PostgreSQL', color: 'text-blue-600' },
];

const techRow2 = [
  { icon: <SiDocker size={32} />, name: 'Docker', color: 'text-blue-500' },
  { icon: <Cloud size={32} />, name: 'AWS Cloud', color: 'text-amber-600' },
  { icon: <SiVite size={32} />, name: 'Vite Engine', color: 'text-indigo-600' },
  { icon: <SiJavascript size={32} />, name: 'JavaScript ES6+', color: 'text-amber-500' },
  { icon: <SiFramer size={32} />, name: 'Framer Motion', color: 'text-purple-600' },
  { icon: <SiHtml5 size={32} />, name: 'HTML5', color: 'text-orange-600' },
  { icon: <SiCss size={32} />, name: 'CSS3', color: 'text-blue-600' },
  { icon: <SiFigma size={32} />, name: 'Figma Design', color: 'text-pink-500' },
  { icon: <SiRedux size={32} />, name: 'Redux Toolkit', color: 'text-purple-700' },
  { icon: <SiPostman size={32} />, name: 'Postman API', color: 'text-orange-500' },
];

// Duplicate items for continuous infinite marquee loop
const infiniteTicker1 = [...techRow1, ...techRow1, ...techRow1, ...techRow1];
const infiniteTicker2 = [...techRow2, ...techRow2, ...techRow2, ...techRow2];

const TechStack = () => {
  return (
    <section className="py-20 bg-slate-50/70 relative overflow-hidden border-t border-slate-100">
      
      {/* Side Fade Gradient Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-slate-50 via-slate-50/90 to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-slate-50 via-slate-50/90 to-transparent z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 mb-12">
        
        {/* Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-3"
        >
          <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest">
            Cutting-Edge Ecosystem
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 mb-4 tracking-tight"
        >
          Powered By Modern <span className="text-gradient">Technology</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium"
        >
          We engineer with industry-standard stacks to deliver blistering performance, robust security, and continuous scalability.
        </motion.p>

      </div>

      {/* CONTINUOUS LEFT-TO-RIGHT MARQUEE TICKER ROW 1 */}
      <div className="relative flex overflow-hidden mb-6 py-2">
        <motion.div 
          className="flex whitespace-nowrap gap-6"
          animate={{ x: [-2200, 0] }} 
          transition={{
            x: {
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            },
          }}
        >
          {infiniteTicker1.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all group shrink-0 cursor-default"
            >
              <div className={`p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:scale-110 transition-transform ${item.color}`}>
                {item.icon}
              </div>
              <span className="text-sm font-black font-outfit text-slate-900 uppercase tracking-wide">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* CONTINUOUS LEFT-TO-RIGHT MARQUEE TICKER ROW 2 */}
      <div className="relative flex overflow-hidden py-2">
        <motion.div 
          className="flex whitespace-nowrap gap-6"
          animate={{ x: [-2600, 0] }} 
          transition={{
            x: {
              repeat: Infinity,
              duration: 42,
              ease: "linear",
            },
          }}
        >
          {infiniteTicker2.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all group shrink-0 cursor-default"
            >
              <div className={`p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:scale-110 transition-transform ${item.color}`}>
                {item.icon}
              </div>
              <span className="text-sm font-black font-outfit text-slate-900 uppercase tracking-wide">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
};

export default TechStack;
