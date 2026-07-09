/**
 * HeroBackground
 *
 * Dark corporate navy background with very subtle YOMA blue radial highlights.
 * NO purple, NO neon, NO glassmorphism. Enterprise quality.
 *
 * - Base: #071426 (deep navy)
 * - Primary highlight: YOMA Blue rgba(38,110,182) at very low opacity
 * - Accent: YOMA Orange rgba(241,128,36) at minimal opacity bottom-right
 * - Dot grid: 1px dots, 1.5% opacity — barely visible, adds depth
 */
export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Primary blue radial — top centre, very subtle */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full motion-safe:animate-[heroPulse_15s_ease-in-out_infinite_alternate]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(46,124,246,0.13) 0%, rgba(46,124,246,0.04) 50%, transparent 70%)"
        }}
      />
      {/* Secondary blue — left side */}
      <div
        className="absolute top-1/4 -left-40 w-[500px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(46,124,246,0.07) 0%, transparent 65%)"
        }}
      />
      {/* Orange accent — bottom right, minimal */}
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at bottom right, rgba(247,148,29,0.06) 0%, transparent 60%)"
        }}
      />
      {/* Dot grid — barely visible structural texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(46,124,246,0.18) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.15,
        }}
      />
      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{ background: "linear-gradient(to top, #071426, transparent)" }}
      />
    </div>
  );
}
