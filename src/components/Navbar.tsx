import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

/**
 * Sticky glassmorphic navigation bar with section links, resume download, and social links.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-800/80 bg-[#09090b]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Monogram / Logo */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight text-zinc-100"
        >
          <span className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 text-sky-400 transition-all duration-200 group-hover:border-sky-400/50 group-hover:shadow-[0_0_18px_rgba(56,189,248,0.22)]">
            {PERSONAL_INFO.monogram}
          </span>
        </a>

        {/* Center Links (Desktop) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900/70 hover:text-zinc-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Resume + Social Icons */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={PERSONAL_INFO.resumePath}
            download="Hirdesh_Singh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3.5 py-1.5 text-sm font-medium text-sky-300 transition-all hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-sky-200 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-sky-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300 lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800/80 pt-3">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Hirdesh_Singh_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3.5 py-2 text-sm font-medium text-sky-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
