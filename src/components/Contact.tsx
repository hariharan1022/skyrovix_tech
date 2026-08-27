import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, User, AtSign } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { cn } from '../lib/utils';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const emailSubject = `New Contact Inquiry from ${formData.name}`;
      const emailBody = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const mailtoUrl = `mailto:skyrovix@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <Mail size={22} />, title: 'Email', value: 'skyrovix@gmail.com', link: 'mailto:skyrovix@gmail.com' },
    { icon: <Phone size={22} />, title: 'Phone', value: '+91 98765 43210', link: 'tel:+919876543210' },
    { icon: <MapPin size={22} />, title: 'Location', value: 'North 3rd Street, Pudukkottai, Tamil Nadu, India', link: 'https://maps.google.com/?q=Pudukkottai+Tamil+Nadu+India' },
  ];

  const socialLinks = [
    { icon: <FaLinkedin size={22} />, href: 'https://www.linkedin.com/in/hariharan-s-92b566381' },
    { icon: <FaInstagram size={22} />, href: 'https://www.instagram.com/hari_mahesh_sk' },
    { icon: <FaGithub size={22} />, href: 'https://github.com' },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-50/70 border-t border-slate-100">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest mb-6">
            Connect With Us
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-black font-outfit mb-6 leading-tight text-slate-900">
            Let's Build Something <br />
            <span className="text-gradient">Extraordinary</span>
          </h2>
          
          <p className="text-slate-600 text-base sm:text-lg mb-10 font-medium leading-relaxed max-w-xl">
            Have a project in mind or looking for enterprise architecture guidance? Reach out and our core team will respond within 24 hours.
          </p>

          <div className="space-y-4 mb-10">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 backdrop-blur-xl group hover:scale-[1.01] transition-all shadow-sm hover:shadow-md"
              >
                <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 group-hover:scale-110 transition-transform">
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-base tracking-tight mb-0.5">{info.title}</h4>
                  <p className="text-slate-600 text-xs font-semibold">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="flex gap-4">
            {socialLinks.map((social, i) => (
              <a 
                key={i} 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 shadow-sm"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xl backdrop-blur-2xl relative overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest block ml-1">Full Name</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Hariharan S"
                  required
                  className="w-full pl-12 pr-6 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-900 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest block ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <AtSign size={18} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="hari@skyrovix.com"
                  required
                  className="w-full pl-12 pr-6 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-900 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest block ml-1">Project Details</label>
              <div className="relative">
                <div className="absolute left-4 top-5 text-slate-400">
                  <MessageSquare size={18} />
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project timeline & technical vision..."
                  required
                  className="w-full pl-12 pr-6 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-900 text-sm font-semibold outline-none transition-all resize-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "btn-primary w-full flex items-center justify-center gap-3 py-4 text-base rounded-xl",
                isSubmitting && "opacity-70 cursor-not-allowed"
              )}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Send Project Request</span>
                  <Send size={18} />
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-1 bg-emerald-50 p-4 rounded-xl border border-emerald-200"
              >
                <p className="text-emerald-700 font-bold text-sm">
                  Inquiry Dispatched Successfully!
                </p>
                <p className="text-emerald-600 text-xs">
                  We have launched your email client to complete the message transmission.
                </p>
              </motion.div>
            )}
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
