import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor, Server, Database, Smartphone, Cloud, Code2, Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';

const iconMap = { Monitor, Server, Database, Smartphone, Cloud, Code2, Wrench };

function SkillBar({ name, level, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-300 group-hover:text-primary-300 transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono text-slate-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.3, duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-cyan relative"
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full 
                           bg-white shadow-sm shadow-primary-500/50 -translate-x-0.5" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function CategoryCard({ category, isActive, onClick }) {
  const Icon = iconMap[category.icon] || Code2;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3
        ${isActive
          ? 'bg-primary-500/15 border-primary-500/40 text-primary-300'
          : 'glass-card text-slate-400 hover:text-slate-200 hover:border-dark-500'
        }`}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0
        bg-gradient-to-br ${category.color} bg-opacity-20`}>
        <Icon size={18} className="text-white" />
      </div>
      <div>
        <div className="font-semibold text-sm">{category.label}</div>
        <div className="text-xs text-slate-500">{category.skills.length} technologies</div>
      </div>
    </motion.button>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find(c => c.id === activeId);
  const Icon = iconMap[active.icon] || Code2;

  return (
    <section id="skills" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-500/5 blur-3xl rounded-full -translate-y-1/2" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Technical Stack"
          title="My"
          highlight="Skills"
          subtitle="A curated map of the technologies I use to build production-grade software."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar – categories */}
          <div className="space-y-2.5">
            {skillCategories.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                isActive={cat.id === activeId}
                onClick={() => setActiveId(cat.id)}
              />
            ))}
          </div>

          {/* Main panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="glass-card p-8"
              >
                {/* Panel header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${active.color}`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{active.label}</h3>
                    <p className="text-slate-400 text-sm">{active.skills.length} technologies</p>
                  </div>
                </div>

                {/* Skill bars */}
                <div className="space-y-5">
                  {active.skills.map((skill, i) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.08} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick badge cloud */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-6 glass-card p-6"
            >
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4 font-semibold">
                All Technologies at a Glance
              </p>
              <div className="flex flex-wrap gap-2">
                {skillCategories.flatMap(c => c.skills).map(s => (
                  <motion.span
                    key={s.name}
                    whileHover={{ scale: 1.05 }}
                    className="skill-badge"
                  >
                    {s.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
