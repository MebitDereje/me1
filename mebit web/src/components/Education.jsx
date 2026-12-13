import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';

function EducationCard({ edu, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      {/* Timeline dot + line */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10
                         bg-gradient-to-br ${edu.color} shadow-lg`}>
          <GraduationCap size={18} className="text-white" />
        </div>
        {index < education.length - 1 && (
          <div className="w-0.5 flex-1 mt-2 bg-gradient-to-b from-primary-500/50 to-transparent" />
        )}
      </div>

      {/* Card */}
      <div className="glass-card-hover ml-6 p-6">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
          <p className={`font-semibold text-transparent bg-clip-text bg-gradient-to-r ${edu.color}`}>
            {edu.institution}
          </p>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-primary-400" />
            {edu.period}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-accent-cyan" />
            {edu.location}
          </span>
          {edu.gpa && (
            <span className="flex items-center gap-1.5">
              <Award size={14} className="text-amber-400" />
              GPA: {edu.gpa}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{edu.description}</p>

        {/* Courses */}
        {edu.courses && edu.courses.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen size={12} /> Key Courses
            </h4>
            <div className="flex flex-wrap gap-2">
              {edu.courses.map(c => (
                <span key={c} className="px-2.5 py-1 rounded-lg text-xs bg-dark-700 border border-dark-600/50 text-slate-400">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        {edu.achievements && edu.achievements.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Award size={12} className="text-amber-400" /> Highlights
            </h4>
            <ul className="space-y-1.5">
              {edu.achievements.map((a, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-400">
                  <span className="text-amber-400 mt-0.5 shrink-0">★</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section-padding bg-dark-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 blur-3xl rounded-full" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Academic Background"
          title="Education &"
          highlight="Certifications"
          subtitle="The formal foundation and self-driven learning that shaped my engineering mindset."
        />

        <div className="max-w-3xl mx-auto">
          {education.map((edu, i) => (
            <EducationCard key={edu.id} edu={edu} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
