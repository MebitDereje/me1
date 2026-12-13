import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart, Code2, ArrowUp } from 'lucide-react';
import { personalInfo, navLinks, socialLinks } from '../data/portfolioData';

const iconMap = { Github, Linkedin, Twitter, Mail };

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-dark-900 border-t border-dark-700/60 relative overflow-hidden">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-cyan 
                              flex items-center justify-center">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="text-lg font-black gradient-text">Mebit Dereje</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-xs">
              Full Stack Developer crafting elegant, scalable digital experiences. 
              Available for freelance and full-time opportunities.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map(link => {
                const Icon = iconMap[link.icon];
                return Icon ? (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-400
                               hover:text-primary-400 hover:border-primary-500/40 transition-all duration-200
                               hover:-translate-y-0.5"
                  >
                    <Icon size={16} />
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {/* Quick links – split into two columns */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {navLinks.slice(0, 5).map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => document.getElementById(link.href.replace('#',''))?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">More</h4>
            <ul className="space-y-2.5">
              {navLinks.slice(5).map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => document.getElementById(link.href.replace('#',''))?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Contact snippet */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-primary-400 transition-colors break-all">
                  {personalInfo.email}
                </a>
              </li>
              <li>{personalInfo.location}</li>
              <li className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                <span className="text-accent-emerald text-xs">Available for hire</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-dark-700/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-500 flex items-center gap-1.5">
            © {year} Mebit Dereje. Made with
            <Heart size={13} className="text-rose-500 fill-rose-500" />
            and lots of{' '}
            <span className="font-mono text-primary-400">{'</>'}</span>
          </p>

          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-primary-400 transition-colors"
          >
            Back to top
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
