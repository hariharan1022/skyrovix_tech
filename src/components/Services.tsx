import { motion } from 'framer-motion';
import { Sparkles, Code2, Palette, Zap, ShoppingCart, BarChart3, Smartphone, Lock } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description: 'Custom web applications built with modern technologies, scalable architecture.',
    color: 'from-blue-100 to-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed with user experience at the core.',
    color: 'from-purple-100 to-purple-50',
    textColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Perfect experience on every device, mobile-first approach.',
    color: 'from-indigo-100 to-indigo-50',
    textColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Powerful online stores with seamless payments and inventory.',
    color: 'from-green-100 to-green-50',
    textColor: 'text-green-600',
    borderColor: 'border-green-200',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Lightning-fast applications optimized for speed and SEO.',
    color: 'from-yellow-100 to-yellow-50',
    textColor: 'text-yellow-600',
    borderColor: 'border-yellow-200',
  },
  {
    icon: Lock,
    title: 'Secure Infrastructure',
    description: 'Enterprise-grade security and reliable hosting solutions.',
    color: 'from-pink-100 to-pink-50',
    textColor: 'text-pink-600',
    borderColor: 'border-pink-200',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-xs font-black text-blue-600 uppercase tracking-wider mb-6">
            <Sparkles size={14} />
            Our Services
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
            What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Deliver</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`p-8 rounded-2xl bg-gradient-to-br ${service.color} border ${service.borderColor} transition-all duration-300 hover:shadow-lg cursor-pointer`}
              >
                <div className="w-12 h-12 rounded-lg bg-white/50 flex items-center justify-center mb-4">
                  <Icon size={24} className={service.textColor} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
