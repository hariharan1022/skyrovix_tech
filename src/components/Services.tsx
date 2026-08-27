import { motion } from 'framer-motion';
import { FaGlobe, FaDesktop, FaServer, FaMobileAlt, FaLayerGroup, FaPalette, FaCloud, FaShoppingCart, FaStore } from 'react-icons/fa';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <FaGlobe size={26} />,
    title: 'Web Application Engines',
    description: 'High-performance, scalable web apps built with React 19, TypeScript, and Next.js 15.',
    tag: 'Core Platform',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    icon: <FaShoppingCart size={26} />,
    title: 'E-Commerce Ecosystems',
    description: 'Custom online storefronts, integrated payment checkouts, and Etsy/eBay inventory sync.',
    tag: 'Commerce & Sales',
    gradient: 'from-rose-600 to-pink-600',
  },
  {
    icon: <FaDesktop size={26} />,
    title: 'Frontend Architecture',
    description: 'Cinematic glassmorphic UIs focused on 60fps micro-interactions, accessibility, & responsiveness.',
    tag: 'UI & Motion',
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    icon: <FaServer size={26} />,
    title: 'Backend & API Infrastructure',
    description: 'Robust REST/GraphQL microservices, auth security, and high-concurrency database setups.',
    tag: 'Server Systems',
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    icon: <FaMobileAlt size={26} />,
    title: 'Responsive & Mobile UX',
    description: 'Flawless responsive layouts engineered to perform across every screen size and touch device.',
    tag: 'Cross-Device QA',
    gradient: 'from-cyan-600 to-blue-600',
  },
  {
    icon: <FaStore size={26} />,
    title: 'Print on Demand Stores',
    description: 'Automated print-on-demand storefront integrations with zero-inventory production APIs.',
    tag: 'Fulfillment Sync',
    gradient: 'from-amber-600 to-orange-600',
  },
  {
    icon: <FaLayerGroup size={26} />,
    title: 'Custom SaaS & Web Tools',
    description: 'Bespoke software-as-a-service architectures engineered explicitly for rapid scaling.',
    tag: 'Enterprise Software',
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    icon: <FaPalette size={26} />,
    title: 'UI/UX Design Systems',
    description: 'Comprehensive design tokens, Figma design libraries, and modern brand visual identities.',
    tag: 'Design Engineering',
    gradient: 'from-fuchsia-600 to-pink-600',
  },
  {
    icon: <FaCloud size={26} />,
    title: 'Cloud DevOps & Hosting',
    description: 'Automated CI/CD deployment pipelines, Docker containerization, AWS & Vercel hosting.',
    tag: 'Cloud & Infrastructure',
    gradient: 'from-sky-600 to-blue-600',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Glow Orbs & Grid Backdrop */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <span className="px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-black text-indigo-700 uppercase tracking-widest inline-flex items-center gap-2">
            <Sparkles size={14} className="text-indigo-600" />
            <span>Capabilities &amp; Services</span>
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 mb-6 tracking-tight"
        >
          Architecting <span className="text-gradient">Digital Solutions</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-medium"
        >
          From high-converting web applications to complex cloud architectures, we deliver software built for velocity and scale.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            className="p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 backdrop-blur-xl transition-all duration-500 flex flex-col justify-between group shadow-md hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className={`w-13 h-13 rounded-2xl bg-gradient-to-tr ${service.gradient} text-white flex items-center justify-center p-3 shadow-md group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200/80 px-3 py-1 rounded-full">
                  {service.tag}
                </span>
              </div>

              <h3 className="text-xl font-black font-outfit text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed font-medium mb-6">
                {service.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                <span>Explore Service</span>
                <ArrowUpRight size={14} />
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center relative z-10">
        <Link 
          to="/services" 
          className="btn-primary text-sm px-8 py-4 rounded-2xl inline-flex items-center gap-2 group shadow-lg shadow-blue-600/20"
        >
          <span>View All Service Specifications</span>
          <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default Services;
