import { useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import type { Language } from '../data/i18n';
import {
  computeEspadaEvolutionState,
  ESPADA_BG_MOTIFS,
  ESPADA_EVOLUTION_CHAPTERS,
  type EspadaEvolutionPhase,
} from '../utils/espadaData';

interface EspadaPatioBackdropProps {
  lang: Language;
}

/**
 * Scroll-evolving atmospheric backdrop for SIEMPRE QUISE UNA ESPADA:
 * Composed directly from authentic graphic motifs extracted from Tobías's
 * artist book (colored-pencil backyard grass & daisy flower, tiny cobalt cape,
 * hand-drawn medieval helm & radiant sword crests, sculpted palm-spathe
 * crimson tendrils, cobalt botanical wings, and weathered concrete patio wall).
 *
 * Uses GPU-composited opacity & transform motion values (zero 60Hz React
 * re-renders; integer phase state only updates on discrete chapter boundary).
 */
export function EspadaPatioBackdrop({ lang }: EspadaPatioBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [activePhase, setActivePhase] = useState<EspadaEvolutionPhase>(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPhase = computeEspadaEvolutionState(latest).phase;
    setActivePhase((prev) => (prev === nextPhase ? prev : nextPhase));
  });

  const childhoodOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0.35 : computeEspadaEvolutionState(p).childhoodOpacity,
  );
  const childhoodY = useTransform(scrollYProgress, [0, 0.48], [0, -32]);

  const craftOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0.35 : computeEspadaEvolutionState(p).craftOpacity,
  );
  const craftY = useTransform(scrollYProgress, [0.15, 0.85], [24, -18]);

  const patioWallOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0.45 : computeEspadaEvolutionState(p).patioWallOpacity,
  );

  const arsenalOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0.55 : computeEspadaEvolutionState(p).arsenalOpacity,
  );
  const arsenalY = useTransform(scrollYProgress, [0.5, 1], [22, 0]);

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  const chapter = ESPADA_EVOLUTION_CHAPTERS[activePhase];

  return (
    <div
      data-testid="espada-patio-backdrop"
      data-espada-phase={String(activePhase)}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* ===================================================================
          ATMOSPHERE BASE SHIFT
          Phase 0–1: Warm sunlit sketchbook paper with faint green meadow breath
          Phase 2–3: Mineral weathered concrete patio wall + sunlit grass floor
         =================================================================== */}
      <motion.div
        style={{
          opacity: childhoodOpacity,
          background:
            'radial-gradient(ellipse at 20% 10%, rgba(252, 238, 198, 0.34) 0%, transparent 54%), radial-gradient(ellipse at 82% 14%, rgba(196, 222, 244, 0.24) 0%, transparent 48%), linear-gradient(180deg, rgba(246, 240, 231, 0) 68%, rgba(110, 168, 86, 0.14) 100%)',
        }}
        className="absolute inset-0"
      />

      <motion.div
        style={{
          opacity: patioWallOpacity,
          background:
            'linear-gradient(180deg, rgba(220, 217, 211, 0.78) 0%, rgba(229, 226, 220, 0.72) 72%, rgba(132, 166, 76, 0.2) 100%)',
        }}
        className="absolute inset-0"
      />

      {/* Subtle real weathered patio concrete photographic wash fading in smoothly */}
      <motion.div
        style={{ opacity: patioWallOpacity }}
        className="absolute inset-0"
      >
        <img
          src={ESPADA_BG_MOTIFS.patioWall}
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-bottom opacity-[0.11] mix-blend-multiply"
        />
      </motion.div>

      {/* ===================================================================
          LAYER 1 — INFANCIA / EL PATIO IMAGINADO
          Tobías's real colored-pencil backyard grass & daisy flower along the
          horizon, paired with his tiny cobalt toy cape & hand-drawn medieval
          helm & sword shield emblems floating quietly in the outer margins.
         =================================================================== */}
      <motion.div
        style={{ opacity: childhoodOpacity, y: childhoodY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Top-left margin: Hand-drawn medieval blue knight helm shield emblem */}
        <img
          src={ESPADA_BG_MOTIFS.crestHelm}
          alt=""
          decoding="async"
          className="absolute left-3 top-[13%] w-[98px] -rotate-[7deg] opacity-[0.24] mix-blend-multiply sm:left-6 sm:w-[126px] lg:left-10 lg:w-[146px]"
        />

        {/* Mid-left margin: Tiny cobalt-blue childhood cape ("una capa para cuando sea grande") */}
        <img
          src={ESPADA_BG_MOTIFS.tinyCape}
          alt=""
          decoding="async"
          className="absolute left-6 top-[48%] w-[56px] -rotate-[10deg] opacity-[0.3] mix-blend-multiply sm:left-12 sm:w-[70px] lg:left-16 lg:w-[80px]"
        />

        {/* Right margin: Hand-drawn radiant red sword shield emblem */}
        <img
          src={ESPADA_BG_MOTIFS.crestSword}
          alt=""
          decoding="async"
          className="absolute right-3 top-[22%] w-[100px] rotate-[6deg] opacity-[0.24] mix-blend-multiply sm:right-6 sm:w-[128px] lg:right-10 lg:w-[148px]"
        />

        {/* Bottom horizon: Real colored-pencil backyard grass & white/yellow daisy flower spanning smoothly */}
        <div className="absolute inset-x-0 bottom-[-16px] flex items-end overflow-hidden opacity-[0.3] mix-blend-multiply">
          <img
            src={ESPADA_BG_MOTIFS.grassFlower}
            alt=""
            decoding="async"
            className="h-[112px] w-1/2 object-cover object-bottom sm:h-[144px] lg:h-[172px]"
          />
          <img
            src={ESPADA_BG_MOTIFS.grassFlower}
            alt=""
            decoding="async"
            className="h-[112px] w-1/2 -scale-x-100 object-cover object-bottom opacity-85 sm:h-[144px] lg:h-[172px]"
          />
        </div>
      </motion.div>

      {/* ===================================================================
          LAYER 2 — MATERIA Y JUEGO: ORNAMENTOS DE BRÁCTEA DE PALMERA
          Tobías's sculpted palm-spathe + crimson-vein + cobalt-tuft organic
          heraldic tendrils unfurling along both outer margins as the viewer
          enters the floating objects & modular system.
         =================================================================== */}
      <motion.div
        style={{ opacity: craftOpacity, y: craftY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Left sweeping sculpted palm + crimson + cobalt tendril */}
        <img
          src={ESPADA_BG_MOTIFS.tendrilLeft}
          alt=""
          decoding="async"
          className="absolute -left-8 top-[14%] h-[68vh] w-auto max-w-[180px] object-contain opacity-[0.42] mix-blend-multiply sm:-left-4 sm:max-w-[220px] lg:left-2 lg:max-w-[250px]"
        />

        {/* Right sweeping sculpted palm + crimson + cobalt tendril */}
        <img
          src={ESPADA_BG_MOTIFS.tendrilRight}
          alt=""
          decoding="async"
          className="absolute -right-8 top-[12%] h-[68vh] w-auto max-w-[180px] object-contain opacity-[0.42] mix-blend-multiply sm:-right-4 sm:max-w-[220px] lg:right-2 lg:max-w-[250px]"
        />

        {/* Crisp minimal crimson & cobalt editorial tension hairlines */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-[0.26]"
        >
          <line
            x1="44"
            y1="110"
            x2="44"
            y2="790"
            stroke="#B69977"
            strokeWidth="0.9"
            strokeDasharray="3 7"
          />
          <line
            x1="1396"
            y1="110"
            x2="1396"
            y2="790"
            stroke="#B69977"
            strokeWidth="0.9"
            strokeDasharray="3 7"
          />
          <circle cx="44" cy="450" r="3" fill="#D12B2B" />
          <circle cx="1396" cy="450" r="3" fill="#2656B8" />
        </svg>
      </motion.div>

      {/* ===================================================================
          LAYER 3 — ADULTEZ: EL PATIO REAL, EL ARSENAL Y EL LIBRO
          Cobalt sculpted botanical wing crest from the Epilogue + subtle
          mineral wall seams and grounded backyard grass edge.
         =================================================================== */}
      <motion.div
        style={{ opacity: arsenalOpacity, y: arsenalY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Subtle weathered concrete wall architectural seams */}
        <div
          className="absolute inset-0 opacity-[0.24]"
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(84, 80, 74, 0.14) 1px, transparent 1px)',
            backgroundSize: '100% 210px',
          }}
        />

        {/* Upper center whisper of Tobías's Epilogue cobalt botanical wings */}
        <img
          src={ESPADA_BG_MOTIFS.wingBlue}
          alt=""
          decoding="async"
          className="absolute left-1/2 top-[84px] w-[310px] -translate-x-1/2 opacity-[0.26] mix-blend-multiply sm:w-[440px] lg:w-[540px]"
        />

        {/* Left & right subtle vertical heraldic medallions echoing the finished arsenal */}
        <img
          src={ESPADA_BG_MOTIFS.crestSword}
          alt=""
          decoding="async"
          className="absolute left-3 bottom-[14%] w-[96px] -rotate-[5deg] opacity-[0.26] mix-blend-multiply sm:left-7 sm:w-[118px] lg:left-10 lg:w-[132px]"
        />
        <img
          src={ESPADA_BG_MOTIFS.crestHelm}
          alt=""
          decoding="async"
          className="absolute right-3 bottom-[14%] w-[96px] rotate-[5deg] opacity-[0.26] mix-blend-multiply sm:right-7 sm:w-[118px] lg:right-10 lg:w-[132px]"
        />

        {/* Soft sunlit green patio grass edge along the very bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(102, 146, 54, 0.16) 100%)',
          }}
        />
      </motion.div>

      {/* ===================================================================
          QUIET CHAPTER WHISPER INDICATOR (Desktop bottom-right corner)
         =================================================================== */}
      <div className="fixed bottom-4 right-5 z-20 hidden items-center gap-3 border border-[#CFC4B5]/85 bg-[#FFFDF9]/90 px-3 py-1.5 md:flex">
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#9E1F1F] tabular-nums">
          {chapter.code} / 04
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4E4339]">
          {chapter.label[lang]}
        </span>
        <div className="h-[2px] w-14 overflow-hidden bg-[#E2D6C6]">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#D12B2B]"
          />
        </div>
      </div>
    </div>
  );
}
