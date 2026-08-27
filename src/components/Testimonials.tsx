import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jhonson',
    role: 'CEO, TechFlow',
    content: 'Hariharan delivered exceptional work on our dashboard. His attention to detail and modern design sensibilities are unmatched.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Founder, CloudStream',
    content: "The Skyrovix team transformed our vision into a stunning reality. Highly professional and technically proficient.",
    rating: 5,
  },
  {
    name: 'Emma Williams',
    role: 'Design Lead, Creative Agency',
    content: 'Working with them was a seamless experience. The performance of the React app they built is incredible.',
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-5 py-2 rounded-2xl bg-slate-50 border-slate-100 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6 shadow-sm border"
          >
            Social Proof
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black font-outfit text-slate-900 mb-8"
          >
            Client <span className="text-gradient">Voices</span>
          </motion.h2>
          <div className="flex justify-center gap-1.5 text-yellow-500 mt-6">
             {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
              className="relative bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(99,102,241,0.08)] hover:border-primary/20 transition-all duration-500 group"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-[2.5rem]" />
              <div className="p-5 rounded-2xl bg-primary text-white w-fit mb-8 shadow-xl shadow-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <Quote size={28} />
              </div>

              <div className="flex gap-1 text-yellow-500 mb-8 font-medium">
                 {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>

              <p className="text-slate-600 italic text-lg leading-relaxed mb-10 font-medium">"{testimonial.content}"</p>

              <div className="flex items-center gap-5 pt-8 border-t border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center font-black text-white text-xl shadow-xl shadow-slate-200 group-hover:bg-primary transition-colors duration-500">
                   {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-lg font-outfit uppercase tracking-tight">{testimonial.name}</h4>
                  <p className="text-[10px] font-black tracking-widest uppercase text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
