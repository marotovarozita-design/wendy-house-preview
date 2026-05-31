// Cloud / wave dividers between sections
//
// Shape rules:
// - Path lives entirely inside the viewBox (no peaks at y<=0, no valleys clipped at y>=H).
// - The fill rectangle below the curve is at least 60% of the viewBox so a thin
//   rendered band can never crop the curve away.
// - preserveAspectRatio="none" — the SVG stretches to the parent's width/height.

const CloudDivider = ({ flip = false, fill = "#FAF6F0", bg = "transparent", className = "" }) => (
  <div className={className} style={{ background: bg, lineHeight: 0, transform: flip ? "scaleY(-1)" : "none" }}>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block w-full h-[56px] md:h-[80px]">
      {/* Big rounded cloud humps. Peaks sit at y≈40, valleys at y≈90, base flat at y=120. */}
      <path
        d="M0 90
           C 80 90, 120 50, 200 50
           C 280 50, 320 95, 400 90
           C 480 85, 520 45, 600 50
           C 680 55, 720 95, 800 90
           C 880 85, 920 45, 1000 50
           C 1080 55, 1120 95, 1200 90
           C 1280 85, 1320 50, 1400 55
           C 1430 57, 1440 60, 1440 60
           V 120 H 0 Z"
        fill={fill}
      />
    </svg>
  </div>
);

const WaveDivider = ({ flip = false, fill = "#FAF6F0", className = "" }) => (
  <div className={className} style={{ lineHeight: 0, transform: flip ? "scaleY(-1)" : "none" }}>
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block w-full h-[44px] md:h-[60px]">
      {/* Soft single wave. Peak y≈30, trough y≈70, base flat at y=100. */}
      <path
        d="M0 60
           C 240 30, 480 30, 720 60
           C 960 90, 1200 90, 1440 60
           V 100 H 0 Z"
        fill={fill}
      />
    </svg>
  </div>
);

Object.assign(window, { CloudDivider, WaveDivider });
