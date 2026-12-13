import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Star, GitFork, Layers, Globe, Smartphone } from 'lucide-react';
import { projects } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';
import TechBadge from './ui/TechBadge';

const categories = ['All', 'Web App', 'Mobile App'];

function ProjectCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="glass-card group overflow-hidden hover:border-primary-500/30 transition-all duration-300
                 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-500/10"
    >
      {/* Project Image / Gradient Placeholder */}
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.color}`}>
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-30">
            <div className="grid grid-cols-3 gap-2 p-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-6 bg-white/20 rounded" />
              ))}
            </div>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-dark-900/70 opacity-0 group-hover:opacity-100 transition-opacity
                        duration-300 flex items-center justify-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="p-3 rounded-full bg-dark-800/90 text-white hover:bg-primary-500 transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-3 rounded-full bg-dark-800/90 text-white hover:bg-accent-cyan transition-colors"
              aria-label="Live Demo"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold
            ${project.status === 'Live'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/30'
              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
            {project.status}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 rounded-full text-xs bg-dark-900/60 text-slate-300 border border-dark-600/50 flex items-center gap-1">
            {project.category === 'Mobile App' ? <Smartphone size={10} /> : <Globe size={10} />}
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-white text-lg leading-tight group-hover:text-primary-300 transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
            <Star size={12} className="text-amber-400" />
            {project.stars}
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map(t => <TechBadge key={t} name={t} small />)}
          {project.tags.length > 4 && (
            <span className="px-2 py-0.5 rounded-full text-xs text-slate-500 bg-dark-700 border border-dark-600">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-3 pt-3 border-t border-dark-600/40">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-primary-400 transition-colors"
          >
            <Github size={13} /> Source Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-accent-cyan transition-colors"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-cyan/5 blur-3xl rounded-full" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world applications built with modern technologies. Click a card to explore."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all duration-200
                ${filter === cat
                  ? 'bg-primary-500/15 text-primary-400 border-primary-500/40'
                  : 'glass-card text-slate-400 hover:text-slate-200 hover:border-dark-500'
                }`}
            >
              {cat === 'All' && <Layers size={13} className="inline mr-1.5 -mt-0.5" />}
              {cat}
              <span className="ml-1.5 text-xs text-slate-500">
                ({cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length})
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <p className="text-slate-400 mb-4">Want to see more? Check out all my work on GitHub.</p>
          <a
            href="https://github.com/mebitdereje"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <Github size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
