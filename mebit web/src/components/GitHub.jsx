import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, Code2, Users, GitPullRequest, AlertCircle } from 'lucide-react';
import { githubData } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';
import AnimatedCounter from './ui/AnimatedCounter';

/* Contribution grid simulation */
function ContributionGrid() {
  // Generate a visually appealing fake contribution grid
  const weeks = 52;
  const days = 7;
  const levels = [0, 0, 0, 1, 1, 2, 2, 3, 4]; // weighted toward low

  const getColor = (level) => {
    const colors = [
      'bg-dark-700 border-dark-600/40',
      'bg-primary-900/60 border-primary-800/40',
      'bg-primary-700/60 border-primary-600/40',
      'bg-primary-500/80 border-primary-400/40',
      'bg-primary-400 border-primary-300/40',
    ];
    return colors[level] || colors[0];
  };

  const grid = Array.from({ length: weeks }, (_, wi) =>
    Array.from({ length: days }, (_, di) => {
      // Simulate realistic contribution patterns
      const seed = (wi * 7 + di + 13) % 17;
      let level = levels[seed % levels.length];
      // Boost weekdays
      if (di >= 1 && di <= 5 && Math.random() > 0.3) level = Math.min(level + 1, 4);
      return level;
    })
  );

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {grid.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <div
                key={di}
                className={`w-3 h-3 rounded-sm border ${getColor(level)} transition-colors`}
                title={`Level ${level}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 mt-2 justify-end text-xs text-slate-500">
        <span>Less</span>
        {[0,1,2,3,4].map(l => (
          <div key={l} className={`w-3 h-3 rounded-sm border ${
            ['bg-dark-700 border-dark-600/40','bg-primary-900/60 border-primary-800/40',
             'bg-primary-700/60 border-primary-600/40','bg-primary-500/80 border-primary-400/40',
             'bg-primary-400 border-primary-300/40'][l]}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

function LanguageBar() {
  return (
    <div>
      <div className="h-3 rounded-full overflow-hidden flex gap-0.5 mb-3">
        {githubData.topLanguages.map(lang => (
          <div
            key={lang.name}
            style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
            className="rounded-sm transition-all"
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {githubData.topLanguages.map(lang => (
          <div key={lang.name} className="flex items-center gap-1.5 text-sm">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
            <span className="text-slate-300 font-medium">{lang.name}</span>
            <span className="text-slate-500">{lang.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo, index }) {
  return (
    <motion.a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card-hover p-5 group flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-primary-400 shrink-0" />
          <span className="font-semibold text-primary-300 group-hover:text-primary-200 transition-colors font-mono text-sm">
            {repo.name}
          </span>
        </div>
        <ExternalLink size={14} className="text-slate-500 group-hover:text-primary-400 transition-colors shrink-0" />
      </div>

      <p className="text-slate-400 text-sm leading-relaxed flex-1">{repo.description}</p>

      <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-dark-600/40">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: repo.langColor }} />
          {repo.language}
        </span>
        <span className="flex items-center gap-1">
          <Star size={12} className="text-amber-400" /> {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={12} className="text-slate-400" /> {repo.forks}
        </span>
      </div>
    </motion.a>
  );
}

const statItems = [
  { label: 'Public Repos',    key: 'publicRepos',    icon: Code2,         color: 'text-primary-400' },
  { label: 'Followers',       key: 'followers',       icon: Users,         color: 'text-accent-cyan' },
  { label: 'Total Commits',   key: 'commits',         icon: GitPullRequest, color: 'text-accent-emerald' },
  { label: 'Total Stars',     key: 'stars',           icon: Star,          color: 'text-amber-400' },
  { label: 'Pull Requests',   key: 'prs',             icon: GitPullRequest, color: 'text-violet-400' },
  { label: 'Issues Opened',   key: 'issues',          icon: AlertCircle,   color: 'text-rose-400' },
];

export default function GitHub() {
  return (
    <section id="github" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-500/5 blur-3xl rounded-full -translate-y-1/2" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Open Source"
          title="GitHub"
          highlight="Profile"
          subtitle="My open-source activity, featured repositories, and coding statistics."
        />

        {/* Profile banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-cyan 
                          flex items-center justify-center shadow-lg shadow-primary-500/25 shrink-0">
            <Github size={32} className="text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-1">@{githubData.username}</h3>
            <p className="text-slate-400 text-sm mb-3">{githubData.bio}</p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-400">
              <span>{githubData.stats.publicRepos} repositories</span>
              <span>·</span>
              <span>{githubData.stats.followers} followers</span>
              <span>·</span>
              <span>{githubData.stats.following} following</span>
            </div>
          </div>
          <a
            href={githubData.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <Github size={18} />
            View Profile
          </a>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statItems.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-4 text-center"
            >
              <s.icon size={18} className={`${s.color} mx-auto mb-2`} />
              <div className={`text-2xl font-black ${s.color} mb-0.5`}>
                {typeof githubData.stats[s.key] === 'number'
                  ? <AnimatedCounter end={githubData.stats[s.key]} />
                  : githubData.stats[s.key]}
              </div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 mb-8"
        >
          <h3 className="font-semibold text-white mb-1">Contribution Activity</h3>
          <p className="text-slate-500 text-sm mb-5">{githubData.stats.contributions} contributions in the last year</p>
          <ContributionGrid />
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 mb-8"
        >
          <h3 className="font-semibold text-white mb-4">Most Used Languages</h3>
          <LanguageBar />
        </motion.div>

        {/* Featured repos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold text-white mb-5">Featured Repositories</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {githubData.featuredRepos.map((repo, i) => (
              <RepoCard key={repo.name} repo={repo} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
