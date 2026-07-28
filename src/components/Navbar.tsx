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
    { name: 'Internship', href: '/internship' },
    { name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out px-3 sm:px-8 py-3 sm:py-5',
        isScrolled ? 'py-2 sm:py-3' : 'bg-transparent'
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 rounded-[1.5rem] sm:rounded-[2.5rem] px-4 sm:px-8 py-2 sm:py-3",
        isScrolled ? "glass shadow-[0_20px_60px_rgba(255,107,53,0.1)] border-slate-700/40 bg-slate-900/40" : "bg-transparent border-transparent"
      )}>
        <Link to="/" className="group flex items-center gap-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
              <img src={LOGO_URL} alt="Skyrovix Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col font-outfit leading-none">
              <span className="text-base sm:text-xl font-black tracking-tighter text-orange-400 uppercase">
                SKYROVIX
              </span>
              <span className="hidden sm:block text-[8px] font-black tracking-[0.3em] uppercase text-slate-500 mt-0.5">BUILD THE FUTURE</span>
            </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "nav-link transition-all duration-500",
                  location.pathname === link.href ? "active scale-110" : "opacity-60 hover:opacity-100"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="w-[1px] h-6 bg-slate-700/40 mx-2" />
          
          <Link to="/get-started" className="btn-primary py-3 px-8 text-xs shadow-none hover:shadow-xl">
            Let's Collaborate
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-2xl bg-slate-800/50 text-orange-400 border border-orange-500/40 flex items-center justify-center hover:bg-slate-700/50 transition-all shadow-sm"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="md:hidden absolute top-full left-3 right-3 sm:left-8 sm:right-8 glass p-10 rounded-[3rem] mt-6 border-slate-700/40 shadow-[0_40px_100px_rgba(0,0,0,0.3)] bg-slate-900/50"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-2xl font-black font-outfit transition-all duration-300",
                    location.pathname === link.href ? "text-orange-400 translate-x-4" : "text-slate-400 hover:text-orange-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-[1px] bg-slate-700/40 w-full my-2" />
              <Link 
                to="/get-started" 
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary w-full text-center py-6 text-xl"
              >
                Discuss Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
