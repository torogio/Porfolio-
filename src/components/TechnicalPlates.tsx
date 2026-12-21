import { motion } from 'motion/react';
import type { Project, TechnicalSketchVariant } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface PlateProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
}

function FrontBackFlatPaths({
  variant,
  world,
}: {
  variant: TechnicalSketchVariant;
  world: ProjectWorldTheme;
}) {
  const ink = world.ink;
  const muted = world.muted;
  const fill = world.sketchFill;
  const accent = world.accentText;
  const shadeOpacity = world.isDark ? 0.14 : 0.07;

  switch (variant) {
    case 'umbral':
      return (
        <>
          {/* FRENTE - Abrigo Estrato Asimétrico */}
          <g transform="translate(80, 56)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M95,18 L112,8 L148,8 L165,18 L184,30 L214,225 L192,230 L174,116 L174,342 L86,342 L86,116 L68,230 L46,225 L76,30 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <path d="M108,8 L100,44 L130,52 L160,44 L152,8" strokeWidth="1.4" />
            <path d="M104,28 L138,142 L152,342" strokeWidth="1.4" />
            <path d="M156,28 L124,132 L118,248 L86,288" strokeWidth="1.2" />
            <path
              d="M104,28 L138,142 L124,132 L156,28 Z"
              fill={ink}
              fillOpacity={shadeOpacity}
              stroke="none"
            />
            <path
              d="M102,32 L134,142 L148,340"
              stroke={accent}
              strokeDasharray="3 3"
              strokeWidth="1.05"
            />
            <path
              d="M86,192 L114,210 L114,280"
              stroke={accent}
              strokeDasharray="3 3"
              strokeWidth="1.05"
            />
            <line x1="50" y1="205" x2="71" y2="210" strokeWidth="1.1" />
            <line x1="210" y1="205" x2="189" y2="210" strokeWidth="1.1" />
            <line
              x1="130"
              y1="-8"
              x2="130"
              y2="358"
              stroke={accent}
              strokeOpacity="0.45"
              strokeDasharray="6 4"
              strokeWidth="0.85"
            />
            <text
              x="130"
              y="378"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              FRENTE — ESC 1:10
            </text>
          </g>

          {/* ESPALDA - Abrigo Estrato */}
          <g transform="translate(420, 56)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M95,18 L112,8 L148,8 L165,18 L184,30 L214,225 L192,230 L174,116 L174,342 L86,342 L86,116 L68,230 L46,225 L76,30 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <path d="M78,76 L182,76" strokeWidth="1.1" />
            <path d="M130,8 L130,275" strokeWidth="1.1" />
            <path d="M130,275 L130,342" stroke={accent} strokeDasharray="4 3" strokeWidth="1.15" />
            <path d="M104,76 L98,342" strokeWidth="0.95" strokeDasharray="3 3" />
            <path d="M156,76 L162,342" strokeWidth="0.95" strokeDasharray="3 3" />
            <path d="M110,18 Q130,28 150,18" strokeWidth="1.1" />
            <line x1="50" y1="205" x2="71" y2="210" strokeWidth="1.1" />
            <line x1="210" y1="205" x2="189" y2="210" strokeWidth="1.1" />
            <text
              x="130"
              y="378"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              ESPALDA — ESC 1:10
            </text>
          </g>
        </>
      );

    case 'tension':
      return (
        <>
          {/* FRENTE - Tensión Textil */}
          <g transform="translate(80, 56)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M98,28 L162,28 L170,136 L178,312 L82,312 L90,136 Z"
              strokeWidth="1.1"
              strokeDasharray="4 3"
              fill={ink}
              fillOpacity={shadeOpacity * 0.7}
            />
            <path
              d="M68,42 L106,18 L154,18 L192,42 L176,120 L212,262 L162,334 L130,290 L98,334 L48,262 L84,120 Z"
              strokeWidth="1.45"
              fill={fill}
              fillOpacity="0.82"
            />
            <path
              d="M104,48 L154,140 M110,48 L162,130 M116,48 L170,120 M122,48 L176,110 M128,48 L180,100"
              stroke={accent}
              strokeWidth="0.95"
            />
            <path
              d="M126,158 L178,244 L152,258 L118,162 Z"
              fill={accent}
              fillOpacity="0.1"
              strokeWidth="1.2"
            />
            <path
              d="M124,160 L166,250 M122,162 L158,254 M126,158 L172,247"
              stroke={accent}
              strokeWidth="0.85"
            />
            <line
              x1="130"
              y1="-8"
              x2="130"
              y2="358"
              stroke={accent}
              strokeOpacity="0.4"
              strokeDasharray="6 4"
              strokeWidth="0.8"
            />
            <text
              x="130"
              y="378"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              FRENTE — CAPAS TRANSLÚCIDAS
            </text>
          </g>

          {/* ESPALDA - Tensión Textil */}
          <g transform="translate(420, 56)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M98,28 L162,28 L170,136 L178,312 L82,312 L90,136 Z"
              strokeWidth="1.1"
              strokeDasharray="4 3"
              fill={ink}
              fillOpacity={shadeOpacity * 0.7}
            />
            <path
              d="M68,42 L106,18 L154,18 L192,42 L176,120 L206,274 L130,322 L54,274 L84,120 Z"
              strokeWidth="1.45"
              fill={fill}
              fillOpacity="0.82"
            />
            <path d="M72,58 L130,96 L188,58" stroke={accent} strokeWidth="1.2" />
            <line x1="130" y1="18" x2="130" y2="176" strokeWidth="1.1" />
            <path d="M90,148 L170,148" strokeDasharray="3 3" strokeWidth="0.9" />
            <text
              x="130"
              y="378"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              ESPALDA — ANCLAJE INTERNO
            </text>
          </g>
        </>
      );

    case 'cuerpo':
      return (
        <>
          {/* FRENTE - Chaqueta Boxy + Pantalón Tablas */}
          <g transform="translate(80, 44)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M108,14 L152,14 L156,28 L184,36 L204,158 L182,162 L172,88 L172,164 L88,164 L88,88 L78,162 L56,158 L76,36 L104,28 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <path
              d="M130,14 L152,14 L156,28 L184,36 L172,88 L172,164 L130,164 Z"
              fill={ink}
              fillOpacity={shadeOpacity * 1.2}
              stroke="none"
            />
            <line x1="130" y1="14" x2="130" y2="164" strokeWidth="1.5" />
            <line
              x1="134"
              y1="14"
              x2="134"
              y2="164"
              stroke={accent}
              strokeDasharray="2 2"
              strokeWidth="1.1"
            />
            <line x1="88" y1="62" x2="172" y2="62" strokeWidth="1.1" />
            <line x1="88" y1="148" x2="172" y2="148" strokeWidth="1.1" />
            <path
              d="M90,180 L170,180 L186,356 L142,356 L130,248 L118,356 L74,356 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <line x1="108" y1="180" x2="96" y2="356" strokeWidth="1.05" />
            <line
              x1="118"
              y1="180"
              x2="112"
              y2="356"
              stroke={accent}
              strokeDasharray="3 3"
              strokeWidth="0.95"
            />
            <line x1="152" y1="180" x2="164" y2="356" strokeWidth="1.05" />
            <line
              x1="142"
              y1="180"
              x2="148"
              y2="356"
              stroke={accent}
              strokeDasharray="3 3"
              strokeWidth="0.95"
            />
            <line x1="130" y1="180" x2="130" y2="232" strokeWidth="1.2" />
            <text
              x="130"
              y="388"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              FRENTE — CONJUNTO DENIM + GABARDINA
            </text>
          </g>

          {/* ESPALDA - Chaqueta + Pantalón */}
          <g transform="translate(420, 44)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M108,14 L152,14 L156,28 L184,36 L204,158 L182,162 L172,88 L172,164 L88,164 L88,88 L78,162 L56,158 L76,36 L104,28 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <line x1="78" y1="58" x2="182" y2="58" strokeWidth="1.1" />
            <line x1="106" y1="58" x2="106" y2="164" strokeWidth="1" />
            <line x1="154" y1="58" x2="154" y2="164" strokeWidth="1" />
            <line x1="88" y1="148" x2="172" y2="148" strokeWidth="1.1" />
            <path
              d="M90,180 L170,180 L186,356 L142,356 L130,248 L118,356 L74,356 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <line x1="130" y1="180" x2="130" y2="248" strokeWidth="1.1" />
            <rect x="100" y="206" width="22" height="5" strokeWidth="1" />
            <rect x="138" y="206" width="22" height="5" strokeWidth="1" />
            <text
              x="130"
              y="388"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              ESPALDA — BLOQUES DE DESCARTE
            </text>
          </g>
        </>
      );

    case 'membrana':
      return (
        <>
          {/* ELEVACIÓN EN SUSPENSIÓN */}
          <g transform="translate(80, 44)" stroke={ink} fill="none" strokeLinecap="square">
            <line x1="20" y1="0" x2="88" y2="210" stroke={accent} strokeWidth="1.1" />
            <line x1="72" y1="0" x2="108" y2="74" stroke={accent} strokeWidth="1.1" />
            <line x1="188" y1="0" x2="152" y2="74" stroke={accent} strokeWidth="1.1" />
            <line x1="240" y1="0" x2="172" y2="210" stroke={accent} strokeWidth="1.1" />
            <path
              d="M108,74 L130,86 L152,74 L178,124 L196,214 L164,314 L130,296 L96,326 L64,224 L84,126 Z"
              strokeWidth="1.5"
              fill={fill}
            />
            <path d="M112,76 L154,286" strokeWidth="5" stroke={ink} strokeOpacity="0.14" />
            <path d="M148,76 L92,244" strokeWidth="5" stroke={ink} strokeOpacity="0.14" />
            <path d="M84,170 L176,170" strokeWidth="4" stroke={ink} strokeOpacity="0.14" />
            {[
              [108, 74],
              [152, 74],
              [88, 210],
              [172, 210],
              [78, 152],
              [182, 152],
              [96, 266],
              [164, 266],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.5"
                fill={fill}
                stroke={accent}
                strokeWidth="1.6"
              />
            ))}
            <text
              x="130"
              y="384"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              ALZADO EN SUSPENSIÓN — 4 TENSORES
            </text>
          </g>

          {/* DESPLIEGUE PLANO MODULAR */}
          <g transform="translate(420, 44)" stroke={ink} fill="none" strokeLinecap="square">
            <rect x="44" y="42" width="172" height="270" strokeWidth="1.4" fill={fill} />
            <line x1="130" y1="42" x2="130" y2="312" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="44" y1="132" x2="216" y2="132" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="44" y1="222" x2="216" y2="222" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="44" y1="42" x2="130" y2="132" strokeWidth="0.9" />
            <line x1="216" y1="42" x2="130" y2="132" strokeWidth="0.9" />
            <path d="M110,132 L130,104 L150,132" stroke={accent} strokeWidth="1.7" />
            {[64, 108, 152, 196].map((x) => (
              <g key={x}>
                <circle cx={x} cy="56" r="3" stroke={accent} strokeWidth="1.3" />
                <circle cx={x} cy="298" r="3" stroke={accent} strokeWidth="1.3" />
              </g>
            ))}
            <text
              x="130"
              y="384"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              DESPLIEGUE PLANO — 24 OJALES
            </text>
          </g>
        </>
      );

    case 'pliegue':
      return (
        <>
          {/* FRENTE - Capa Origami + Chaleco */}
          <g transform="translate(80, 48)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M108,18 L152,18 L194,48 L224,296 L186,342 L166,220 L94,220 L74,342 L36,296 L66,48 Z"
              strokeWidth="1.6"
              fill={fill}
            />
            <path
              d="M108,18 L152,18 L166,58 L178,194 L82,194 L94,58 Z"
              strokeWidth="1.8"
              fill={world.surfaceAlt}
            />
            <line x1="130" y1="18" x2="130" y2="194" stroke={accent} strokeWidth="2" />
            <path d="M98,58 L112,126 L94,194" strokeWidth="1.15" />
            <path d="M114,42 L120,126 L112,194" strokeWidth="1.15" />
            <path d="M162,58 L148,126 L166,194" strokeWidth="1.15" />
            <path d="M146,42 L140,126 L148,194" strokeWidth="1.15" />
            <line x1="88" y1="126" x2="172" y2="126" stroke={accent} strokeWidth="1.3" />
            <path d="M66,48 L108,28 M194,48 L152,28" stroke={accent} strokeWidth="2" />
            <text
              x="130"
              y="382"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              FRENTE — RIBETE BIES 12MM
            </text>
          </g>

          {/* ESPALDA - Capa Origami */}
          <g transform="translate(420, 48)" stroke={ink} fill="none" strokeLinecap="square">
            <path
              d="M108,18 L152,18 L194,48 L224,296 L176,342 L130,322 L84,342 L36,296 L66,48 Z"
              strokeWidth="1.6"
              fill={fill}
            />
            <line x1="130" y1="18" x2="130" y2="322" stroke={accent} strokeWidth="1.25" />
            <path d="M108,28 L84,342" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M152,28 L176,342" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M76,72 L130,118 L184,72" strokeWidth="1.4" />
            <text
              x="130"
              y="382"
              textAnchor="middle"
              fill={muted}
              stroke="none"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              ESPALDA — CONTINUIDAD CERO DESPERDICIO
            </text>
          </g>
        </>
      );
  }
}

export function TechnicalGeometralPlate({ project, world, lang }: PlateProps) {
  const copy = UI_COPY[lang].detail;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: world.surface,
        borderColor: world.hairline,
      }}
      className="mx-auto max-w-[1260px] overflow-hidden border shadow-[0_24px_60px_-34px_rgba(20,20,19,0.2)]"
    >
      <div
        style={{
          borderColor: world.hairline,
          color: world.muted,
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] sm:px-8"
      >
        <span className="flex items-center gap-3">
          <span style={{ color: world.accentText }} className="font-semibold">
            03
          </span>
          <span>{project.sketchTitle}</span>
        </span>
        <span>{project.sketchScale}</span>
      </div>

      <div className="overflow-x-auto px-5 py-10 sm:px-8 lg:px-10">
        <svg
          viewBox="0 0 760 470"
          className="mx-auto h-auto w-full max-w-[860px]"
          role="img"
          aria-label={`${project.sketchTitle} — Geometral técnico frente y espalda`}
        >
          {/* Subtle architectural blueprint grid natively toned to this project's world */}
          <defs>
            <pattern
              id={`grid-${project.id}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke={world.ink}
                strokeOpacity={0.055}
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="760"
            height="470"
            fill={`url(#grid-${project.id})`}
          />

          {/* Corner registration marks */}
          <g stroke={world.accentText} strokeOpacity="0.6" strokeWidth="1">
            <path d="M16,28 L16,16 L28,16" fill="none" />
            <path d="M744,28 L744,16 L732,16" fill="none" />
            <path d="M16,442 L16,454 L28,454" fill="none" />
            <path d="M744,442 L744,454 L732,454" fill="none" />
          </g>

          {/* Vertical grainline indicator */}
          <g
            transform="translate(380, 145)"
            stroke={world.accentText}
            strokeOpacity="0.65"
            fill="none"
          >
            <line x1="0" y1="0" x2="0" y2="170" strokeWidth="0.95" />
            <path d="M-4,8 L0,0 L4,8" strokeWidth="0.95" />
            <path d="M-4,162 L0,170 L4,162" strokeWidth="0.95" />
            <text
              x="0"
              y="-12"
              textAnchor="middle"
              fill={world.accentText}
              stroke="none"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
            >
              {copy.grainlineLabel}
            </text>
          </g>

          <FrontBackFlatPaths variant={project.sketchVariant} world={world} />
        </svg>
      </div>

      {/* Measurements seam strip */}
      <figcaption
        style={{ borderColor: world.hairline }}
        className="border-t"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {project.measurements.map((item, idx) => (
            <div
              key={item.label}
              style={{ borderColor: world.hairline }}
              className={`px-5 py-4 sm:px-8 ${
                idx % 2 === 0 ? 'border-r' : ''
              } ${idx < 2 ? 'border-b sm:border-b-0' : ''} ${
                idx === 1 ? 'sm:border-r' : ''
              } ${idx === 2 ? 'sm:border-r' : ''}`}
            >
              <div
                style={{ color: world.muted }}
                className="font-mono text-[10px] tracking-wider"
              >
                {item.label}
              </div>
              <div
                style={{ color: world.ink }}
                className="mt-1 font-mono text-sm font-medium tabular-nums"
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </figcaption>
    </motion.figure>
  );
}

export function FigurinEditorialPlate({ project, world, lang }: PlateProps) {
  const copy = UI_COPY[lang].detail;
  const fillOpacity = 0.08;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto grid max-w-[1260px] grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
    >
      {/* Left: Floating Editorial Croquis / Figurín silhouette study */}
      <motion.div
        initial={{ opacity: 0, x: -24, rotate: -0.8 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundColor: world.surface,
          borderColor: world.hairline,
        }}
        className="border px-5 py-8 shadow-[0_20px_50px_-30px_rgba(20,20,19,0.18)] sm:px-8 lg:col-span-7 lg:px-10 lg:py-12"
      >
        <div
          style={{ color: world.muted }}
          className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          <span className="flex items-center gap-3">
            <span style={{ color: world.accentText }} className="font-semibold">
              04
            </span>
            <span>{copy.figurinPlateLabel}</span>
          </span>
          <span>
            {project.index} / {copy.proportionLabel}
          </span>
        </div>

        <svg
          viewBox="0 0 420 520"
          className="mx-auto h-auto w-full max-w-[380px]"
          role="img"
          aria-label={`${project.figurinTitle} — Ilustración de figurín y silueta`}
        >
          {/* 9-head proportion horizontal guide hairlines */}
          {[40, 92, 144, 196, 248, 300, 352, 404, 456].map((y, idx) => (
            <g key={y}>
              <line
                x1="28"
                y1={y}
                x2="392"
                y2={y}
                stroke={world.ink}
                strokeOpacity={0.1}
                strokeWidth="0.75"
              />
              <text
                x="14"
                y={y + 3}
                fill={world.muted}
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {idx + 1}
              </text>
            </g>
          ))}

          {/* Plumb balance line in world accent */}
          <line
            x1="210"
            y1="24"
            x2="210"
            y2="492"
            stroke={world.accentText}
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="0.95"
          />

          {/* Minimalist editorial fashion croquis ink linework */}
          <g
            stroke={world.ink}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse cx="210" cy="64" rx="14" ry="20" strokeWidth="1.2" />
            <line x1="205" y1="84" x2="203" y2="104" strokeWidth="1.1" />
            <line x1="215" y1="84" x2="217" y2="104" strokeWidth="1.1" />

            {project.sketchVariant === 'umbral' && (
              <>
                <path
                  d="M174,104 L210,94 L246,104 L268,244 L250,248 L242,162 L248,378 L174,378 L180,162 L162,256 L146,250 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity}
                  strokeWidth="1.6"
                />
                <path
                  d="M188,104 L232,208 L224,378"
                  stroke={world.accentText}
                  strokeWidth="1.4"
                />
                <path d="M234,104 L196,192 L176,348" strokeWidth="1.2" />
              </>
            )}

            {project.sketchVariant === 'tension' && (
              <>
                <path
                  d="M158,116 L196,98 L226,98 L264,116 L244,186 L278,342 L212,388 L148,334 L178,186 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity * 0.75}
                  strokeWidth="1.4"
                />
                <path
                  d="M186,112 L236,194 M192,110 L242,188 M198,108 L248,182 M204,106 L254,176"
                  stroke={world.accentText}
                  strokeWidth="0.95"
                />
                <path
                  d="M206,204 L248,298 L224,312 L198,210 Z"
                  fill={world.accentText}
                  fillOpacity="0.14"
                  strokeWidth="1.2"
                />
              </>
            )}

            {project.sketchVariant === 'cuerpo' && (
              <>
                <path
                  d="M168,106 L252,106 L264,218 L246,220 L240,152 L240,214 L180,214 L180,152 L174,220 L156,218 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity * 1.1}
                  strokeWidth="1.6"
                />
                <path
                  d="M182,218 L238,218 L256,426 L216,426 L210,296 L204,426 L164,426 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity * 0.5}
                  strokeWidth="1.5"
                />
                <line
                  x1="196"
                  y1="218"
                  x2="184"
                  y2="426"
                  stroke={world.accentText}
                  strokeWidth="1.05"
                />
                <line
                  x1="224"
                  y1="218"
                  x2="236"
                  y2="426"
                  stroke={world.accentText}
                  strokeWidth="1.05"
                />
              </>
            )}

            {project.sketchVariant === 'membrana' && (
              <>
                <line
                  x1="112"
                  y1="24"
                  x2="184"
                  y2="108"
                  stroke={world.accentText}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
                <line
                  x1="308"
                  y1="24"
                  x2="236"
                  y2="108"
                  stroke={world.accentText}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
                <path
                  d="M184,108 L210,120 L236,108 L266,184 L254,352 L212,374 L164,360 L152,190 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity * 0.8}
                  strokeWidth="1.5"
                />
                <path
                  d="M186,112 L236,340 M234,112 L172,276"
                  strokeWidth="3.5"
                  strokeOpacity="0.18"
                />
                <circle cx="184" cy="108" r="3" stroke={world.accentText} />
                <circle cx="236" cy="108" r="3" stroke={world.accentText} />
                <circle cx="164" cy="240" r="3" stroke={world.accentText} />
                <circle cx="256" cy="240" r="3" stroke={world.accentText} />
              </>
            )}

            {project.sketchVariant === 'pliegue' && (
              <>
                <path
                  d="M192,102 L228,102 L276,128 L298,386 L252,424 L236,240 L184,240 L168,424 L122,386 L144,128 Z"
                  fill={world.ink}
                  fillOpacity={fillOpacity * 0.75}
                  strokeWidth="1.6"
                />
                <path
                  d="M192,102 L228,102 L244,234 L176,234 Z"
                  fill={world.accentText}
                  fillOpacity="0.1"
                  strokeWidth="1.6"
                />
                <line
                  x1="210"
                  y1="102"
                  x2="210"
                  y2="234"
                  stroke={world.accentText}
                  strokeWidth="2"
                />
                <line
                  x1="184"
                  y1="176"
                  x2="236"
                  y2="176"
                  stroke={world.accentText}
                  strokeWidth="1.25"
                />
              </>
            )}

            {/* Editorial elongated fashion legs & minimalist footwear */}
            <path
              d="M194,378 L190,466 L180,476 L198,476 L202,462 L205,378"
              strokeWidth="1.2"
            />
            <path
              d="M226,378 L230,466 L242,476 L222,476 L218,462 L215,378"
              strokeWidth="1.2"
            />
          </g>
        </svg>
      </motion.div>

      {/* Right: Offset Textile Swatch Card & Construction Note */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.78, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundColor: world.surface,
          borderColor: world.hairline,
        }}
        className="flex flex-col justify-between border px-5 py-8 shadow-[0_20px_50px_-30px_rgba(20,20,19,0.16)] sm:px-8 lg:col-span-5 lg:mt-14 lg:px-10 lg:py-12"
      >
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
          >
            {project.figurinTitle}
          </p>
          <p
            style={{ color: world.ink }}
            className="mt-4 text-[15px] leading-[1.75]"
          >
            {project.figurinNote}
          </p>

          <div
            style={{ borderColor: world.hairline }}
            className="mt-8 border-t pt-6"
          >
            <h3
              style={{ color: world.muted }}
              className="font-mono text-[11px] uppercase tracking-[0.08em]"
            >
              {copy.swatchHeading}
            </h3>
            <ul
              style={{ borderColor: world.hairline }}
              className="mt-4 border-y"
            >
              {project.swatches.map((swatch, index) => (
                <li
                  key={swatch.code}
                  style={
                    index > 0 ? { borderTopColor: world.hairline } : undefined
                  }
                  className={`flex items-center gap-4 py-4 transition-transform duration-200 hover:translate-x-1 ${
                    index > 0 ? 'border-t' : ''
                  }`}
                >
                  <span
                    className="h-10 w-10 shrink-0 border"
                    style={{
                      backgroundColor: swatch.hex,
                      borderColor: world.hairline,
                    }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        style={{ color: world.ink }}
                        className="truncate text-sm font-medium"
                      >
                        {swatch.name}
                      </span>
                      <span
                        style={{ color: world.accentText }}
                        className="shrink-0 font-mono text-[11px]"
                      >
                        {swatch.code}
                      </span>
                    </div>
                    <p
                      style={{ color: world.muted }}
                      className="mt-0.5 text-xs"
                    >
                      {swatch.composition}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{ borderColor: world.hairline }}
          className="mt-8 border-t pt-5"
        >
          <p
            style={{ color: world.muted }}
            className="font-mono text-[11px] leading-relaxed"
          >
            {project.credits}
          </p>
        </div>
      </motion.div>
    </motion.figure>
  );
}
