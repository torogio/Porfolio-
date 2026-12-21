/**
 * Constantly moving ambient background layer composed from real feathered
 * graphic cutouts extracted directly from the opening MOVIMIENTO video
 * composition:
 *  - Right edge: emerald/teal concentric op-art ripple waves with foil sheen
 *  - Left edge: iridescent deep-cobalt organic coral cluster
 *  - Center-right: sculpted 3D sage-mint multi-ribbon pinwheel swirl
 *  - Upper-left: embossed golden-ochre pleated accordion strata
 *  - Lower-left: secondary counter-rotating sage ribbon swirl
 *
 * Uses compositor-only CSS @keyframes transforms + multiply blending so the
 * tactile photographic textures drift organically at 60fps without hard edges.
 */
export function MovimientoAmbientLayer() {
  return (
    <div
      data-testid="movimiento-ambient-layer"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. RIGHT EDGE — Real Emerald/Teal Concentric Op-Art Ripple Waves */}
      <div className="mov-ambient-wave absolute -right-6 top-[2%] w-[260px] opacity-[0.42] mix-blend-multiply will-change-transform sm:w-[330px] lg:w-[390px]">
        <img
          src="/assets/aistudio/mov_motif_ripples.png"
          alt=""
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* 2. LEFT MARGIN — Real Glossy Cobalt / Indigo Organic Cluster */}
      <div className="mov-ambient-lobe absolute -left-16 top-[16%] w-[260px] opacity-[0.38] mix-blend-multiply will-change-transform sm:-left-12 sm:w-[340px] lg:w-[410px]">
        <img
          src="/assets/aistudio/mov_motif_cobalt.png"
          alt=""
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* 3. MID-RIGHT — Real Sculpted 3D Sage/Mint Ribbon Pinwheel Swirl */}
      <div className="mov-ambient-spin absolute right-[8%] top-[44%] w-[240px] opacity-[0.42] mix-blend-multiply will-change-transform sm:right-[11%] sm:w-[320px] lg:w-[380px]">
        <img
          src="/assets/aistudio/mov_motif_swirl.png"
          alt=""
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* 4. UPPER-LEFT — Real Embossed Golden-Ochre Pleated Fan Strata */}
      <div className="mov-ambient-strata absolute left-[10%] -top-10 w-[260px] opacity-[0.4] mix-blend-multiply will-change-transform sm:w-[340px] lg:w-[400px]">
        <img
          src="/assets/aistudio/mov_motif_gold.png"
          alt=""
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* 5. LOWER-LEFT — Secondary Counter-Rotating Sculpted Sage Swirl */}
      <div className="mov-ambient-spin-reverse absolute -left-8 bottom-[2%] w-[210px] opacity-[0.32] mix-blend-multiply will-change-transform sm:w-[270px] lg:w-[310px]">
        <img
          src="/assets/aistudio/mov_motif_swirl.png"
          alt=""
          decoding="async"
          className="h-auto w-full -scale-x-100 object-contain"
        />
      </div>

      {/* 6. LOWER-RIGHT — Secondary Floating Golden Pleated Accent */}
      <div className="mov-ambient-ridge absolute -bottom-10 right-[16%] w-[220px] opacity-[0.34] mix-blend-multiply will-change-transform sm:w-[290px]">
        <img
          src="/assets/aistudio/mov_motif_gold.png"
          alt=""
          decoding="async"
          className="h-auto w-full rotate-180 object-contain"
        />
      </div>
    </div>
  );
}
