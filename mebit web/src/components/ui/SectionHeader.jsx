import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, highlight, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold
                         bg-primary-500/15 text-primary-400 border border-primary-500/25 mb-4 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="section-title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`section-subtitle mt-4 text-slate-400 text-lg ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
