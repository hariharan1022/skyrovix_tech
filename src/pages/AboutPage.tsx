import About from '../components/About';
import { motion } from 'framer-motion';
import { ShoppingBag, Globe, Cpu, Target, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';
import { FaEtsy, FaEbay } from 'react-icons/fa';

const AboutPage = () => {
  const ecomVentures = [
    {
      title: 'Etsy Storefront',
      icon: <FaEtsy className="text-orange-500 text-3xl" />,
      description: 'Handcrafted designs and custom-tailored customer experiences, optimized through search query analytics and custom product personalization engines.',
      stats: 'Global shipping / Custom APIs',
      link: '#'
    },
    {
      title: 'eBay Marketplace',
      icon: <FaEbay className="text-blue-500 text-4xl font-bold" />,
      description: 'Dynamic product sales and cross-border trade pipelines utilizing high-ranking listings strategy and real-time inventory management practices.',
      stats: 'Automated order logs',
      link: '#'
    },
    {
      title: 'Print on Demand (POD)',
      icon: <ShoppingBag className="text-emerald-500" size={30} />,
      description: 'Custom art print logistics integrated directly with production APIs for instant fulfillment. Scaled automatically to zero-inventory overhead.',
      stats: 'Fully automated pipeline',
      link: '#'
    },
    {
      title: 'Custom Web Platforms',
      icon: <Globe className="text-indigo-500" size={30} />,
      description: 'Self-hosted, highly optimized e-commerce platforms engineered from scratch using modern react frameworks and ultra-fast payment processing.',
      stats: 'Custom CMS & checkout',
      link: '#'
    }
  ];

  const corePhilosophy = [
    {
      title: 'Absolute Performance',
      icon: <Zap className="text-amber-500" size={24} />,
      desc: 'Optimized rendering pipelines, sub-second load times, and lightweight code architecture for seamless user engagement.'
    },
    {
      title: 'Premium Aesthetics',
      icon: <Cpu className="text-violet-500" size={24} />,
      desc: 'Cinematic layout composition, pixel-perfect spacing, custom micro-interactions, and beautiful dark modes.'
    },
    {
      title: 'Data-Driven Growth',
      icon: <Target className="text-rose-500" size={24} />,
      desc: 'Applying conversion rate optimization, customer journey tracking, and data loops directly into the build.'
    },
    {
      title: 'Enterprise Security',
      icon: <ShieldCheck className="text-green-500" size={24} />,
      desc: 'Integrating production-ready security layers, verified API sanitizations, and reliable hosting protections.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      {/* Immersive Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="relative rounded-[2.5rem] bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-8 sm:p-12 md:p-20 overflow-hidden shadow-lg border border-blue-200 text-center md:text-left">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-blue-100 border border-blue-300 text-blue-700 text-xs font-black uppercase tracking-widest mb-6"
            >
              Who We Are
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-outfit text-slate-900 leading-tight tracking-tight mb-6"
            >
              Architecting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">Digital Frontier</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-slate-600 text-base sm:text-lg md:text-xl font-medium leading-relaxed"
            >
              Skyrovix brings together high-speed custom code engineering, strategic e-commerce business operations, and premium design standards to build the future of the web.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Main Founder Section */}
      <About />

      {/* E-Commerce Ventures Showcase */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 rounded-2xl bg-white border border-slate-200/80 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 shadow-sm">
            Business Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-outfit text-slate-900 tracking-tight">
            E-Commerce <span className="text-gradient">Innovations</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-medium text-sm sm:text-base">
            From design optimization to global shipping API channels, we manage and operate scale e-commerce businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ecomVentures.map((venture, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {venture.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                    {venture.stats}
                  </span>
                </div>
                <h3 className="text-2xl font-black font-outfit text-slate-950 mb-3">{venture.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">{venture.description}</p>
              </div>

              <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-wider group cursor-pointer pt-4 border-t border-slate-50">
                Explore Strategy
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Philosophy Section */}
      <section className="py-20 bg-gradient-to-r from-slate-50 to-blue-50 rounded-[3rem] mx-4 sm:mx-6 md:mx-10 my-10 overflow-hidden relative border border-blue-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(99,102,241,0.05),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 border border-blue-300 text-xs font-black uppercase tracking-widest text-blue-700 mb-4">
              Our Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-outfit text-slate-900 tracking-tight">
              Philosophies We <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Live By</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {corePhilosophy.map((philosophy, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-200 hover:border-blue-300 p-8 rounded-[2rem] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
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
