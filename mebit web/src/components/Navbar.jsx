import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Github } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('hero');

  // Track scroll for background + active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Find active section
      const sections = navLinks.map(l => l.href.replace('#', ''));
      let current = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (window.scrollY + 100 >= el.offsetTop) current = id;
      }
      setActiveLink(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-dark-900/90 backdrop-blur-xl border-b border-dark-600/50 shadow-2xl shadow-black/20'
            : 'bg-transparent'
          }`}
      >
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <motion.button
              onClick={() => handleNavClick('#hero')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-cyan 
                              flex items-center justify-center shadow-lg shadow-primary-500/25
                              group-hover:shadow-primary-500/50 transition-shadow">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold gradient-text hidden sm:block">Mebit Dereje</span>
            </motion.button>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeLink === link.href.replace('#', '');
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive
                        ? 'text-primary-400'
                        : 'text-slate-400 hover:text-slate-100'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-primary-500/15 rounded-lg border border-primary-500/25"
                        transition={{ type: 'spring', duration: 0.4 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </button>
                );
              })}

              {/* GitHub Profile Button */}
              <a
                href="https://github.com/mebitdereje"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-accent-cyan text-white font-semibold text-sm
                           transition-all duration-300 hover:from-primary-500 hover:to-accent-cyan hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
              >
                <Github size={16} />
                GitHub Profile
              </a>
            </div>

            {/* CTA + Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className="hidden sm:inline-flex btn-primary text-sm py-2.5 px-5"
              >
                Hire Me
              </a>

              <button
                onClick={() => setIsOpen(o => !o)}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-dark-700 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-dark-800 border-l border-dark-600/50 
                         shadow-2xl lg:hidden flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-dark-600/50">
                <span className="font-bold gradient-text text-lg">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-dark-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = activeLink === link.href.replace('#', '');
                  return (
                    <motion.button
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleNavClick(link.href)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                        ${isActive
                          ? 'bg-primary-500/15 text-primary-400 border border-primary-500/25'
                          : 'text-slate-400 hover:text-white hover:bg-dark-700'
                        }`}
                    >
                      {link.label}
                    </motion.button>
                  );
                })}

                {/* GitHub Profile in Mobile */}
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  href="https://github.com/mebitdereje"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-white
                             bg-gradient-to-r from-primary-600 to-accent-cyan
                             hover:from-primary-500 hover:to-accent-cyan transition-all duration-300"
                >
                  <Github size={18} />
                  GitHub Profile
                </motion.a>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-dark-600/50">
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="btn-primary w-full justify-center"
                >
                  Hire Me
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}