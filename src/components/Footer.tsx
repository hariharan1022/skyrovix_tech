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
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-slate-950">
      {/* Top decorative wave */}
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-slate-900/40 to-transparent" />

      <div className="relative pt-24 pb-8 px-3 sm:px-8">
        <div className="max-w-7xl mx-auto">
          {/* TOP SECTION: Brand + CTA */}
          <div className="relative mb-16 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-orange-600/10 via-slate-800/50 to-slate-900/50 border border-orange-600/30 overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-10 -left-10 w-60 h-60 bg-orange-600 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 right-10 w-80 h-80 bg-cyan-500 rounded-full blur-3xl" />
            </div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-2xl shadow-orange-600/30 ring-2 ring-orange-600/20">
                  <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-slate-100 text-xl font-black font-outfit tracking-tight">Let's build something great</h3>
                  <p className="text-slate-400 text-sm font-medium">Ready to start your next project?</p>
                </div>
              </div>
              <Link
                to="/get-started"
                className="group inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-3.5 rounded-xl font-black text-sm hover:bg-orange-500 transition-all duration-300 shadow-2xl shadow-orange-600/30"
              >
                Start a Project
                <ArrowUp size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* MAIN GRID: Links */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <Link to="/" className="group inline-flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black font-outfit tracking-tighter text-orange-400 uppercase">SKYROVIX</span>
                  <span className="text-[8px] font-black tracking-[0.4em] uppercase text-slate-500 mt-0.5">BUILD THE FUTURE</span>
                </div>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium max-w-sm">
                Premium digital solutions studio crafting high-performance web experiences for visionary brands worldwide.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all duration-300 group"
                  >
                    <social.icon size={15} className="text-slate-500 group-hover:text-white transition-colors" />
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
                  { name: 'Internship', path: '/internship' },
                  { name: 'Contact', path: '/contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-slate-500 hover:text-slate-900 transition-colors font-semibold text-sm">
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
                  { name: 'Bespoke Development', path: '/services' },
                  { name: 'Cyber Security', path: '/services' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-slate-500 hover:text-slate-900 transition-colors font-semibold text-sm">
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
                  <Mail size={14} className="text-slate-400 mt-0.5 shrink-0" />
                  <span className="text-slate-500 text-sm font-medium">skyrovix@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-slate-400 mt-0.5 shrink-0" />
                  <span className="text-slate-500 text-sm font-medium">Pudukkottai, India</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={14} className="text-slate-400 mt-0.5 shrink-0" />
                  <span className="text-slate-500 text-sm font-medium">Mon-Fri 9AM-6PM IST</span>
                </li>
              </ul>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 font-semibold text-xs flex items-center gap-2">
              &copy; 2026 SKYROVIX. Crafted with <Heart size={13} className="text-red-500 fill-red-500" /> by <span className="text-slate-900">Hariharan S</span>.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-[10px] font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Privacy</Link>
              <Link to="/" className="text-[10px] font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Terms</Link>
              <button
                onClick={scrollToTop}
                className="group flex items-center gap-2 px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-900 transition-all duration-300"
              >
                <span className="text-[10px] font-black text-slate-600 group-hover:text-white uppercase tracking-widest transition-colors">Top</span>
                <ArrowUp size={13} className="text-slate-500 group-hover:text-white group-hover:-translate-y-1 transition-all duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
