import { Link } from 'react-router-dom';
import { Heart, ArrowUp, Mail, MapPin, Clock } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { LOGO_URL } from '../constants';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/hariharan-s-92b566381', label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://www.instagram.com/hari_mahesh_sk', label: 'Instagram' },
    { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <footer className="relative overflow-hidden bg-slate-50 border-t border-slate-200">
      <div className="relative pt-20 pb-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* TOP BANNER */}
          <div className="relative mb-16 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white shadow-xl overflow-hidden">
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <div className="absolute top-0 -left-10 w-60 h-60 bg-blue-500 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 right-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl" />
            </div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/20">
                  <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black font-outfit tracking-tight">Ready to build something iconic?</h3>
                  <p className="text-slate-300 text-sm font-medium">Let's discuss your product goals today.</p>
                </div>
              </div>
              <Link
                to="/get-started"
                className="btn-primary py-3.5 px-8 text-sm shadow-lg shadow-blue-600/30"
              >
                <span>Start a Project</span>
                <ArrowUp size={16} className="rotate-45" />
              </Link>
            </div>
          </div>

          {/* MAIN NAVIGATION GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <Link to="/" className="group inline-flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md border border-slate-200 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black font-outfit tracking-tighter text-slate-900 uppercase">SKYROVIX</span>
                  <span className="text-[8px] font-black tracking-[0.4em] uppercase text-blue-600 mt-0.5">BUILD THE FUTURE</span>
                </div>
              </Link>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium max-w-sm">
                Next-generation digital web architecture lab crafting cinematic software experiences for visionaries worldwide.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 group shadow-sm"
                  >
                    <social.icon size={16} className="text-slate-600 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2">
              <h4 className="font-black text-slate-900 mb-5 uppercase tracking-widest text-[10px]">Navigate</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About', path: '/about' },
                  { name: 'Services', path: '/services' },
                  { name: 'Portfolio', path: '/portfolio' },
                  { name: 'Contact', path: '/contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-slate-600 hover:text-slate-900 transition-colors font-medium text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="md:col-span-3">
              <h4 className="font-black text-slate-900 mb-5 uppercase tracking-widest text-[10px]">Solutions</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Web App Architecture', path: '/services' },
                  { name: 'UI/UX Visual Design', path: '/services' },
                  { name: 'Cloud Deployment', path: '/services' },
                  { name: 'Custom SaaS Builds', path: '/services' },
                  { name: 'E-Commerce Engines', path: '/services' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-slate-600 hover:text-slate-900 transition-colors font-medium text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-3">
              <h4 className="font-black text-slate-900 mb-5 uppercase tracking-widest text-[10px]">Get in Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm font-medium">skyrovix@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm font-medium">Pudukkottai, India</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm font-medium">Mon-Fri 9AM-6PM IST</span>
                </li>
              </ul>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 font-medium text-xs flex items-center gap-2">
              &copy; 2026 SKYROVIX. Crafted with <Heart size={13} className="text-rose-500 fill-rose-500" /> by <span className="text-slate-900 font-bold">Hariharan S</span>.
            </p>
            <div className="flex items-center gap-6">
              <button
                onClick={scrollToTop}
                className="group flex items-center gap-2 px-5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 transition-all duration-300 shadow-sm"
              >
                <span className="text-[10px] font-black text-slate-700 group-hover:text-slate-900 uppercase tracking-widest">Back to Top</span>
                <ArrowUp size={13} className="text-blue-600 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
