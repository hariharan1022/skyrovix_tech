import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code2, Zap, Users, TrendingUp } from 'lucide-react';

const Hero = () => {
  const stats = [
    { icon: Code2, label: 'Projects Delivered', value: '50+', color: 'from-blue-100 to-blue-50', textColor: 'text-blue-600' },
    { icon: Users, label: 'Happy Clients', value: '100%', color: 'from-purple-100 to-purple-50', textColor: 'text-purple-600' },
    { icon: TrendingUp, label: 'Success Rate', value: '98%', color: 'from-indigo-100 to-indigo-50', textColor: 'text-indigo-600' },
    { icon: Zap, label: 'Years Experience', value: '5+', color: 'from-pink-100 to-pink-50', textColor: 'text-pink-600' },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white pt-20 pb-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-white" />
        <motion.div 
          className="absolute top-0 -right-1/3 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 -left-1/4 w-80 h-80 bg-purple-200/15 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[550px] lg:min-h-[600px]">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-xs font-black text-blue-600 uppercase tracking-wider">
              <Sparkles size={14} className="animate-pulse" />
              Premium Web Development
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 text-slate-900">
              Build Elite 
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Digital Products
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              We architect high-performance digital experiences through <span className="font-black text-blue-700">cinematic design</span> and <span className="font-black text-purple-700">world-class engineering</span>. From concept to launch, transform your vision into market-leading products.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                to="/get-started"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-black hover:bg-black transition-all duration-300 hover:shadow-lg"
              >
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/portfolio"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-xl font-black hover:bg-slate-50 transition-all duration-300"
              >
                See Our Work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick Stats Row */}
            <div className="flex gap-6 flex-wrap">
              <div>
                <p className="text-3xl font-black text-slate-900">20+</p>
                <p className="text-sm text-slate-600">Active Projects</p>
              </div>
              <div className="w-px bg-slate-200" />
              <div>
                <p className="text-3xl font-black text-slate-900">100%</p>
                <p className="text-sm text-slate-600">Satisfaction Rate</p>
              </div>
              <div className="w-px bg-slate-200" />
              <div>
                <p className="text-3xl font-black text-slate-900">5y+</p>
                <p className="text-sm text-slate-600">Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Decorative Cards Stack */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Card 1 - Blue - Top */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [-3, 0, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-72 rounded-3xl shadow-2xl p-8 text-white bg-gradient-to-br from-blue-500 to-blue-600 border border-blue-400/30"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Code2 size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-black">Modern Stack</h3>
                    <p className="text-sm opacity-80 mt-1">Latest technologies</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2 - Purple - Middle */}
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [5, 0, 5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute w-72 rounded-3xl shadow-2xl p-8 text-white bg-gradient-to-br from-purple-500 to-purple-600 border border-purple-400/30 translate-y-24 translate-x-32"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Zap size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-black">High Performance</h3>
                    <p className="text-sm opacity-80 mt-1">Lightning-fast</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3 - Indigo - Bottom */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-2, 0, -2] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute w-72 rounded-3xl shadow-2xl p-8 text-white bg-gradient-to-br from-indigo-500 to-indigo-600 border border-indigo-400/30 -translate-y-24 -translate-x-32"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Users size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-black">Expert Team</h3>
                    <p className="text-sm opacity-80 mt-1">Professionals</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid - Below fold */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-16 border-t border-slate-200"
        >
          <p className="text-center text-xs font-black text-slate-400 uppercase tracking-widest mb-12">
            Why Teams Choose Skyrovix
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/50 backdrop-blur`}
                >
                  <div className={`w-12 h-12 rounded-lg bg-white/30 flex items-center justify-center mb-4`}>
                    <Icon size={24} className={stat.textColor} />
                  </div>
                  <p className={`text-3xl font-black ${stat.textColor} mb-2`}>{stat.value}</p>
                  <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
