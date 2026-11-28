import { motion } from 'framer-motion';
import { Award, Compass, GraduationCap, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const DEVELOPER_CARD_FIELDS = [
  {
    icon: GraduationCap,
    label: 'University',
    value: PERSONAL_INFO.university,
  },
  {
    icon: Award,
    label: 'CGPA',
    value: PERSONAL_INFO.cgpa,
  },
  {
    icon: Compass,
    label: 'Focus Areas',
    value: PERSONAL_INFO.focusAreas,
  },
];

/**
 * About section with interactive developer card and engineering philosophy bio.
 */
export function About() {
  return (
    <section id="about" className="relative py-24">
      <SectionHeader
        eyebrow="01 // ABOUT ME"
        title="Engineering with clarity, discipline, and depth"
        description="Bridging reliable backend architectures with practical AI and real-time computer vision."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Card: Interactive Developer Card */}
        <div className="lg:col-span-5">
          <SpotlightCard className="h-full p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-400">
                  <Terminal className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Developer Card
                  </p>
                  <p className="text-sm font-semibold text-zinc-100">{PERSONAL_INFO.name}</p>
                </div>
              </div>
              <span className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                CSE &apos;27
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {DEVELOPER_CARD_FIELDS.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-zinc-800/75 bg-zinc-900/50 p-3.5 transition-colors hover:border-zinc-700/90"
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <Icon className="h-3.5 w-3.5 text-sky-400" />
                    <span>{label}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-zinc-100">{value}</p>
                </div>
              ))}

              {/* Status Badge */}
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300/90">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>Status</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-emerald-200">
                  {PERSONAL_INFO.status}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right Column: Engineering Bio */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-950/55 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7"
        >
          <div className="space-y-5 text-base leading-relaxed text-zinc-300">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>SYSTEMATIC PROBLEM SOLVER</span>
            </div>

            <p>
              I&apos;m a Computer Science undergraduate at{' '}
              <span className="font-medium text-zinc-100">VIT Bhopal University</span> with a
              strong foundation in Data Structures &amp; Algorithms and backend systems. My
              engineering workflow starts with{' '}
              <span className="text-sky-300">systematic debugging habits</span> — isolating root
              causes through structured logging, reproducible edge-case testing, and inspecting
              request/response contracts before touching implementation details.
            </p>

            <p>
              On the backend, I prioritize{' '}
              <span className="text-sky-300">clean REST API design principles</span>: clear
              separation across Controller, Service, and Repository layers, strict payload
              validation, meaningful status codes, and custom exception handling in{' '}
              <span className="font-medium text-zinc-100">Spring Boot</span> and{' '}
              <span className="font-medium text-zinc-100">Flask</span>.
            </p>

            <p>
              Beyond web APIs, I enjoy connecting{' '}
              <span className="text-indigo-300">
                backend microservices with real-time computer vision models
              </span>{' '}
              — turning YOLOv8 and OpenCV inference pipelines into responsive, accessible user
              applications.
            </p>
          </div>

          {/* Engineering Principles Footer Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-zinc-800/80 pt-6 sm:grid-cols-3">
            {[
              { tag: 'LAYERED APIS', text: 'Controller · Service · Repo' },
              { tag: 'DEBUGGING', text: 'Logs · Validation · Contracts' },
              { tag: 'AI PIPELINES', text: 'YOLOv8 · OpenCV · Flask' },
            ].map((item) => (
              <div
                key={item.tag}
                className="rounded-xl border border-zinc-800/70 bg-zinc-900/40 px-3.5 py-2.5"
              >
                <p className="font-mono text-[10px] tracking-wider text-sky-400">{item.tag}</p>
                <p className="mt-0.5 text-xs font-medium text-zinc-300">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
