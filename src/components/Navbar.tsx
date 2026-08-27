import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { LOGO_URL } from '../constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-3 left-3 right-3 sm:left-6 sm:right-6 z-50 transition-all duration-500">
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur-2xl border border-slate-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.05)] rounded-full px-4 sm:px-6 py-2 sm:py-2.5 transition-all duration-500",
          isScrolled && "shadow-[0_15px_45px_rgba(37,99,235,0.1)] border-blue-200/80 bg-white/95"
        )}
      >
        {/* Brand Logo */}
        <Link to="/" onClick={handleNavClick} className="group flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-slate-200/90 shadow-sm flex items-center justify-center bg-black shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105">
            <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col font-outfit leading-none">
            <span className="text-sm sm:text-lg font-black tracking-tight text-slate-900 uppercase">
              SKYROVIX
            </span>
            <span className="hidden sm:block text-[8px] font-black tracking-[0.25em] uppercase text-blue-600 mt-0.5">
              BUILD THE FUTURE
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <div className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={handleNavClick}
                className={cn(
                  "text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 py-1",
                  location.pathname === link.href 
                    ? "text-blue-600 scale-105" 
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="w-[1px] h-5 bg-slate-200/90 mx-1" />
          
          <Link 
            to="/get-started" 
            onClick={handleNavClick}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-black text-xs px-5 py-2.5 rounded-full shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/35 hover:scale-105 active:scale-95 transition-all"
          >
            Let's Collaborate
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center hover:bg-slate-200 transition-all shadow-xs"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.3, ease: "circOut" }}
            className="md:hidden absolute top-full left-0 right-0 max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-2xl p-6 rounded-3xl border border-slate-200 shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={handleNavClick}
                  className={cn(
                    "text-lg font-black font-outfit transition-all duration-300",
                    location.pathname === link.href ? "text-blue-600 translate-x-2" : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-[1px] bg-slate-200 w-full my-1" />
              <Link 
                to="/get-started" 
                onClick={handleNavClick}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-center py-3.5 rounded-full text-sm shadow-md"
              >
                Let's Collaborate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
