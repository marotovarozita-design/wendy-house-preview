// The Wendy House Family — staff page (no staff photos)

const FamilyHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">The Wendy House Family</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">The Wendy House Family</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[860px]">
        Wonderful humans, <em className="text-sageDeep">doing meaningful work.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        Our team is wonderfully diverse, bringing together experienced senior practitioners and enthusiastic modern apprentices. Each one plays a special role in your child's journey, often becoming one of their very first trusted friends.
      </p>
    </div>
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-40 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

// Tiny doodle helpers used on this page
const CrayonDoodle = ({ size = 80, color = "#EBA47A" }) => (
  <svg viewBox="0 0 80 24" width={size} height={size * 24/80} aria-hidden="true">
    <rect x="2" y="6" width="60" height="12" rx="2" fill={color} stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M62 6 L76 12 L62 18 Z" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M10 6 V18 M18 6 V18 M26 6 V18" stroke="#2A3A2E" strokeWidth="1" opacity="0.4"/>
  </svg>
);
const ChildDrawingDoodle = ({ size = 100, className = "" }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
    {/* sun */}
    <circle cx="22" cy="22" r="8" fill="none" stroke="#E8B547" strokeWidth="2.4"/>
    <path d="M22 8 V14 M22 30 V36 M8 22 H14 M30 22 H36 M12 12 L16 16 M28 28 L32 32 M12 32 L16 28 M28 16 L32 12" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
    {/* figure */}
    <circle cx="60" cy="44" r="10" fill="none" stroke="#7A9471" strokeWidth="2.4"/>
    <path d="M60 54 V78 M50 64 H70 M60 78 L50 92 M60 78 L70 92" stroke="#7A9471" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
    <circle cx="56" cy="42" r="1.4" fill="#7A9471"/>
    <circle cx="64" cy="42" r="1.4" fill="#7A9471"/>
    <path d="M56 48 Q60 51 64 48" stroke="#7A9471" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
    {/* heart */}
    <path d="M82 70 C76 64 76 58 82 58 C88 58 88 64 82 70 Z" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1.4"/>
    {/* squiggle ground */}
    <path d="M6 96 Q 26 90 46 96 T 96 96" stroke="#5E7A57" strokeWidth="2" fill="none"/>
  </svg>
);
const FamilyHeartDoodle = ({ size = 50, fill = "#EBA47A" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const NoPhotosSection = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <div className="relative w-full max-w-[460px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-sage/25"></div>
            <div className="absolute inset-8 blob-a bg-sage/60"></div>
            <div className="absolute top-12 left-10 float-slower"><ChildDrawingDoodle size={150}/></div>
            <div className="absolute bottom-12 right-8 float-slow rotate-[-8deg]"><CrayonDoodle size={120} color="#EBA47A"/></div>
            <div className="absolute bottom-28 left-12 rotate-[6deg]"><CrayonDoodle size={100} color="#E8B547"/></div>
            <div className="absolute top-20 right-12"><FamilyHeartDoodle size={48}/></div>
            <StarDoodle className="absolute bottom-6 left-1/3" size={20} color="#FAF6F0"/>
            <SparkDoodle className="absolute top-6 right-1/3" size={16} color="#FAF6F0"/>
          </div>
        </div>
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">A Different Approach</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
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

// Hand-drawn squiggle inside drawing frame — a different one each time
const FrameSquiggle = ({ variant = 0 }) => {
  const variants = [
    // a tall figure with hair
    <g key="a">
      <circle cx="50" cy="34" r="14" fill="none" stroke="#7A9471" strokeWidth="2.4"/>
      <path d="M40 24 Q44 18 50 20 Q56 18 60 24" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <path d="M50 48 V78 M36 60 H64 M50 78 L40 92 M50 78 L60 92" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <circle cx="46" cy="32" r="1.4" fill="#7A9471"/><circle cx="54" cy="32" r="1.4" fill="#7A9471"/>
      <path d="M46 38 Q50 42 54 38" stroke="#7A9471" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <path d="M14 92 Q 32 86 50 92 T 88 92" stroke="#EBA47A" strokeWidth="2" fill="none"/>
      <circle cx="22" cy="20" r="6" fill="none" stroke="#E8B547" strokeWidth="2"/>
    </g>,
    // figure with curly hair + heart
    <g key="b">
      <circle cx="50" cy="36" r="14" fill="none" stroke="#EBA47A" strokeWidth="2.4"/>
      <path d="M40 26 Q42 18 48 22 Q52 16 58 22 Q62 18 60 26" stroke="#EBA47A" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <path d="M50 50 V80 M38 64 H62 M50 80 L42 92 M50 80 L58 92" stroke="#EBA47A" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <circle cx="46" cy="34" r="1.4" fill="#EBA47A"/><circle cx="54" cy="34" r="1.4" fill="#EBA47A"/>
      <path d="M46 40 Q50 44 54 40" stroke="#EBA47A" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <path d="M76 26 C72 22 72 18 76 18 C80 18 80 22 76 26 Z" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
      <path d="M14 92 Q32 86 50 92 T 88 92" stroke="#7A9471" strokeWidth="2" fill="none"/>
    </g>,
    // figure on grass with sun
    <g key="c">
      <circle cx="22" cy="22" r="8" fill="none" stroke="#E8B547" strokeWidth="2.4"/>
      <path d="M22 8 V14 M22 30 V36 M8 22 H14 M30 22 H36" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="58" cy="40" r="12" fill="none" stroke="#7A9471" strokeWidth="2.4"/>
      <path d="M58 52 V78 M48 62 H68 M58 78 L50 92 M58 78 L66 92" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <circle cx="54" cy="38" r="1.4" fill="#7A9471"/><circle cx="62" cy="38" r="1.4" fill="#7A9471"/>
      <path d="M54 44 Q58 47 62 44" stroke="#7A9471" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <path d="M14 92 Q 32 86 50 92 T 88 92" stroke="#5E7A57" strokeWidth="2" fill="none"/>
      <path d="M82 84 V92 M78 90 L86 90" stroke="#5E7A57" strokeWidth="2" strokeLinecap="round"/>
    </g>,
    // little wobbly figure (toddler scrawl)
    <g key="d">
      <circle cx="50" cy="38" r="16" fill="none" stroke="#EBA47A" strokeWidth="3"/>
      <circle cx="44" cy="36" r="2" fill="#EBA47A"/>
      <circle cx="56" cy="36" r="2" fill="#EBA47A"/>
      <path d="M44 44 Q50 48 56 44" stroke="#EBA47A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M50 54 V76 M40 64 H60 M50 76 L42 88 M50 76 L58 88" stroke="#EBA47A" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M16 16 Q 22 10 28 18 M70 18 Q 76 12 80 20" stroke="#7A9471" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M14 92 Q 32 86 50 92 T 88 92" stroke="#E8B547" strokeWidth="2" fill="none"/>
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
      {variants[variant % variants.length]}
    </svg>
  );
};

const DrawingsGallery = () => {
  const drawings = [
    "Drawing of Laura, by a 4-year-old in Eagles",
    "Drawing of Alanna, by a 3-year-old in Eagles",
    "Drawing of a Bumblebees team member, by a 2-year-old",
    "Drawing of a Butterflies team member, by a 1-year-old",
  ];
  const rot = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  return (
    <section className="bg-creamDeep">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-12">
          <span className="font-hand italic text-peachDeep text-[22px]">Through their eyes</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[44px] leading-[1.1] max-w-[700px] mx-auto">
            Portraits, <em className="text-sageDeep">drawn by the children.</em>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {drawings.map((c,i) => (
            <figure key={i} className={`group ${rot[i % rot.length]} hover:rotate-0 transition-transform`}>
              {/* drawing placeholder card */}
              <div className="relative bg-cream rounded-[18px] border-2 border-sage/40 p-5 aspect-square shadow-soft">
                <span className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-cream text-[10px] font-semibold text-ink/60 border border-ink/10">
                  drawing placeholder
                </span>
                {/* paper grain */}
                <div className="absolute inset-3 rounded-[12px] border border-ink/5"></div>
                <div className="relative h-full flex items-center justify-center">
                  <FrameSquiggle variant={i}/>
                </div>
              </div>
              <figcaption className="mt-4 text-center text-[13px] italic text-ink/65 leading-snug px-2">
                "{c}"
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center text-[12px] text-ink/50">
          Frames will be swapped with real children's drawings, with consent.
        </p>
      </div>
    </section>
  );
};

const StaffQuoteBanner = () => (
  <section className="relative overflow-hidden bg-peach">
    <div className="absolute top-8 left-10 hidden md:block"><StarDoodle size={26}/></div>
    <div className="absolute bottom-10 right-12 hidden md:block"><StarDoodle size={20}/></div>
    <div className="absolute top-12 right-1/4 hidden md:block float-slow"><SunDoodle size={70} smiley/></div>
    <div className="absolute bottom-12 left-1/4 hidden md:block"><SparkDoodle size={20}/></div>
    <div className="max-w-[920px] mx-auto px-4 md:px-8 py-20 md:py-28 text-center relative">
      <svg className="text-ink/30 mx-auto mb-4" width="40" height="30" viewBox="0 0 32 24" aria-hidden="true">
        <path d="M2 22 V14 Q 2 4 12 2 V8 Q 8 10 8 14 H14 V22 Z M18 22 V14 Q 18 4 28 2 V8 Q 24 10 24 14 H30 V22 Z" fill="currentColor"/>
      </svg>
      <p className="font-display italic text-[26px] md:text-[40px] leading-[1.2] text-ink max-w-[820px] mx-auto" style={{textWrap: 'balance'}}>
        I love working at The Wendy House because we're trusted to be ourselves, and the children feel that every single day.
      </p>
      <p className="mt-6 text-ink/70 text-[12px] uppercase tracking-wider font-semibold">— Wendy House team member</p>
    </div>
  </section>
);

// SunDoodle is defined in our-purpose.jsx — define a local copy to avoid coupling
const SunDoodle = ({ size = 56, smiley = false, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="14" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {smiley && (
      <>
        <circle cx="26" cy="28" r="1.4" fill="#2A3A2E"/>
        <circle cx="34" cy="28" r="1.4" fill="#2A3A2E"/>
        <path d="M26 34 Q30 38 34 34" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      </>
    )}
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1 = 30 + 18*Math.cos(a*Math.PI/180);
      const y1 = 30 + 18*Math.sin(a*Math.PI/180);
      const x2 = 30 + 24*Math.cos(a*Math.PI/180);
      const y2 = 30 + 24*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>;
    })}
  </svg>
);

const CULTURE_ICONS = {
  trust: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 L9 15 L19 5"/><path d="M21 12c0 5-4 9-9 9s-9-4-9-9"/>
    </svg>
  ),
  respect: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 14V8a3 3 0 0 1 6 0v6"/><path d="M11 14V6a3 3 0 0 1 6 0v8"/>
      <path d="M5 14h14a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/>
    </svg>
  ),
  wellbeing: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-4-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 7-7 11-7 11Z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  ),
  connection: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/>
      <path d="M9 9 L15 15"/>
    </svg>
  ),
};

const CultureSection = () => {
  const pills = [
    { k: "trust",      label: "Trust",      c: "bg-sage/20" },
    { k: "respect",    label: "Respect",    c: "bg-peach/40" },
    { k: "wellbeing",  label: "Wellbeing",  c: "bg-bumble/25" },
    { k: "connection", label: "Connection", c: "bg-butter/50" },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1080px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Our Culture</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05] max-w-[820px]">
          No uniforms. No rigid hierarchies. Just <em className="text-sageDeep">real human connection.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[700px]">
          Our staff are well supported and championed to be themselves, so your child experiences the very best of who they are in an environment where happiness is everyone's right. We've stepped away from uniforms and rigid hierarchies, choosing instead to build a working culture rooted in trust, respect, and real human connection.
        </p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {pills.map((p,i)=>(
            <div key={i} className={`${p.c} rounded-2xl px-5 py-5 flex items-center gap-3 border border-ink/5`}>
              <span className="w-11 h-11 rounded-full bg-cream flex items-center justify-center shrink-0">
                {CULTURE_ICONS[p.k](22)}
              </span>
              <span className="font-display text-[20px] text-ink">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FamilyQuote = () => (
  <section className="bg-creamDeep">
    <div className="max-w-[920px] mx-auto px-4 md:px-8 py-24 md:py-32 text-center relative">
      <div className="absolute -top-2 left-1/2 -translate-x-1/2"><FamilyHeartDoodle size={56}/></div>
      <p className="font-display italic text-[28px] md:text-[44px] leading-[1.2] text-ink mt-10" style={{textWrap: 'balance'}}>
        At The Wendy House, we're more than educators and carers. We're <em className="text-sageDeep">a family.</em> When your child joins us, they're embraced as if they're one of our own.
      </p>
      <div className="mt-10 flex items-center justify-center gap-3 text-ink/40">
        <span className="w-12 h-px bg-ink/15"></span>
        <SparkDoodle size={14}/>
        <span className="w-12 h-px bg-ink/15"></span>
      </div>
    </div>
  </section>
);

const JoinFamilyCTA = () => (
  <section className="relative overflow-hidden bg-sage text-cream">
    <div className="absolute inset-0 opacity-25" aria-hidden="true">
      <StarDoodle className="absolute top-12 left-1/4" size={26} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-16 right-1/4" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-10 left-1/3" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute top-20 right-1/3" size={16} color="#FAF6F0"/>
      <CloudDoodle className="absolute top-8 left-12" size={64} color="#FAF6F0"/>
      <CloudDoodle className="absolute bottom-14 right-20" size={80} color="#FAF6F0"/>
      <RainbowDoodle className="absolute top-20 right-16" size={80}/>
    </div>
    <div className="relative max-w-[1100px] mx-auto px-4 md:px-8 py-24 md:py-32 text-center">
      <h2 className="font-display-tight text-[36px] md:text-[60px] leading-[1.05] max-w-[820px] mx-auto" style={{textWrap: 'balance'}}>
        Want to <em className="text-bumble">join the family?</em>
      </h2>
      <p className="mt-5 text-cream/85 text-[17px] md:text-[19px] max-w-[600px] mx-auto leading-relaxed">
        If you're interested in becoming part of The Wendy House team, we'd love to hear from you.
      </p>
      {/* Links to Join the Family page (page 12) — placeholder href for now */}
      <a href="join-the-family.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
        Apply to Join <IconArrow size={18}/>
      </a>
    </div>
  </section>
);

const FamilyApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <FamilyHeader />
      <NoPhotosSection />
      <DrawingsGallery />
      <StaffQuoteBanner />
      <CultureSection />
      <FamilyQuote />
      <JoinFamilyCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<FamilyApp />);
