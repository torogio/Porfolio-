import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Project, ProjectVideoItem } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import { buildVimeoEmbedUrl } from '../utils/vimeo';

interface EditorialVimeoBlockProps {
  project: Project;
  video: ProjectVideoItem;
  world: ProjectWorldTheme;
  lang: Language;
  /** When true, blends cleanly from a preceding white drawing section (Umbral). When false, floats transparently over the world canvas & ambient motifs (Movimiento). */
  fadeFromWhite?: boolean;
}

/**
 * Reusable editorial Vimeo cinema section with instant click-to-play HD poster
 * facade that transitions into the live Vimeo player with accent color tinting.
 */
export function EditorialVimeoBlock({
  project,
  video,
  world,
  lang,
  fadeFromWhite = false,
}: EditorialVimeoBlockProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section
      data-testid="editorial-vimeo-section"
      aria-label={video.title[lang]}
      style={
        fadeFromWhite
          ? {
              background: `linear-gradient(180deg, #FFFFFF 0%, ${world.bg} 28%, ${world.bg} 100%)`,
            }
          : undefined
      }
      className="relative z-10 pb-10 pt-14 sm:pb-14 sm:pt-20"
    >
      {/* Soft atmospheric halo behind the film frame */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse at 30% 45%, ${world.accent}1C 0%, transparent 58%), radial-gradient(ellipse at 74% 58%, ${world.secondaryAccent}14 0%, transparent 60%)`,
        }}
        className="pointer-events-none absolute inset-x-0 top-16 h-[420px] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p
              style={{ color: world.accentText }}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
            >
              {video.eyebrow[lang]}
            </p>
            <h2
              style={{ color: world.ink }}
              className="mt-2 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl"
            >
              {video.title[lang]}
            </h2>
            {video.description[lang] && (
              <p
                style={{ color: world.muted }}
                className="mt-2.5 max-w-xl text-sm leading-relaxed sm:text-[15px]"
              >
                {video.description[lang]}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em]">
            <span
              style={{
                backgroundColor: 'rgba(255,255,255,0.78)',
                color: world.muted,
              }}
              className="px-3 py-1.5 tabular-nums backdrop-blur-sm"
            >
              {video.durationLabel} · HD {video.aspectRatio}
            </span>
            <a
              href={video.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-color={world.accent}
              style={{ color: world.accentText }}
              className="px-2 py-1.5 font-semibold transition-opacity duration-200 hover:opacity-75"
            >
              VIMEO ↗
            </a>
          </div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 bg-white/85 p-2.5 shadow-[0_32px_90px_-38px_rgba(18,24,38,0.24)] backdrop-blur-sm sm:p-4"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#121417]">
            {isVideoPlaying || !video.posterImage ? (
              <iframe
                src={buildVimeoEmbedUrl(video.vimeoId, {
                  hash: video.vimeoHash,
                  accentHex: world.accent,
                  autoplay: isVideoPlaying,
                })}
                title={`${project.title} — ${video.title[lang]}`}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsVideoPlaying(true)}
                data-cursor-color={world.accent}
                aria-label={
                  lang === 'es'
                    ? `Reproducir video ${video.title.es} (${video.durationLabel})`
                    : `Play video ${video.title.en} (${video.durationLabel})`
                }
                className="group relative block h-full w-full overflow-hidden text-left focus-visible:outline-2"
              >
                <img
                  src={video.posterImage}
                  alt={`${project.title} — ${video.title[lang]}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/32 via-transparent to-black/10 transition-opacity duration-300 group-hover:opacity-80"
                />
                <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span
                    style={{
                      backgroundColor: world.accent,
                      color: world.accentInk,
                    }}
                    className="flex h-16 w-16 items-center justify-center rounded-full shadow-[0_18px_45px_-12px_rgba(20,20,19,0.55)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
                    >
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                  <span className="bg-white/92 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141413] shadow-sm backdrop-blur-sm">
                    {lang === 'es' ? 'REPRODUCIR VIDEO' : 'PLAY FILM'} ·{' '}
                    {video.durationLabel}
                  </span>
                </span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
