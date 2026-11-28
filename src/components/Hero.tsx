import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles, Terminal } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: PERSONAL_INFO.githubUrl,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: PERSONAL_INFO.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
    external: false,
  },
];

/**
 * Hero section with dynamic typewriter roles, headline, CTAs, socials, and terminal profile card.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] items-center pt-24 pb-20 sm:pt-28"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Core Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.12)]">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>VIT Bhopal University · B.Tech CSE (2023–2027)</span>
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Hirdesh Singh.
            </span>
          </h1>

          {/* Dynamic Typing Subheading */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 font-mono text-lg font-medium text-sky-300 sm:text-xl">
            <span className="text-zinc-500 select-none">&gt;_</span>
            <Typewriter
              options={{
                strings: PERSONAL_INFO.roles,
                autoStart: true,
                loop: true,
                delay: 48,
                deleteSpeed: 28,
                pauseFor: 1600,
              }}
            />
          </div>

          {/* Intro */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PERSONAL_INFO.intro}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(56,189,248,0.28)] transition-opacity hover:opacity-95"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/75 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:text-sky-200"
            >
              <span>Get in Touch</span>
            </motion.a>
          </div>

          {/* Quick Socials */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Connect:
            </span>
            {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-900/60 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-all hover:border-sky-400/45 hover:text-sky-300"
              >
                <Icon className="h-3.5 w-3.5 text-sky-400" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Developer Terminal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-1 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            {/* Subtle Glowing Rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-sky-400/20 via-transparent to-indigo-500/20 opacity-75"
            />

            <div className="relative rounded-[14px] bg-[#09090d] p-5 sm:p-6">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                  <Terminal className="h-3 w-3 text-sky-400" />
                  <span>hirdesh.profile.json</span>
                </div>
              </div>

              {/* Code Snippet */}
              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-zinc-300 sm:text-[13px]">
                <code>
                  <span className="text-zinc-500">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;engineer&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;Hirdesh Singh&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;education&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;B.Tech CSE @ VIT Bhopal&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;cgpa&quot;</span>:{' '}
                  <span className="text-amber-300">8.54</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;backend&quot;</span>: [
                  <span className="text-emerald-300">&quot;Spring Boot&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;Flask&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;REST APIs&quot;</span>],
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;visionAI&quot;</span>: [
                  <span className="text-emerald-300">&quot;YOLOv8&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;OpenCV&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;GenAI&quot;</span>],
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;dsaSolved&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;250+ (LC &amp; GFG)&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">&quot;status&quot;</span>:{' '}
                  <span className="text-cyan-300">&quot;Open to Internships&quot;</span>
                  {'\n'}
                  <span className="text-zinc-500">{'}'}</span>
                </code>
              </pre>

              {/* Bottom Status Strip */}
              <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  REST APIs &amp; CV Pipelines Ready
                </span>
                <span className="text-zinc-500">v2026.1</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
