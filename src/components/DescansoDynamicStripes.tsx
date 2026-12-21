import type { DescansoStripePalette } from '../utils/descansoStripes';

interface DescansoDynamicStripesProps {
  palette: DescansoStripePalette;
}

/**
 * Full-viewport hand-painted watercolor vertical striped background inspired by
 * board 3.2_Concepto ("Un buen descanso / Un cuarto").
 * Smoothly crossfades colors & stripe rhythm as the user scrolls or interacts
 * with elements on screen.
 */
export function DescansoDynamicStripes({
  palette,
}: DescansoDynamicStripesProps) {
  const isRhythm = palette.patternVariant === 'rhythm';

  return (
    <div
      aria-hidden="true"
      data-testid="descanso-dynamic-stripes"
      data-stripe-mood={palette.id}
      style={{
        backgroundColor: palette.canvasBg,
        transition: 'background-color 900ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Seamless repeating hand-drawn organic watercolor vertical stripes */}
      <svg
        className="h-full w-full opacity-[0.44]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Pattern A: Wide hand-painted watercolor stripes + twin irregular hand-drawn pin-lines (Sky/Terracotta, Butter/Blue, Blush/Blue) */}
          <pattern
            id="descanso-handpainted-dual"
            width="220"
            height="420"
            patternUnits="userSpaceOnUse"
          >
            {/* Wide organic painted band 1 */}
            <path
              d="M24 0 C22 70, 27 145, 23 220 C20 300, 26 365, 24 420 L68 420 C70 355, 65 280, 69 205 C72 130, 66 65, 68 0 Z"
              style={{
                fill: palette.wideStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.88"
            />
            {/* Soft watercolor edge wash 1 */}
            <path
              d="M28 0 C26 110, 31 240, 27 420 L62 420 C64 260, 59 130, 63 0 Z"
              style={{
                fill: palette.softStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.45"
            />

            {/* Hand-drawn delicate pin-line 1 */}
            <path
              d="M84 0 C82 85, 86 175, 83 265 C81 330, 85 380, 84 420"
              fill="none"
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{
                stroke: palette.thinStripe,
                transition: 'stroke 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.72"
            />
            {/* Hand-drawn delicate pin-line 2 */}
            <path
              d="M106 0 C108 95, 103 200, 107 305 C109 355, 105 390, 106 420"
              fill="none"
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{
                stroke: palette.thinStripe,
                transition: 'stroke 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.62"
            />

            {/* Wide organic painted band 2 */}
            <path
              d="M132 0 C135 80, 129 170, 134 255 C137 330, 130 375, 132 420 L178 420 C176 340, 181 245, 177 160 C174 85, 180 40, 178 0 Z"
              style={{
                fill: palette.wideStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.82"
            />

            {/* Hand-drawn delicate pin-line 3 */}
            <path
              d="M198 0 C196 105, 200 220, 197 325 C195 370, 199 398, 198 420"
              fill="none"
              strokeWidth="2.9"
              strokeLinecap="round"
              style={{
                stroke: palette.thinStripe,
                transition: 'stroke 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.68"
            />
          </pattern>

          {/* Pattern B: Rhythmic organic hand-painted medium stripes (Sage Green panel in 3.2_Concepto) */}
          <pattern
            id="descanso-handpainted-rhythm"
            width="180"
            height="420"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M12 0 C10 90, 14 195, 11 300 C9 360, 13 395, 12 420 L34 420 C36 330, 32 215, 35 110 C37 50, 33 20, 34 0 Z"
              style={{
                fill: palette.wideStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.85"
            />
            <path
              d="M56 0 C58 100, 54 210, 57 315 C59 370, 55 400, 56 420 L78 420 C76 320, 80 200, 77 95 C75 45, 79 18, 78 0 Z"
              style={{
                fill: palette.softStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.92"
            />
            <path
              d="M100 0 C98 85, 102 185, 99 295 C97 355, 101 390, 100 420 L122 420 C124 315, 120 205, 123 105 C125 48, 121 16, 122 0 Z"
              style={{
                fill: palette.wideStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.8"
            />
            <path
              d="M144 0 C146 95, 142 205, 145 310 C147 368, 143 396, 144 420 L166 420 C164 325, 168 210, 165 100 C163 44, 167 15, 166 0 Z"
              style={{
                fill: palette.softStripe,
                transition: 'fill 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity="0.88"
            />
          </pattern>
        </defs>

        {/* Crossfade cleanly between dual-rhythm and even-rhythm hand-painted stripes */}
        <rect
          width="100%"
          height="100%"
          fill="url(#descanso-handpainted-dual)"
          style={{
            opacity: isRhythm ? 0 : 1,
            transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <rect
          width="100%"
          height="100%"
          fill="url(#descanso-handpainted-rhythm)"
          style={{
            opacity: isRhythm ? 1 : 0,
            transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </svg>

      {/* Soft sunlit linen veil keeping typography effortlessly legible over the stripes */}
      <div
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(255, 253, 249, 0.54) 0%, rgba(255, 253, 249, 0.24) 68%, rgba(255, 253, 249, 0.08) 100%)',
        }}
        className="absolute inset-0"
      />
    </div>
  );
}
