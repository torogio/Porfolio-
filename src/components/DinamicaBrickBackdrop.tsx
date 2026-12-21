import { DINAMICA_BRICK_BG } from '../utils/dinamicaData';

/**
 * Opening fluted terracotta hollow-brick backdrop scoped exclusively to the
 * Hero + Manifesto introduction of Project 00-6 DINÁMICA CONSTRUCTIVA.
 * Dissolves smoothly at its lower edge into the clean luminous studio canvas
 * (#FAF4EE) for the singular sculptures, plan view, body gallery, and 3D book.
 */
export function DinamicaBrickBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="dinamica-brick-backdrop"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#9E4A24]"
    >
      {/* Full-bleed fluted hollow-brick texture spanning only the opening */}
      <div
        style={{
          backgroundImage: `url(${DINAMICA_BRICK_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        }}
        className="absolute inset-0 scale-[1.02]"
      />

      {/* Warm subtle depth glaze so the hero & manifesto card read crisply */}
      <div
        style={{
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(44, 18, 8, 0.06) 0%, rgba(38, 14, 6, 0.2) 66%, rgba(28, 10, 4, 0.36) 100%)',
        }}
        className="absolute inset-0"
      />

      {/* Smooth feathered dissolve from terracotta brick into the luminous studio paper canvas */}
      <div
        style={{
          background:
            'linear-gradient(180deg, rgba(250, 244, 238, 0) 0%, rgba(250, 244, 238, 0.22) 34%, rgba(250, 244, 238, 0.78) 72%, #FAF4EE 100%)',
        }}
        className="absolute inset-x-0 bottom-0 h-56 sm:h-72"
      />
    </div>
  );
}
