import { motion } from 'framer-motion';
import { Heart, Target, Zap, Users, Coffee, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';
import AnimatedCounter from './ui/AnimatedCounter';

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    color: 'text-primary-400',
    bg: 'bg-primary-500/10 border-primary-500/20',
    desc: 'I write readable, maintainable code that teammates love to work with.',
  },
  {
    icon: Zap,
    title: 'Performance',
    color: 'text-accent-cyan',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
    desc: 'Speed matters. I obsess over load times, bundle sizes, and efficient algorithms.',
  },
  {
    icon: Heart,
    title: 'User-First',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20',
    desc: 'Great software solves real problems. I keep the end user at the centre of every decision.',
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    color: 'text-accent-emerald',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    desc: 'Focused on delivering measurable outcomes, not just shipping features.',
  },
  {
    icon: Users,
    title: 'Team Player',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    desc: 'Collaboration and knowledge sharing make teams — and products — stronger.',
  },
  {
    icon: Coffee,
    title: 'Continuous Learner',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    desc: 'The tech landscape never stops evolving, and neither do I.',
  },
];

const stats = [
  { label: 'Years Experience', value: 5,    suffix: '+' },
  { label: 'Projects Shipped', value: 20,   suffix: '+' },
  { label: 'Happy Clients',    value: 15,   suffix: '+' },
  { label: 'GitHub Stars',     value: 512,  suffix: '+' },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-dark-800 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-cyan/5 blur-3xl rounded-full" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Who I Am"
          title="About"
          highlight="Me"
          subtitle="A glimpse into my journey, values, and what drives me to build great software."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-5 text-slate-300 leading-relaxed">
              {personalInfo.about.split('\n\n').map((para, i) => (
                <p key={i} className={`text-base sm:text-lg ${i === 0 ? 'text-slate-200 font-medium' : 'text-slate-400'}`}>
                  {para}
                </p>
              ))}
            </div>

            {/* Meta tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                '📍 Addis Ababa, Ethiopia',
                '🌍 Open to Remote Work',
                '💼 Available for Hire',
                '🎓 BSc. Software Engineering',
              ].map(tag => (
                <span key={tag} className="px-3 py-1.5 rounded-lg glass-card text-sm text-slate-300 border-dark-500/40">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right – Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="glass-card p-6 text-center glow-purple group hover:glow-cyan transition-all duration-500"
              >
                <div className="text-4xl font-black gradient-text mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl font-bold text-white">What I Stand For</h3>
          <p className="text-slate-400 mt-2">The principles that guide my work every day.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card-hover p-6 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${v.bg}`}>
                <v.icon size={22} className={v.color} />
              </div>
              <h4 className="font-bold text-white mb-2 text-lg">{v.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
