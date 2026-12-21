import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface MovimientoFluidStatementProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
}

/**
 * Compact, fluid editorial statement for MOVIMIENTO.
 * Replaces stiff rectangular text boxes with sweeping organic ribbons and
 * free-form translucent chromatic forms echoing the project's kinetic language.
 */
export function MovimientoFluidStatement({
  project,
  world,
  lang,
}: MovimientoFluidStatementProps) {
  const prefersReducedMotion = useReducedMotion();
  const copy = UI_COPY[lang].detail;

  return (
    <section
      data-testid="movimiento-fluid-statement"
      aria-label={copy.manifestoLabel}
      className="relative mx-auto max-w-[1220px] py-4 sm:py-8"
    >
      {/* Subtle sweeping fluid graphic ribbon running behind the concise statement */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 280"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-6 top-1/2 -z-10 h-[250px] w-[calc(100%+3rem)] -translate-y-1/2 opacity-55"
      >
        <defs>
          <linearGradient id="mov-fluid-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0E8F7B" stopOpacity="0.05" />
            <stop offset="32%" stopColor="#0E8F7B" stopOpacity="0.26" />
            <stop offset="68%" stopColor="#C99614" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1F4BD8" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path
          d="M-20 175 C 210 38, 430 242, 690 124 C 895 32, 1055 182, 1220 96"
          stroke="url(#mov-fluid-ribbon)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M-20 198 C 220 72, 445 256, 705 144 C 910 56, 1065 198, 1220 118"
          stroke="url(#mov-fluid-ribbon)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Short, Poetic Manifesto — Free-floating, Zero Box */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            01 · {copy.manifestoLabel}
          </p>
          <p
            style={{ color: world.ink }}
            className="mt-4 font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-medium leading-[1.24] tracking-[-0.015em]"
          >
            {project.manifesto}
          </p>
          <p
            style={{ color: world.muted }}
            className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em]"
          >
            {project.location} · {project.year}
          </p>
        </motion.div>

        {/* Right: Two Overlapping Fluid Organic Graphic Forms (No Rigid Boxes) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6"
        >
          {/* Organic Form A — Materials */}
          <div
            style={{
              borderRadius: '54% 46% 60% 40% / 42% 54% 46% 58%',
              background:
                'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.84) 0%, rgba(217,240,231,0.72) 100%)',
            }}
            className="px-7 py-8 shadow-[0_24px_60px_-34px_rgba(14,143,123,0.28)] backdrop-blur-md sm:px-8 sm:py-9"
          >
            <h2
              style={{ color: world.accentText }}
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {copy.materialsLabel}
            </h2>
            <p
              style={{ color: world.ink }}
              className="mt-2.5 text-sm leading-[1.68]"
            >
              {project.materials.join(' · ')}
            </p>
          </div>

          {/* Organic Form B — Techniques (offset organically) */}
          <div
            style={{
              borderRadius: '44% 56% 42% 58% / 56% 44% 56% 44%',
              background:
                'radial-gradient(circle at 72% 30%, rgba(255,255,255,0.84) 0%, rgba(246,236,204,0.72) 100%)',
            }}
            className="px-7 py-8 shadow-[0_24px_60px_-34px_rgba(201,150,20,0.24)] backdrop-blur-md sm:mt-8 sm:px-8 sm:py-9"
          >
            <h2
              style={{ color: world.secondaryAccent }}
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {copy.techniquesLabel}
            </h2>
            <p
              style={{ color: world.ink }}
              className="mt-2.5 text-sm leading-[1.68]"
            >
              {project.techniques.join(' · ')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
