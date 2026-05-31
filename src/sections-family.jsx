// Homepage family sections: Meet The Family, Portraits drawn by children, Note from Laura & Alanna

// ---- doodles (self-contained) ----
const StickFigure = ({ size = 130, color = "#2A3A2E", pose = 0, className = "" }) => {
  // a few hand-drawn child-style figures
  const bodies = [
    // arms up, happy
    <g key="0">
      <circle cx="50" cy="26" r="12" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="46" cy="24" r="1.8" fill={color}/><circle cx="54" cy="24" r="1.8" fill={color}/>
      <path d="M45 30 Q50 35 55 30" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 38 V70 M50 46 L36 34 M50 46 L64 34 M50 70 L40 92 M50 70 L60 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    // waving
    <g key="1">
      <circle cx="50" cy="26" r="12" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="46" cy="24" r="1.8" fill={color}/><circle cx="54" cy="24" r="1.8" fill={color}/>
      <path d="M45 30 Q50 34 55 30" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 38 V70 M50 48 L38 54 M50 48 L64 32 M50 70 L41 92 M50 70 L59 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    // arms out
    <g key="2">
      <circle cx="50" cy="26" r="12" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="46" cy="24" r="1.8" fill={color}/><circle cx="54" cy="24" r="1.8" fill={color}/>
      <path d="M44 31 Q50 36 56 31" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 38 V72 M34 52 H66 M50 72 L40 92 M50 72 L60 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    // with curly hair
    <g key="3">
      <circle cx="50" cy="28" r="12" fill="none" stroke={color} strokeWidth="3"/>
      <path d="M39 22 Q41 13 48 17 Q52 11 58 17 Q63 14 61 23" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <circle cx="46" cy="27" r="1.8" fill={color}/><circle cx="54" cy="27" r="1.8" fill={color}/>
      <path d="M45 33 Q50 37 55 33" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 40 V70 M50 50 L37 44 M50 50 L63 44 M50 70 L41 92 M50 70 L59 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      {bodies[pose % bodies.length]}
    </svg>
  );
};

const MiniHeart = ({ size = 34, fill = "#EBA47A", className = "" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
const MiniSun = ({ size = 50, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="12" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1 = 30 + 16*Math.cos(a*Math.PI/180), y1 = 30 + 16*Math.sin(a*Math.PI/180);
      const x2 = 30 + 23*Math.cos(a*Math.PI/180), y2 = 30 + 23*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.5" strokeLinecap="round"/>;
    })}
  </svg>
);
const MiniPin = ({ size = 34, className = "", fill = "#7A9471" }) => (
  <svg viewBox="0 0 32 40" width={size} height={size * 40/32} className={className} aria-hidden="true">
    <path d="M16 4 C24 4 30 10 30 18 C30 28 16 38 16 38 C16 38 2 28 2 18 C2 10 8 4 16 4 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="16" cy="17" r="5" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.4"/>
  </svg>
);
const MiniPencil = ({ size = 56, className = "", color = "#EBA47A" }) => (
  <svg viewBox="0 0 70 20" width={size} height={size * 20/70} className={className} aria-hidden="true">
    <rect x="2" y="6" width="50" height="9" rx="2" fill={color} stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M52 6 L66 10.5 L52 15 Z" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M10 6 V15 M18 6 V15" stroke="#2A3A2E" strokeWidth="1" opacity="0.4"/>
  </svg>
);
const MiniLeaf = ({ size = 30, className = "", fill = "#7A9471" }) => (
  <svg viewBox="0 0 30 30" width={size} height={size} className={className} aria-hidden="true">
    <path d="M5 25 C5 12, 14 4, 26 4 C26 16, 18 25, 5 25 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.4"/>
    <path d="M8 22 L23 8" stroke="#2A3A2E" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
);
const MiniStar = ({ size = 18, className = "", color = "#2A3A2E" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 3 L13.6 10.4 L21 12 L13.6 13.6 L12 21 L10.4 13.6 L3 12 L10.4 10.4 Z" fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
);
const MiniSpark = ({ size = 14, className = "", color = "#2A3A2E" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 4v6M12 14v6M4 12h6M14 12h6" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

// ============ SECTION 1: MEET THE FAMILY ============
const MeetFamily = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* LEFT: sage blob with child illustrations */}
        <div>
          <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-sage/25"></div>
            <div className="absolute inset-6 blob-b bg-sage/40"></div>
            <div className="absolute inset-12 blob-a bg-sage"></div>
            {/* figure with heart */}
            <div className="absolute inset-0 flex items-center justify-center">
              <StickFigure size={170} color="#FAF6F0" pose={0}/>
            </div>
            <MiniHeart className="absolute top-[34%] right-[24%] float-slow" size={40} fill="#F4C9A8"/>
            <div className="absolute top-8 left-10 float-slower"><MiniSun size={64}/></div>
            <div className="absolute bottom-24 right-12"><MiniPin size={40} fill="#F4C9A8"/></div>
            <div className="absolute bottom-8 left-12 rotate-[-10deg]"><MiniPencil size={84} color="#EBA47A"/></div>
            <div className="absolute bottom-12 left-1/3 rotate-[8deg]"><MiniPencil size={70} color="#E8B547"/></div>
            <MiniStar className="absolute top-16 right-16" size={22} color="#FAF6F0"/>
            <MiniSpark className="absolute bottom-1/3 left-10" size={16} color="#FAF6F0"/>
          </div>
        </div>

        {/* RIGHT: copy */}
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Meet The Wendy House Family</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[50px] leading-[1.05]">
            We let the children's drawings <em className="text-sageDeep">do the talking.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            You won't find staff portraits on this page. Instead, we share our team through the eyes of the children themselves, because we believe their drawings say more than any photograph ever could. Their drawings are real, honest, and full of the connection that defines who we are.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ============ SECTION 2: PORTRAITS DRAWN BY CHILDREN ============
const PortraitCardArt = ({ variant }) => {
  // each: a child-drawn figure + decorations, different accent
  const sets = [
    // sage + sun
    <g key="0">
      <StickFigureInline color="#5E7A57" pose={0}/>
      <circle cx="20" cy="20" r="7" fill="none" stroke="#E8B547" strokeWidth="2.2"/>
      <path d="M20 9 V13 M20 27 V31 M9 20 H13 M27 20 H31" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 92 Q 32 86 50 92 T 88 92" stroke="#EBA47A" strokeWidth="2" fill="none"/>
    </g>,
    // peach + heart
    <g key="1">
      <StickFigureInline color="#EBA47A" pose={3}/>
      <path d="M80 24 C76 20 76 15 80 15 C84 15 84 20 80 24 Z" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1.4"/>
      <path d="M12 92 Q 32 86 50 92 T 88 92" stroke="#7A9471" strokeWidth="2" fill="none"/>
    </g>,
    // yellow + leaf
    <g key="2">
      <StickFigureInline color="#C99A1E" pose={2}/>
      <path d="M76 16 C82 12 86 18 82 24 C77 24 74 20 76 16 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.4"/>
      <circle cx="20" cy="22" r="3" fill="#E8B547"/>
      <path d="M12 92 Q 32 86 50 92 T 88 92" stroke="#E8B547" strokeWidth="2" fill="none"/>
    </g>,
    // mixed + dot + spark
    <g key="3">
      <StickFigureInline color="#7A9471" pose={1}/>
      <circle cx="80" cy="22" r="5" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
      <path d="M18 18 v6 M15 21 h6" stroke="#EBA47A" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 92 Q 32 86 50 92 T 88 92" stroke="#C4B8A8" strokeWidth="2" fill="none"/>
    </g>,
  ];
  return <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">{sets[variant]}</svg>;
};
// inline figure used inside portrait svg (shares the 100x100 space, shifted down a touch)
const StickFigureInline = ({ color = "#2A3A2E", pose = 0 }) => {
  const bodies = [
    <g key="0" transform="translate(0,6)">
      <circle cx="50" cy="32" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="45" cy="30" r="1.8" fill={color}/><circle cx="55" cy="30" r="1.8" fill={color}/>
      <path d="M44 37 Q50 42 56 37" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 45 V74 M50 53 L35 41 M50 53 L65 41 M50 74 L39 92 M50 74 L61 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    <g key="1" transform="translate(0,6)">
      <circle cx="50" cy="32" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="45" cy="30" r="1.8" fill={color}/><circle cx="55" cy="30" r="1.8" fill={color}/>
      <path d="M44 37 Q50 41 56 37" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 45 V74 M50 55 L37 61 M50 55 L66 39 M50 74 L40 92 M50 74 L60 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    <g key="2" transform="translate(0,6)">
      <circle cx="50" cy="32" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="45" cy="30" r="1.8" fill={color}/><circle cx="55" cy="30" r="1.8" fill={color}/>
      <path d="M43 38 Q50 43 57 38" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 45 V76 M34 58 H66 M50 76 L39 92 M50 76 L61 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    <g key="3" transform="translate(0,6)">
      <circle cx="50" cy="33" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <path d="M38 27 Q40 17 47 21 Q51 15 58 21 Q63 18 61 28" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <circle cx="45" cy="32" r="1.8" fill={color}/><circle cx="55" cy="32" r="1.8" fill={color}/>
      <path d="M44 38 Q50 42 56 38" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 46 V74 M50 54 L36 48 M50 54 L64 48 M50 74 L40 92 M50 74 L60 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
  ];
  return bodies[pose % bodies.length];
};

const PortraitsDrawn = () => {
  const cards = [
    { caption: "Drawing of Laura, by a 4-year-old in Eagles", v: 0 },
    { caption: "Drawing of Alanna, by a 3-year-old in Eagles", v: 1 },
    { caption: "Drawing of Bumblebees team member, by a 2-year-old", v: 2 },
    { caption: "Drawing of Butterflies team member, by a 1-year-old", v: 3 },
  ];
  const rot = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  return (
    <section className="bg-creamDeep">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-12">
          <span className="font-hand italic text-peachDeep text-[22px]">Through their eyes</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[46px] leading-[1.1]">
            Portraits, <em className="text-sageDeep">drawn by the children.</em>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {cards.map((c, i) => (
            <figure key={i} className={`${rot[i]} hover:rotate-0 transition-transform`}>
              <div className="relative bg-cream rounded-[18px] border border-ink/8 shadow-soft p-5 aspect-square">
                <span className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-wider font-semibold text-ink/40">drawing placeholder</span>
                <div className="absolute inset-4 top-8 rounded-[12px] border border-ink/5"></div>
                <div className="relative h-full flex items-center justify-center pt-2"><PortraitCardArt variant={c.v}/></div>
              </div>
              <figcaption className="mt-4 text-center text-[13px] italic text-ink/65 leading-snug px-1">{c.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center text-[12.5px] italic text-ink/50">
          Frames will be swapped with real children's drawings, with consent.
        </p>
      </div>
    </section>
  );
};

// ============ SECTION 3: A NOTE FROM LAURA & ALANNA ============
const PhotoPlaceholder = ({ label }) => (
  <div className="relative rounded-[28px] border-2 border-dashed border-ink/20 bg-creamDeep/60 aspect-square flex items-center justify-center overflow-hidden">
    <div className="absolute top-4 left-4"><MiniStar size={18} color="#7A9471"/></div>
    <div className="absolute bottom-4 right-4"><MiniSpark size={14} color="#EBA47A"/></div>
    <div className="text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-cream border border-ink/10 flex items-center justify-center">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          <rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="m3 17 5-4 4 3 3-2 6 4"/>
        </svg>
      </div>
      <span className="mt-3 block text-[12px] uppercase tracking-wider font-bold text-ink/45">{label}</span>
    </div>
  </div>
);

const NoteBlock = ({ reverse, photoLabel, eyebrow, name, body, cardTone }) => {
  const cardCls = cardTone === "sage" ? "bg-sage/20 border-cream" : "bg-peach/45 border-cream";
  const accentColor = cardTone === "sage" ? "#F4C9A8" : "#7A9471";
  const card = (
    <div className={`relative rounded-[32px] ${cardCls} border-4 p-7 md:p-10 overflow-hidden`}>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 blob-a opacity-50" style={{ background: accentColor }}></div>
      <div className="relative">
        <span className="inline-block text-[11px] uppercase tracking-wider font-bold text-ink/55 bg-cream/70 rounded-full px-3 py-1">{eyebrow}</span>
        <h3 className="font-display-tight mt-4 text-[30px] md:text-[40px] leading-tight text-ink">{name}</h3>
        <p className="mt-4 text-ink/75 text-[15.5px] md:text-[16px] leading-[1.7]">{body}</p>
      </div>
    </div>
  );
  const photo = <PhotoPlaceholder label={photoLabel}/>;
  return (
    <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-6 md:gap-10 items-center">
      {reverse ? (<>{card}<div>{photo}</div></>) : (<><div>{photo}</div>{card}</>)}
    </div>
  );
};

const NoteFromTeam = () => (
  <section className="bg-cream">
    <div className="max-w-[1100px] mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className="mb-12">
        <span className="font-hand italic text-peachDeep text-[22px]">From the team</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[50px] leading-[1.05]">
          A note from <em className="text-sageDeep">Laura and Alanna.</em>
        </h2>
      </div>
      <div className="space-y-10 md:space-y-14">
        <NoteBlock
          photoLabel="Laura Photo"
          eyebrow="Manager"
          name="Hi, I'm Laura."
          cardTone="peach"
          body="I'm the Manager of The Wendy House. [Personal intro from Laura to follow: her background, why she joined, what she loves about working with families, what parents can expect from her.]"
        />
        <NoteBlock
          reverse
          photoLabel="Alanna Photo"
          eyebrow="Deputy Manager and Child Protection Officer"
          name="Hi, I'm Alanna."
          cardTone="sage"
          body="I'm the Deputy Manager of The Wendy House. [Personal intro from Alanna to follow.]"
        />
      </div>
    </div>
  </section>
);

Object.assign(window, { MeetFamily, PortraitsDrawn, NoteFromTeam });
