// The Wendy House Family — rebuilt team/culture page

// ---- self-contained doodles ----
const StickFigure = ({ size = 150, color = "#FAF6F0", pose = 0, className = "" }) => {
  const bodies = [
    <g key="0">
      <circle cx="50" cy="30" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="45" cy="28" r="1.8" fill={color}/><circle cx="55" cy="28" r="1.8" fill={color}/>
      <path d="M44 35 Q50 40 56 35" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 43 V72 M50 51 L36 39 M50 51 L64 39 M50 72 L40 92 M50 72 L60 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
    <g key="1">
      <circle cx="50" cy="30" r="13" fill="none" stroke={color} strokeWidth="3"/>
      <circle cx="45" cy="28" r="1.8" fill={color}/><circle cx="55" cy="28" r="1.8" fill={color}/>
      <path d="M44 35 Q50 39 56 35" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M50 43 V72 M50 53 L37 59 M50 53 L65 37 M50 72 L41 92 M50 72 L59 92" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      {bodies[pose % bodies.length]}
    </svg>
  );
};
const MiniHeart = ({ size = 38, fill = "#F4C9A8", className = "" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
const MiniSun = ({ size = 60, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="12" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1=30+16*Math.cos(a*Math.PI/180), y1=30+16*Math.sin(a*Math.PI/180);
      const x2=30+23*Math.cos(a*Math.PI/180), y2=30+23*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.5" strokeLinecap="round"/>;
    })}
  </svg>
);
const MiniPin = ({ size = 36, className = "", fill = "#F4C9A8" }) => (
  <svg viewBox="0 0 32 40" width={size} height={size * 40/32} className={className} aria-hidden="true">
    <path d="M16 4 C24 4 30 10 30 18 C30 28 16 38 16 38 C16 38 2 28 2 18 C2 10 8 4 16 4 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="16" cy="17" r="5" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.4"/>
  </svg>
);
const MiniPencil = ({ size = 80, className = "", color = "#EBA47A" }) => (
  <svg viewBox="0 0 70 20" width={size} height={size * 20/70} className={className} aria-hidden="true">
    <rect x="2" y="6" width="50" height="9" rx="2" fill={color} stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M52 6 L66 10.5 L52 15 Z" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M10 6 V15 M18 6 V15" stroke="#2A3A2E" strokeWidth="1" opacity="0.4"/>
  </svg>
);
const MiniStar = ({ size = 20, className = "", color = "#FAF6F0" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 3 L13.6 10.4 L21 12 L13.6 13.6 L12 21 L10.4 13.6 L3 12 L10.4 10.4 Z" fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
);
const MiniSpark = ({ size = 14, className = "", color = "#FAF6F0" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 4v6M12 14v6M4 12h6M14 12h6" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);
const MiniLeaf = ({ size = 30, className = "", fill = "#F4C9A8" }) => (
  <svg viewBox="0 0 30 30" width={size} height={size} className={className} aria-hidden="true">
    <path d="M5 25 C5 12, 14 4, 26 4 C26 16, 18 25, 5 25 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.4"/>
    <path d="M8 22 L23 8" stroke="#2A3A2E" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
);

// ============ SECTION 1: PAGE HEADER ============
const FamHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">The Wendy House Family</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">The Wendy House Family</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[860px]">
        A team who <em className="text-sageDeep">truly care.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        Our team is wonderfully diverse, bringing together experienced senior practitioners and enthusiastic modern apprentices. Each one plays a special role in your child's journey, often becoming one of their very first trusted friends.
      </p>
    </div>
    <div className="absolute top-16 right-10 hidden md:block"><MiniSpark size={20} color="#7A9471"/></div>
    <div className="absolute top-36 right-24 hidden md:block"><MiniStar size={18} color="#EBA47A"/></div>
  </section>
);

// Reusable blob illustration column (varied by variant)
const BlobScene = ({ variant = 0 }) => (
  <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
    <div className="absolute inset-0 blob-c bg-sage/25"></div>
    <div className="absolute inset-6 blob-b bg-sage/40"></div>
    <div className={`absolute inset-12 ${variant === 0 ? "blob-a" : "blob-c"} bg-sage`}></div>

    <div className="absolute inset-0 flex items-center justify-center">
      <StickFigure size={variant === 0 ? 170 : 160} color="#FAF6F0" pose={variant}/>
    </div>

    {variant === 0 ? (
      <>
        <div className="absolute top-8 left-10 float-slower"><MiniSun size={64}/></div>
        <MiniHeart className="absolute top-[32%] right-[22%] float-slow" size={42} fill="#F4C9A8"/>
        <div className="absolute bottom-24 right-12"><MiniPin size={40}/></div>
        <div className="absolute bottom-8 left-12 rotate-[-10deg]"><MiniPencil size={84} color="#EBA47A"/></div>
        <div className="absolute bottom-12 left-1/3 rotate-[8deg]"><MiniPencil size={70} color="#E8B547"/></div>
        <MiniStar className="absolute top-16 right-16" size={22}/>
        <MiniSpark className="absolute bottom-1/3 left-10" size={16}/>
      </>
    ) : (
      <>
        <div className="absolute top-8 right-10 float-slower"><MiniSun size={58}/></div>
        <MiniHeart className="absolute top-[30%] left-[20%] float-slow" size={40} fill="#EBA47A"/>
        <div className="absolute top-20 left-12"><MiniPin size={34} fill="#7A9471"/></div>
        <div className="absolute bottom-8 right-12 rotate-[10deg]"><MiniPencil size={82} color="#E8B547"/></div>
        <div className="absolute bottom-12 right-1/3 rotate-[-8deg]"><MiniPencil size={68} color="#EBA47A"/></div>
        <MiniStar className="absolute bottom-20 left-14" size={20}/>
        <MiniSpark className="absolute top-1/4 right-12" size={16}/>
      </>
    )}
  </div>
);

// ============ SECTION 2: WHO WE ARE ============
const WhoWeAre = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div><BlobScene variant={0}/></div>
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Who we are</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[50px] leading-[1.05]">
            Inspired by <em className="text-sageDeep">children.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            The care that supports your child is provided by a team of passionate individuals who share a genuine love for helping children flourish. Our staff are either fully qualified in early years education or working towards recognised childcare qualifications, bringing enthusiasm, dedication, and a commitment to providing the very best start in life for every child.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ============ SECTION 3: CHAMPION ROLES ============
const ChampionRoles = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 pb-20 md:pb-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div><BlobScene variant={1}/></div>
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Champion Roles</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[50px] leading-[1.05]">
            Dedicated to <em className="text-sageDeep">going the extra mile.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            Every member of our team also takes on a special Champion Role, reflecting their passions and strengths. Whether championing wellbeing, communication, outdoor learning, or another key area, they help inspire positive change throughout The Wendy House. These roles create a culture of shared expertise, ensuring fresh ideas, high-quality experiences, and opportunities for every child to thrive.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ============ SECTION 4: PULL QUOTE BANNER ============
const PullQuote = () => (
  <section className="relative overflow-hidden bg-sage text-cream">
    <div className="absolute top-6 right-8 md:top-10 md:right-16"><MiniLeaf size={40} fill="#F4C9A8"/></div>
    <div className="absolute bottom-8 left-10 hidden md:block"><MiniSpark size={18} color="#FAF6F0"/></div>
    <div className="absolute top-12 left-1/4 hidden md:block"><MiniStar size={16} color="#FAF6F0"/></div>
    <div className="relative max-w-[920px] mx-auto px-4 md:px-8 py-20 md:py-28 text-center">
      <p className="font-display italic text-[24px] md:text-[38px] leading-[1.3] text-cream" style={{textWrap: 'pretty'}}>
        By championing and celebrating staff wellbeing, we create a culture where happiness is everyone's right. A valued and supported team inspires the positive, nurturing environment that allows every child to flourish.
      </p>
    </div>
  </section>
);

// ============ SECTION 5: TEAM TESTIMONIAL ============
const TeamTestimonial = () => (
  <section className="relative overflow-hidden bg-peach">
    <div className="absolute top-8 right-10 md:top-12 md:right-20 float-slow"><MiniSun size={64}/></div>
    <div className="absolute bottom-10 left-12 hidden md:block"><MiniStar size={22} color="#2A3A2E"/></div>
    <div className="absolute top-16 left-1/4 hidden md:block"><MiniSpark size={16} color="#2A3A2E"/></div>
    <div className="absolute bottom-16 right-1/3 hidden md:block"><MiniSpark size={14} color="#2A3A2E"/></div>
    <div className="relative max-w-[860px] mx-auto px-4 md:px-8 py-20 md:py-28 text-center">
      <svg className="text-ink/30 mx-auto mb-3" width="44" height="32" viewBox="0 0 32 24" aria-hidden="true">
        <path d="M2 22 V14 Q 2 4 12 2 V8 Q 8 10 8 14 H14 V22 Z M18 22 V14 Q 18 4 28 2 V8 Q 24 10 24 14 H30 V22 Z" fill="currentColor"/>
      </svg>
      <p className="font-display italic text-[26px] md:text-[40px] leading-[1.2] text-ink max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
        I love working at The Wendy House because we're trusted to be ourselves, and the children feel that every single day.
      </p>
      <p className="mt-7 text-ink/65 text-[12px] uppercase tracking-[0.18em] font-bold">Wendy House Team Member</p>
    </div>
  </section>
);

// ============ SECTION 6: OUR CULTURE ============
const CULTURE_ICONS = {
  trust: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 L9 15 L19 5"/><path d="M21 12c0 5-4 9-9 9s-9-4-9-9"/>
    </svg>
  ),
  respect: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="5"/><path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5"/>
    </svg>
  ),
  wellbeing: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-4-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 7-7 11-7 11Z"/><path d="M9 11l2 2 4-4"/>
    </svg>
  ),
  connection: (s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#2A3A2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a3 3 0 0 1 0-4l2-2a3 3 0 0 1 4 4l-1 1"/><path d="M15 12a3 3 0 0 1 0 4l-2 2a3 3 0 0 1-4-4l1-1"/>
    </svg>
  ),
};
const Culture = () => {
  const pills = [
    { k: "trust", label: "Trust", c: "bg-sage/20 border-sage/40" },
    { k: "respect", label: "Respect", c: "bg-butter/50 border-butter/70" },
    { k: "wellbeing", label: "Wellbeing", c: "bg-bumble/25 border-bumble/50" },
    { k: "connection", label: "Connection", c: "bg-peach/45 border-peachDeep/40" },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1080px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Our Culture</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[50px] leading-[1.05] max-w-[840px]">
          No uniforms. No rigid hierarchies. Just <em className="text-sageDeep">real human connection.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[720px]">
          Our staff are well supported and championed to be themselves, so your child experiences the very best of who they are in an environment where happiness is everyone's right. We've stepped away from uniforms and rigid hierarchies, choosing instead to build a working culture rooted in trust, respect, and real human connection.
        </p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {pills.map((p, i) => (
            <div key={i} className={`${p.c} border rounded-2xl px-5 py-5 flex items-center gap-3`}>
              <span className="w-11 h-11 rounded-full bg-cream flex items-center justify-center shrink-0 border border-ink/5">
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

// ============ SECTION 7: CLOSING STATEMENT ============
const Closing = () => (
  <section className="bg-creamDeep/50">
    <div className="max-w-[920px] mx-auto px-4 md:px-8 py-24 md:py-32 text-center">
      <div className="flex justify-center mb-6"><MiniHeart size={48} fill="#EBA47A"/></div>
      <p className="font-display italic text-[28px] md:text-[44px] leading-[1.2] text-ink" style={{textWrap: 'balance'}}>
        At The Wendy House, we're more than educators and carers. We're <em className="text-sageDeep">a family.</em> When your child joins us, they're embraced as if they're one of our own.
      </p>
      <div className="mt-10 flex items-center justify-center gap-3 text-ink/40">
        <span className="w-12 h-px bg-ink/15"></span>
        <MiniSpark size={14} color="#2A3A2E"/>
        <span className="w-12 h-px bg-ink/15"></span>
      </div>
    </div>
  </section>
);

const FamilyApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <FamHeader />
      <WhoWeAre />
      <ChampionRoles />
      <PullQuote />
      <TeamTestimonial />
      <Culture />
      <Closing />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<FamilyApp />);
