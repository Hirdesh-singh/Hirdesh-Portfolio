import { Award, BadgeCheck, Code2, ExternalLink, GraduationCap, HeartHandshake } from 'lucide-react';
import { Component, type ReactNode } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { CERTIFICATIONS, KEY_METRICS, PERSONAL_INFO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon } from './SocialIcons';
import { SpotlightCard } from './SpotlightCard';

interface CalendarBoundaryProps {
  children: ReactNode;
}

interface CalendarBoundaryState {
  hasError: boolean;
}

/**
 * Graceful error boundary around GitHubCalendar in case external API calls fail offline.
 */
class CalendarErrorBoundary extends Component<CalendarBoundaryProps, CalendarBoundaryState> {
  state: CalendarBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CalendarBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 py-8 text-center">
          <GitHubIcon className="h-6 w-6 text-zinc-400" />
          <p className="mt-2 font-mono text-xs text-zinc-400">
            Unable to load live GitHub contribution graph right now.
          </p>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:underline"
          >
            <span>View @{PERSONAL_INFO.githubUsername} on GitHub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}

const METRIC_ICONS = [Code2, GraduationCap, HeartHandshake];

/**
 * Achievements, Key Metrics, GitHub Contributions Calendar, and Certifications section.
 */
export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <SectionHeader
        eyebrow="04 // ACHIEVEMENTS & CERTIFICATIONS"
        title="Consistent practice, academic rigor & credentials"
        description="Verified engineering milestones, daily coding activity, and foundational IT & networking certifications."
      />

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {KEY_METRICS.map((metric, idx) => {
          const Icon = METRIC_ICONS[idx] ?? Award;
          return (
            <SpotlightCard key={metric.value} delay={idx * 0.06} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-100">
                {metric.value}
              </h3>
              <p className="mt-1 text-sm font-medium text-sky-300/90">{metric.label}</p>
              <p className="mt-1 font-mono text-xs text-zinc-400">{metric.detail}</p>
            </SpotlightCard>
          );
        })}
      </div>

      {/* GitHub Contributions Calendar */}
      <SpotlightCard delay={0.14} className="mt-6 p-6 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-sky-400">
              <GitHubIcon className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100">
                GitHub Contributions Calendar
              </h3>
              <p className="font-mono text-xs text-zinc-400">
                @{PERSONAL_INFO.githubUsername}
              </p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
          >
            <span>Profile</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="overflow-x-auto pb-2">
          <CalendarErrorBoundary>
            <div className="min-w-[680px]">
              <GitHubCalendar
                username={PERSONAL_INFO.githubUsername}
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                fontSize={12}
                theme={{
                  dark: ['#18181b', '#0c4a6e', '#0284c7', '#38bdf8', '#818cf8'],
                }}
              />
            </div>
          </CalendarErrorBoundary>
        </div>
      </SpotlightCard>

      {/* Certifications Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <SpotlightCard
            key={cert.title}
            delay={0.18 + idx * 0.06}
            spotlightColor="rgba(99, 102, 241, 0.16)"
            className="p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-indigo-300">
                  <BadgeCheck className="h-3 w-3" />
                  {cert.credentialTag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-zinc-100">{cert.title}</h3>
                <p className="mt-1 font-mono text-xs text-sky-300">Issued by {cert.issuer}</p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/80 text-indigo-400">
                <Award className="h-5 w-5" />
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
              {cert.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-zinc-400">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
