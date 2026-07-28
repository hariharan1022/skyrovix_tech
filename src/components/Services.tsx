import { motion } from 'framer-motion';
import { FaGlobe, FaDesktop, FaServer, FaMobileAlt, FaLayerGroup, FaPalette, FaCloud, FaShoppingCart, FaStore } from 'react-icons/fa';

const services = [
  {
    icon: <FaGlobe size={32} />,
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with React and Node.',
    color: 'bg-blue-600',
  },
  {
    icon: <FaShoppingCart size={32} />,
    title: 'E-Commerce Solutions',
    description: 'End-to-end online stores on Etsy, eBay, Print on Demand, and custom-built platforms.',
    color: 'bg-rose-600',
  },
  {
    icon: <FaDesktop size={32} />,
    title: 'Frontend Development',
    description: 'Interactive user interfaces focused on experience and accessibility.',
    color: 'bg-purple-600',
  },
  {
    icon: <FaServer size={32} />,
    title: 'Backend Logic',
    description: 'Robust server-side architecture and secure database management.',
    color: 'bg-pink-600',
  },
  {
    icon: <FaMobileAlt size={32} />,
    title: 'Responsive Design',
    description: 'Ensuring your vision looks perfect on every device, from mobile to desktop.',
    color: 'bg-cyan-600',
  },
  {
    icon: <FaStore size={32} />,
    title: 'Print on Demand',
    description: 'Custom product storefronts with automated fulfillment across global marketplaces.',
    color: 'bg-teal-600',
  },
  {
    icon: <FaLayerGroup size={32} />,
    title: 'Custom Web Apps',
    description: 'Tailor-made solutions designed explicitly for your business goals.',
    color: 'bg-indigo-600',
  },
  {
    icon: <FaPalette size={32} />,
    title: 'UI/UX Design',
    description: 'Visual identity that effectively communicates your elite brand.',
    color: 'bg-amber-600',
  },
  {
    icon: <FaCloud size={32} />,
    title: 'Cloud Solutions',
    description: 'Secure and scalable cloud infrastructure for modern applications.',
    color: 'bg-emerald-600',
  },
];

const allServices = [...services, ...services];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-slate-900/50 to-slate-900/30 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-orange-600/5 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 md:mb-20 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-orange-600/30 text-[10px] font-black uppercase tracking-[0.2em] text-orange-400 mb-6"
        >
          Our Expertise
        </motion.div>
        <h2 className="text-3xl sm:text-4xl md:text-7xl font-black font-outfit text-slate-100 mb-4 md:mb-6">
          Digital <span className="text-gradient">Solutions</span>
        </h2>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl font-medium leading-relaxed">
          Architecting high-conversion digital experiences through cinematic design and world-class engineering.
        </p>
      </div>

      <div className="relative flex overflow-hidden group">
        <motion.div 
          className="flex whitespace-nowrap gap-8 py-10"
          animate={{ x: [0, -2500] }} 
          transition={{
            x: {
              repeat: Infinity,
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {allServices.map((service, index) => (
            <div
              key={index}
              className="inline-block w-[220px] sm:w-[280px] md:w-[400px] shrink-0 glass-card p-6 md:p-10 border-slate-700/50 bg-slate-800/30 rounded-[2rem] md:rounded-[3rem] transition-all duration-300 hover:bg-slate-800/50"
            >
              <div className={`w-14 h-14 md:w-20 md:h-20 rounded-2xl md:rounded-3xl mb-5 md:mb-8 flex items-center justify-center ${service.color} text-white shadow-2xl shadow-slate-900/50`}>
                {service.icon}
              </div>
              <h3 className="text-lg md:text-2xl font-black font-outfit text-slate-100 mb-3 md:mb-4 whitespace-normal">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed font-medium whitespace-normal text-base md:text-lg">
                {service.description}
              </p>
              
              <div className="mt-8 flex items-center gap-3">
                 <div className="h-1 w-12 bg-orange-600 rounded-full opacity-50" />
                 <span className="text-[10px] font-black text-orange-400 uppercase tracking-[widest]">Premium Build</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Depth Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900/80 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900/80 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
};

export default Services;
