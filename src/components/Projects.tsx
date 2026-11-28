import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon } from './SocialIcons';
import { SpotlightCard } from './SpotlightCard';

/**
 * Responsive 6-card grid showcasing featured engineering projects with consistent heights.
 */
export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <SectionHeader
        eyebrow="03 // FEATURED PROJECTS"
        title="Systems built from architecture to deployment"
        description="Production-minded applications combining layered backend APIs, role-based web workflows, secure digital systems, and real-time computer vision."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => {
          const isFeatured = Boolean(project.featured);

          return (
            <SpotlightCard
              key={project.id}
              delay={index * 0.06}
              spotlightColor={
                index % 2 === 1 ? 'rgba(99, 102, 241, 0.16)' : 'rgba(56, 189, 248, 0.16)'
              }
              className="flex h-full flex-col p-6"
            >
              <div className="flex h-full flex-col justify-between gap-5">
                {/* Top Content: Badges, Title, Description */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                      {isFeatured ? (
                        <Sparkles className="h-3 w-3 shrink-0" />
                      ) : (
                        <FolderGit2 className="h-3 w-3 shrink-0" />
                      )}
                      {project.subtitle}
                    </span>

                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        LIVE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Anchored Content: Pipeline, Tech Stack, Action Links */}
                <div className="mt-auto flex flex-col gap-5">
                  {/* Architecture Flow Visual */}
                  <div className="rounded-xl border border-zinc-800/80 bg-[#07070a]/90 p-3.5">
                    <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        <Layers className="h-3.5 w-3.5 text-sky-400" />
                        <span>Architecture</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400/70" />
                      </div>
                    </div>

                    <div className="mt-3 space-y-2">
                      {project.architectureSteps.map((step, stepIndex) => (
                        <div key={step} className="flex items-center gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-sky-400/25 bg-sky-400/10 font-mono text-[10px] font-semibold text-sky-300">
                            0{stepIndex + 1}
                          </span>
                          <div className="flex flex-1 items-center justify-between gap-2 rounded-md border border-zinc-800/70 bg-zinc-900/60 px-2.5 py-1.5">
                            <span className="font-mono text-[11px] text-zinc-300">{step}</span>
                            {stepIndex < project.architectureSteps.length - 1 && (
                              <ArrowRight className="h-3 w-3 shrink-0 text-zinc-600" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-zinc-800/80 pt-4">
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_rgba(56,189,248,0.22)] transition-opacity hover:opacity-95"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </motion.a>
                    )}

                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>
                        {project.sourceNote ? `Source (${project.sourceNote})` : 'Source Code'}
                      </span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
