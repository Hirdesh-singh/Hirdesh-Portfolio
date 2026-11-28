import { motion } from 'framer-motion';
import { Braces, Cpu, Database, Layout, Server } from 'lucide-react';
import type { ComponentType } from 'react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<SkillCategory['title'], ComponentType<{ className?: string }>> = {
  'Programming Languages': Braces,
  'Backend & Frameworks': Server,
  'AI & Computer Vision': Cpu,
  'Frontend Development': Layout,
  'Databases & Tools': Database,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { badge: string; iconWrap: string; pillHover: string; spotlight: string }
> = {
  sky: {
    badge: 'text-sky-300 border-sky-400/25 bg-sky-400/10',
    iconWrap: 'text-sky-400 border-sky-400/30 bg-sky-400/10',
    pillHover: 'hover:border-sky-400/50 hover:text-sky-200',
    spotlight: 'rgba(56, 189, 248, 0.16)',
  },
  indigo: {
    badge: 'text-indigo-300 border-indigo-400/25 bg-indigo-400/10',
    iconWrap: 'text-indigo-400 border-indigo-400/30 bg-indigo-400/10',
    pillHover: 'hover:border-indigo-400/50 hover:text-indigo-200',
    spotlight: 'rgba(99, 102, 241, 0.16)',
  },
  cyan: {
    badge: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/10',
    iconWrap: 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10',
    pillHover: 'hover:border-cyan-400/50 hover:text-cyan-200',
    spotlight: 'rgba(34, 211, 238, 0.16)',
  },
  violet: {
    badge: 'text-violet-300 border-violet-400/25 bg-violet-400/10',
    iconWrap: 'text-violet-400 border-violet-400/30 bg-violet-400/10',
    pillHover: 'hover:border-violet-400/50 hover:text-violet-200',
    spotlight: 'rgba(139, 92, 246, 0.16)',
  },
  emerald: {
    badge: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
    iconWrap: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
    pillHover: 'hover:border-emerald-400/50 hover:text-emerald-200',
    spotlight: 'rgba(52, 211, 153, 0.15)',
  },
};

/**
 * Categorized technical skills grid with hover micro-animations.
 */
export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <SectionHeader
        eyebrow="02 // TECHNICAL SKILLS"
        title="Full-stack & AI engineering toolkit"
        description="Technologies I use to design clean REST APIs, interactive web frontends, and real-time computer vision systems."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.title] ?? Braces;
          const accent = ACCENT_STYLES[category.accent];
          const spanClass = idx === 4 ? 'md:col-span-2 lg:col-span-1' : '';

          return (
            <SpotlightCard
              key={category.title}
              delay={idx * 0.06}
              spotlightColor={accent.spotlight}
              className={`p-6 ${spanClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                      {category.code}
                    </span>
                    <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    className={`cursor-default rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors ${accent.pillHover}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
