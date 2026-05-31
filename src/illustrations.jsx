// Original illustration components — organic blobs, mascots, hand-drawn doodles.
// All hand-drawn from primitives; no traces of copyrighted artwork.

const Blob = ({ fill = "#7A9471", className = "", style, seed = 0 }) => {
  // a few hand-tweaked blob paths; pick by seed
  const paths = [
    "M60,12 C95,8 132,30 138,68 C144,106 118,142 80,144 C42,146 14,118 12,82 C10,46 25,16 60,12 Z",
    "M70,8 C110,12 142,40 140,80 C138,120 100,148 60,142 C20,136 4,98 12,60 C20,22 30,4 70,8 Z",
    "M50,14 C90,4 138,28 144,70 C150,112 116,148 76,146 C36,144 6,118 8,80 C10,42 10,24 50,14 Z",
    "M64,10 C100,2 140,32 142,72 C144,112 110,146 68,144 C26,142 8,108 10,72 C12,36 28,18 64,10 Z",
  ];
  const d = paths[seed % paths.length];
  return (
    <svg viewBox="0 0 152 152" className={className} style={style} aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  );
};

// Hand-drawn squiggle / dotted divider
const Squiggle = ({ className = "", color = "#2A3A2E", w = 120, h = 18 }) => (
  <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true">
    <path
      d={`M2 ${h/2} Q ${w*0.18} 2, ${w*0.32} ${h/2} T ${w*0.62} ${h/2} T ${w*0.92} ${h/2}`}
      stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"
    />
  </svg>
);

const DottedPath = ({ d, color = "#7A9471", w = 1.8, dash = "1 8", className = "" }) => (
  <svg className={className} aria-hidden="true">
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} fill="none" />
  </svg>
);

// Tiny scatter doodles
const StarDoodle = ({ className = "", color = "#2A3A2E", size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 3 L13.6 10.4 L21 12 L13.6 13.6 L12 21 L10.4 13.6 L3 12 L10.4 10.4 Z"
      fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const SparkDoodle = ({ className = "", color = "#2A3A2E", size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 4v6M12 14v6M4 12h6M14 12h6" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const RainbowDoodle = ({ className = "", size = 60 }) => (
  <svg viewBox="0 0 60 32" width={size} height={size * 32/60} className={className} aria-hidden="true">
    <path d="M4 30 A26 26 0 0 1 56 30" fill="none" stroke="#EBA47A" strokeWidth="3" strokeLinecap="round" />
    <path d="M10 30 A20 20 0 0 1 50 30" fill="none" stroke="#E8B547" strokeWidth="3" strokeLinecap="round" />
    <path d="M16 30 A14 14 0 0 1 44 30" fill="none" stroke="#7A9471" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
const CloudDoodle = ({ className = "", color = "#2A3A2E", size = 60 }) => (
  <svg viewBox="0 0 60 32" width={size} height={size * 32/60} className={className} aria-hidden="true">
    <path d="M10 24 Q4 24 4 18 Q4 12 12 12 Q14 6 22 6 Q30 6 32 12 Q42 10 44 18 Q52 18 52 24 Q52 28 46 28 L14 28 Q10 28 10 24 Z"
      fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const PencilDoodle = ({ className = "", size = 40 }) => (
  <svg viewBox="0 0 60 18" width={size} height={size * 18/60} className={className} aria-hidden="true">
    <path d="M2 9 L46 9" stroke="#2A3A2E" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M46 4 L56 9 L46 14 Z" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M2 4 H8 V14 H2 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.4" />
  </svg>
);
const LeafDoodle = ({ className = "", size = 30, fill = "none", stroke = "#2A3A2E" }) => (
  <svg viewBox="0 0 30 30" width={size} height={size} className={className} aria-hidden="true">
    <path d="M5 25 C5 12, 14 4, 26 4 C26 16, 18 25, 5 25 Z" fill={fill} stroke={stroke} strokeWidth="1.4" />
    <path d="M8 22 L23 8" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const BlockDoodle = ({ size = 36, className = "" }) => (
  <svg viewBox="0 0 36 36" width={size} height={size} className={className} aria-hidden="true">
    <rect x="3" y="3" width="30" height="30" rx="3" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.4"/>
    <text x="18" y="24" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fill="#2A3A2E" fontWeight="700">A</text>
  </svg>
);
const WateringCanDoodle = ({ size = 80, className = "" }) => (
  <svg viewBox="0 0 80 60" width={size} height={size * 60/80} className={className} aria-hidden="true">
    <path d="M14 24 H50 V52 H18 Q14 52 14 48 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M50 30 L70 22 L72 38 L52 44 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M22 24 Q22 16 32 16 Q42 16 42 24" fill="none" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="68" cy="22" r="2" fill="#2A3A2E"/>
    <path d="M14 36 H50" stroke="#2A3A2E" strokeWidth="1.2" opacity="0.4"/>
  </svg>
);
const PaintBrushDoodle = ({ size = 60, className = "" }) => (
  <svg viewBox="0 0 60 24" width={size} height={size * 24/60} className={className} aria-hidden="true">
    <rect x="2" y="9" width="32" height="6" rx="1" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.4"/>
    <rect x="34" y="6" width="10" height="12" rx="1.5" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
    <path d="M44 6 Q56 6 58 12 Q56 18 44 18 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.4"/>
  </svg>
);
const BookDoodle = ({ size = 60, className = "" }) => (
  <svg viewBox="0 0 60 44" width={size} height={size * 44/60} className={className} aria-hidden="true">
    <path d="M30 10 Q18 4 4 8 V40 Q18 36 30 42 Q42 36 56 40 V8 Q42 4 30 10 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M30 10 V42" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M10 14 H24 M10 20 H24 M10 26 H22" stroke="#2A3A2E" strokeWidth="1" opacity="0.5"/>
    <path d="M36 14 H50 M36 20 H50 M36 26 H48" stroke="#2A3A2E" strokeWidth="1" opacity="0.5"/>
  </svg>
);
const TreeDoodle = ({ size = 80, className = "" }) => (
  <svg viewBox="0 0 80 100" width={size} height={size * 100/80} className={className} aria-hidden="true">
    <path d="M40 12 C58 14 72 28 70 46 C76 50 78 60 70 66 C72 76 60 82 50 78 C48 86 32 86 30 78 C20 82 8 76 10 66 C2 60 4 50 10 46 C8 28 22 14 40 12 Z"
      fill="#8FA876" stroke="#2A3A2E" strokeWidth="1.6"/>
    <rect x="36" y="74" width="8" height="22" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.6"/>
  </svg>
);
const PalettteDoodle = ({ size = 56, className = "" }) => (
  <svg viewBox="0 0 56 48" width={size} height={size * 48/56} className={className} aria-hidden="true">
    <path d="M28 4 C44 4 54 16 52 28 C50 36 42 36 38 32 C34 28 28 32 30 38 C32 44 22 46 14 42 C4 38 2 24 8 14 C12 8 18 4 28 4 Z"
      fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="18" cy="16" r="3" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1"/>
    <circle cx="30" cy="12" r="3" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1"/>
    <circle cx="42" cy="18" r="3" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1"/>
    <circle cx="22" cy="28" r="3" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1"/>
  </svg>
);
const BirdDoodle = ({ size = 48, className = "", fill = "#7A9471" }) => (
  <svg viewBox="0 0 60 40" width={size} height={size * 40/60} className={className} aria-hidden="true">
    <path d="M10 28 C8 18 18 10 28 12 C32 6 42 6 46 12 C54 12 56 22 50 26 C52 32 44 36 36 32 C30 36 18 36 14 32 C10 32 8 30 10 28 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="42" cy="16" r="1.4" fill="#2A3A2E"/>
    <path d="M48 18 L56 16" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
    <path d="M22 28 Q26 34 30 28" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const HouseDoodle = ({ size = 28, className = "", color = "#2A3A2E" }) => (
  <svg viewBox="0 0 32 30" width={size} height={size * 30/32} className={className} aria-hidden="true">
    <path d="M4 14 L16 4 L28 14 V26 H4 Z" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M13 26 V18 H19 V26" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M22 7 V11" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

// ANIMAL MASCOTS for room cards (simple geometric silhouettes, original)
const EagleMascot = ({ className = "", size = 120 }) => (
  <svg viewBox="0 0 120 100" width={size} height={size * 100/120} className={className} aria-hidden="true">
    {/* wings */}
    <path d="M10 50 Q30 18 60 36 Q90 18 110 50 Q90 44 78 50 Q90 60 100 76 Q72 64 60 70 Q48 64 20 76 Q30 60 42 50 Q30 44 10 50 Z"
      fill="#2A3A2E" opacity="0.9"/>
    {/* head */}
    <circle cx="60" cy="38" r="10" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M68 40 L78 42 L68 46 Z" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4" strokeLinejoin="round"/>
    <circle cx="62" cy="36" r="1.6" fill="#2A3A2E"/>
  </svg>
);
const BumblebeeMascot = ({ className = "", size = 120 }) => (
  <svg viewBox="0 0 120 100" width={size} height={size * 100/120} className={className} aria-hidden="true">
    {/* body */}
    <ellipse cx="62" cy="58" rx="34" ry="24" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.8"/>
    <path d="M44 38 Q42 80 50 82" stroke="#2A3A2E" strokeWidth="6" fill="none"/>
    <path d="M62 36 Q62 82 62 82" stroke="#2A3A2E" strokeWidth="6" fill="none"/>
    <path d="M80 38 Q82 80 74 82" stroke="#2A3A2E" strokeWidth="6" fill="none"/>
    {/* wings */}
    <ellipse cx="46" cy="40" rx="14" ry="9" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" opacity="0.9"/>
    <ellipse cx="74" cy="40" rx="14" ry="9" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" opacity="0.9"/>
    {/* face */}
    <circle cx="92" cy="58" r="8" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="93" cy="56" r="1.4" fill="#2A3A2E"/>
    <path d="M90 60 Q94 62 96 60" stroke="#2A3A2E" strokeWidth="1.4" fill="none"/>
    {/* antennae */}
    <path d="M88 50 Q86 42 82 40" stroke="#2A3A2E" strokeWidth="1.4" fill="none"/>
    <circle cx="82" cy="40" r="1.6" fill="#2A3A2E"/>
  </svg>
);
const ButterflyMascot = ({ className = "", size = 120 }) => (
  <svg viewBox="0 0 120 100" width={size} height={size * 100/120} className={className} aria-hidden="true">
    {/* wings upper */}
    <path d="M60 50 Q34 20 16 36 Q14 56 38 56 Q44 52 60 50 Z" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M60 50 Q86 20 104 36 Q106 56 82 56 Q76 52 60 50 Z" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    {/* wings lower */}
    <path d="M60 52 Q40 78 28 70 Q26 58 44 58 Q52 56 60 52 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M60 52 Q80 78 92 70 Q94 58 76 58 Q68 56 60 52 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    {/* dots */}
    <circle cx="32" cy="40" r="2" fill="#2A3A2E"/>
    <circle cx="88" cy="40" r="2" fill="#2A3A2E"/>
    {/* body */}
    <ellipse cx="60" cy="56" rx="3" ry="14" fill="#2A3A2E"/>
    <path d="M60 42 Q56 36 52 36 M60 42 Q64 36 68 36" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const OwlMascot = ({ className = "", size = 120 }) => (
  <svg viewBox="0 0 120 100" width={size} height={size * 100/120} className={className} aria-hidden="true">
    {/* body */}
    <path d="M60 16 C84 16 96 36 92 60 C90 78 78 88 60 88 C42 88 30 78 28 60 C24 36 36 16 60 16 Z"
      fill="#F0B89A" stroke="#2A3A2E" strokeWidth="1.8"/>
    {/* belly */}
    <path d="M60 36 C72 36 78 50 76 64 C74 76 68 82 60 82 C52 82 46 76 44 64 C42 50 48 36 60 36 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.4" opacity="0.7"/>
    {/* eyes */}
    <circle cx="48" cy="42" r="9" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="72" cy="42" r="9" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="48" cy="42" r="3.2" fill="#2A3A2E"/>
    <circle cx="72" cy="42" r="3.2" fill="#2A3A2E"/>
    {/* beak */}
    <path d="M56 50 L60 56 L64 50 Z" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4" strokeLinejoin="round"/>
    {/* tufts */}
    <path d="M40 22 L44 30 M76 30 L80 22" stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

// Abstract floral portrait silhouette (for safeguarding section)
const PortraitSilhouette = ({ bg = "#7A9471", className = "" }) => (
  <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
    <defs>
      <clipPath id={"clipP"+bg.replace('#','')}>
        <path d="M20 40 C20 18 50 4 100 4 C150 4 180 18 180 40 V200 C180 220 160 234 130 236 H70 C40 234 20 220 20 200 Z"/>
      </clipPath>
    </defs>
    <rect x="20" y="40" width="160" height="200" fill={bg} clipPath={`url(#clipP${bg.replace('#','')})`}/>
    {/* head silhouette */}
    <ellipse cx="100" cy="120" rx="52" ry="58" fill="#FAF6F0" clipPath={`url(#clipP${bg.replace('#','')})`}/>
    {/* shoulders */}
    <path d="M30 240 C40 200 70 178 100 178 C130 178 160 200 170 240 Z" fill="#FAF6F0" clipPath={`url(#clipP${bg.replace('#','')})`}/>
    {/* florals overlay */}
    <g clipPath={`url(#clipP${bg.replace('#','')})`} opacity="0.85">
      <circle cx="36" cy="64" r="10" fill="#F4C9A8"/>
      <circle cx="36" cy="64" r="3.5" fill="#E8B547"/>
      <circle cx="58" cy="50" r="6" fill="#E8B547"/>
      <circle cx="78" cy="40" r="5" fill="#FAF6F0"/>
      <path d="M22 90 Q32 78 46 86" stroke="#2A3A2E" strokeWidth="1.4" fill="none"/>
      <circle cx="172" cy="78" r="9" fill="#F4C9A8"/>
      <circle cx="172" cy="78" r="3" fill="#E8B547"/>
      <circle cx="156" cy="60" r="5" fill="#FAF6F0"/>
      <path d="M150 200 Q160 180 174 192" stroke="#2A3A2E" strokeWidth="1.4" fill="none"/>
      <circle cx="40" cy="200" r="6" fill="#F4C9A8"/>
      {/* leaves */}
      <path d="M56 70 Q66 64 76 72" stroke="#5E7A57" strokeWidth="2" fill="none"/>
      <path d="M152 86 Q142 80 132 88" stroke="#5E7A57" strokeWidth="2" fill="none"/>
    </g>
    {/* outline */}
    <path d="M20 40 C20 18 50 4 100 4 C150 4 180 18 180 40 V200 C180 220 160 234 130 236 H70 C40 234 20 220 20 200 Z"
      fill="none" stroke="#2A3A2E" strokeWidth="1.8"/>
  </svg>
);

// Settle/Process icons inside blob
const SettleIcon = (p) => (
  <svg viewBox="0 0 60 60" {...p} aria-hidden="true">
    <path d="M30 10 L46 24 V48 H14 V24 Z" fill="none" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M24 48 V36 H36 V48" fill="none" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="30" cy="6" r="2" fill="#2A3A2E"/>
  </svg>
);

Object.assign(window, {
  Blob, Squiggle, DottedPath,
  StarDoodle, SparkDoodle, RainbowDoodle, CloudDoodle, PencilDoodle, LeafDoodle,
  BlockDoodle, WateringCanDoodle, PaintBrushDoodle, BookDoodle, TreeDoodle, PalettteDoodle, BirdDoodle, HouseDoodle,
  EagleMascot, BumblebeeMascot, ButterflyMascot, OwlMascot,
  PortraitSilhouette, SettleIcon,
});
