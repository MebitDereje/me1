import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Trophy, CheckCircle } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';
import TechBadge from './ui/TechBadge';

function ExperienceCard({ exp, index }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      {/* Timeline line + dot */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10
                         bg-gradient-to-br ${exp.color} shadow-lg`}>
          <Briefcase size={18} className="text-white" />
        </div>
        {index < experiences.length - 1 && (
          <div className="w-0.5 flex-1 mt-2 bg-gradient-to-b from-primary-500/50 to-transparent" />
        )}
      </div>

      {/* Card */}
      <div className="glass-card-hover ml-6 overflow-hidden">
        {/* Header */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="w-full text-left p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r ${exp.color} text-white`}>
                  {exp.type}
                </span>
                <span className="text-xs text-slate-500 font-mono">{exp.duration}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
              <p className="text-primary-400 font-semibold">{exp.company}</p>
            </div>
            <div className="text-slate-400 shrink-0 mt-1">
              {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-primary-400" />
              {exp.period}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-accent-cyan" />
              {exp.location}
            </span>
          </div>
        </button>

        {/* Expandable Body */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 border-t border-dark-600/40 pt-5 space-y-5">
                {/* Description */}
                <p className="text-slate-400 leading-relaxed">{exp.description}</p>

                {/* Responsibilities */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle size={14} className="text-accent-emerald" />
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-primary-400 mt-0.5 shrink-0">▸</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Trophy size={14} className="text-amber-400" />
                    Achievements
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-amber-400 mt-0.5 shrink-0">★</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map(t => <TechBadge key={t} name={t} />)}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-dark-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-violet/5 blur-3xl rounded-full" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Work History"
          title="Professional"
          highlight="Experience"
          subtitle="A timeline of my roles, accomplishments, and the technologies I've worked with."
        />

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
