import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CURRENT_YEAR = new Date().getFullYear();

/**
 * Contact section with client-side validated message form, quick copy email, phone link, and footer.
 */
export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <section id="contact" className="relative py-24">
        <SectionHeader
          eyebrow="05 // CONTACT"
          title="Let's build something reliable together"
          description="Open to Software Engineering internships, backend development roles, and collaborative AI/full-stack projects."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <SpotlightCard className="p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Direct Email
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="mt-2 flex items-center gap-2.5 text-lg font-semibold text-zinc-100 transition-colors hover:text-sky-300"
              >
                <Mail className="h-5 w-5 text-sky-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-sky-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-sky-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </SpotlightCard>

            <SpotlightCard delay={0.06} className="p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-indigo-400">
                Phone
              </p>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="mt-2 flex items-center gap-2.5 text-lg font-semibold text-zinc-100 transition-colors hover:text-indigo-300"
              >
                <Phone className="h-5 w-5 text-indigo-400" />
                <span>{PERSONAL_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-2 text-xs text-zinc-400">
                Available for internship interviews and technical discussions.
              </p>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <SpotlightCard delay={0.1} className="p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/75 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/75 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900/75 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(56,189,248,0.22)] transition-opacity hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </motion.button>

                {submitted && (
                  <p className="font-mono text-xs text-emerald-300" role="status">
                    Message validated! Thanks for reaching out — I&apos;ll reply soon.
                  </p>
                )}
              </div>
            </form>
          </SpotlightCard>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-zinc-500">
            © {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, TypeScript &amp;
            Tailwind CSS.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </>
  );
}
