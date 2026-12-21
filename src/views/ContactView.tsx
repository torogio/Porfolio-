import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { DESIGNER_PROFILE } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import { useBuenosAiresClock } from '../hooks/useBuenosAiresClock';

interface ContactViewProps {
  lang: Language;
}

const SOCIAL_ACCENTS: Record<string, { hoverBg: string; cursor: string }> = {
  Instagram: { hoverBg: 'hover:bg-[#D92B8A]', cursor: '#D92B8A' },
  Behance: { hoverBg: 'hover:bg-[#244CE6]', cursor: '#244CE6' },
  LinkedIn: { hoverBg: 'hover:bg-[#139A63]', cursor: '#139A63' },
};

export function ContactView({ lang }: ContactViewProps) {
  const baTime = useBuenosAiresClock();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang].contact;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = DESIGNER_PROFILE.email;
    let didCopy = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-[1440px] flex-col justify-between px-5 sm:px-8 lg:px-10"
    >
      {/* Top Typographic Headline */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#D92B8A]">
          {copy.kicker}
        </p>
        <h1 className="mt-3 font-display text-[clamp(3.15rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.025em] text-[#141413]">
          {copy.headline}
          <span aria-hidden="true" className="text-[#E6392E]">
            !
          </span>
        </h1>
      </section>

      {/* Middle: Direct Interactive Email + Copy Action + Oversized Socials */}
      <section className="border-t border-[#E0D9CC]">
        {/* Direct Email Row */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E0D9CC] py-6 sm:py-8 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#244CE6]">
              {copy.directEmail}
            </span>
            <div className="mt-1.5">
              <a
                href={`mailto:${DESIGNER_PROFILE.email}`}
                data-cursor-color="#244CE6"
                className="block break-all font-display text-[clamp(1.75rem,3.4vw,3rem)] font-bold tracking-tight text-[#141413] transition-colors duration-150 hover:text-[#244CE6]"
              >
                {DESIGNER_PROFILE.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor-color={copied ? '#139A63' : '#244CE6'}
              className={`min-h-[44px] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-all duration-150 ${
                copied
                  ? 'bg-[#139A63] text-[#FFFFFF] scale-[1.02]'
                  : 'bg-[#244CE6] text-[#FFFFFF] hover:-translate-y-0.5 hover:bg-[#E6392E]'
              }`}
            >
              {copied ? copy.copiedEmail : copy.copyEmail}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? copy.copiedSr : ''}
            </span>
          </div>
        </div>

        {/* Social Platform Oversized Links with Vivid Color Blooms on Hover */}
        <ul className="divide-y divide-[#E0D9CC] border-b border-[#E0D9CC]">
          {DESIGNER_PROFILE.socials.map((social) => {
            const accent = SOCIAL_ACCENTS[social.label] ?? {
              hoverBg: 'hover:bg-[#141413]',
              cursor: '#141413',
            };
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-color={accent.cursor}
                  className={`group flex items-center justify-between gap-4 py-5 transition-all duration-200 hover:text-[#FFFFFF] sm:px-3 sm:py-6 ${accent.hoverBg}`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-display text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold uppercase leading-none tracking-tight text-[#141413] transition-colors group-hover:text-[#FFFFFF]">
                      {social.label}
                    </span>
                    <span className="font-mono text-xs text-[#57534C] transition-colors group-hover:text-[#FAF7F0]/90">
                      {social.handle}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl text-[#141413] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[#F4B41A] sm:text-4xl"
                  >
                    ↗
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Minimal Contact Footer Note */}
      <footer className="flex flex-col justify-between gap-3 py-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C] sm:flex-row sm:items-center">
        <p className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E6392E]" />
            <span className="h-2 w-2 rounded-full bg-[#F4B41A]" />
            <span className="h-2 w-2 rounded-full bg-[#244CE6]" />
          </span>
          <span>{copy.copyright}</span>
        </p>
        <p className="tabular-nums">
          {copy.localTimeLabel} /{' '}
          <span className="font-semibold text-[#244CE6]">{baTime}</span> (GMT-3)
        </p>
      </footer>
    </motion.div>
  );
}
