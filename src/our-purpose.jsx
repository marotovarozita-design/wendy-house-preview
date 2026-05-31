// Our Purpose page — editorial brand-story page

const PageHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">Our Purpose</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">Our Purpose</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[820px]">
        More than care, <em className="text-sageDeep">a way of being.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        At The Wendy House, our purpose goes beyond providing care. We aim to be an extension of home, where children, families, and our wider community feel connected, valued, and inspired.
      </p>

      <div className="mt-12 flex items-center gap-6">
        <div className="flex-1 h-px bg-ink/15"></div>
        <RainbowDoodle size={84}/>
      </div>
    </div>

    {/* faint background doodles */}
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-40 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

const CommunityBanner = () => (
  <section className="bg-peach relative overflow-hidden">
    <div className="absolute top-8 left-8 md:left-20"><StarDoodle size={26} color="#2A3A2E"/></div>
    <div className="absolute bottom-10 right-10 md:right-24"><StarDoodle size={20} color="#2A3A2E"/></div>
    <div className="absolute top-12 right-1/4 hidden md:block float-slow"><BirdDoodle size={56} fill="#7A9471"/></div>
    <div className="absolute bottom-8 left-1/4 hidden md:block"><SparkDoodle size={20} color="#2A3A2E"/></div>

    <div className="max-w-[980px] mx-auto px-4 md:px-8 py-20 md:py-28 text-center relative">
      <h2 className="font-display-tight text-[30px] md:text-[44px] leading-[1.15] text-ink max-w-[820px] mx-auto" style={{textWrap: 'balance'}}>
        Proud to support <em className="text-sageDeep">Perth-based</em> small businesses, helping children understand the value of community.
      </h2>
    </div>
  </section>
);

// Reusable two-column story block
const StoryBlock = ({ reverse, label, title, titleEm, body, blobColor, doodles, blobInner }) => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
        {/* Blob illustration column */}
        <div>
          <div className="relative w-full max-w-[460px] h-[380px] md:h-[460px] mx-auto">
            <div className="absolute inset-0 blob-c" style={{ background: blobColor + "40" }}></div>
            <div className="absolute inset-8 blob-a" style={{ background: blobColor }}></div>
            {blobInner}
            {doodles}
          </div>
        </div>

        {/* Copy column */}
        <div className="max-w-[520px]">
          <span className="font-hand italic text-peachDeep text-[22px]">{label}</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            {title} {titleEm && <em className="text-sageDeep">{titleEm}</em>}
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            {body}
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Doodle: small figure silhouettes (tall + short)
const FigureDuo = ({ size = 90, className = "" }) => (
  <svg viewBox="0 0 100 110" width={size} height={size * 110/100} className={className} aria-hidden="true">
    {/* tall */}
    <circle cx="38" cy="20" r="9" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M28 80 V44 Q28 32 38 32 Q48 32 48 44 V80" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M30 80 V104 M46 80 V104" stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>
    {/* short */}
    <circle cx="72" cy="44" r="7" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M64 92 V62 Q64 54 72 54 Q80 54 80 62 V92" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M66 92 V104 M78 92 V104" stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>
    {/* holding hand line */}
    <path d="M48 64 Q56 60 64 64" stroke="#2A3A2E" strokeWidth="1.4" fill="none"/>
  </svg>
);

const FigureDuoHolding = ({ size = 100, className = "" }) => (
  <svg viewBox="0 0 110 110" width={size} height={size * 110/110} className={className} aria-hidden="true">
    <circle cx="38" cy="22" r="10" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M26 88 V46 Q26 34 38 34 Q50 34 50 46 V88" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M28 88 V104 M48 88 V104" stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="74" cy="22" r="10" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M62 88 V46 Q62 34 74 34 Q86 34 86 46 V88" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M64 88 V104 M84 88 V104" stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>
    {/* holding hands line */}
    <path d="M50 60 Q56 56 62 60" stroke="#2A3A2E" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
  </svg>
);

const RecycleDoodle = ({ size = 70, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M14 38 L8 32 L14 26 M8 32 H32 Q42 32 42 22"
      stroke="#2A3A2E" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M44 22 L48 28 L42 30 M48 28 Q52 18 42 14 H30"
      stroke="#2A3A2E" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M30 44 L36 44 L34 50 M30 44 Q24 44 22 38"
      stroke="#2A3A2E" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HeartDoodle = ({ size = 50, className = "", fill = "#EBA47A" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
const CoffeeDoodle = ({ size = 60, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 24 H42 V44 Q42 52 34 52 H20 Q12 52 12 44 Z" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M42 28 Q52 28 52 36 Q52 44 42 44" fill="none" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M20 14 Q22 10 20 6 M28 14 Q30 10 28 6 M36 14 Q38 10 36 6" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const SunDoodle = ({ size = 56, className = "", smiley = false }) => (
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
      const r1 = 18, r2 = 24;
      const x1 = 30 + r1*Math.cos(a*Math.PI/180);
      const y1 = 30 + r1*Math.sin(a*Math.PI/180);
      const x2 = 30 + r2*Math.cos(a*Math.PI/180);
      const y2 = 30 + r2*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.6" strokeLinecap="round"/>;
    })}
  </svg>
);
const FlowerDoodle = ({ size = 36, className = "" }) => (
  <svg viewBox="0 0 36 40" width={size} height={size * 40/36} className={className} aria-hidden="true">
    <circle cx="18" cy="14" r="4" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
    {[0,72,144,216,288].map((a,i)=>{
      const x = 18 + 8*Math.cos((a-90)*Math.PI/180);
      const y = 14 + 8*Math.sin((a-90)*Math.PI/180);
      return <circle key={i} cx={x} cy={y} r="4" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.2"/>;
    })}
    <path d="M18 18 V38" stroke="#5E7A57" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M18 28 Q24 26 26 30" stroke="#5E7A57" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
  </svg>
);

const ConnectedSection = () => (
  <StoryBlock
    label="Connected"
    title="Learning beyond"
    titleEm="our walls."
    body="Our learning extends far beyond our walls. Through meaningful experiences, such as visits to our local care home, children build special connections across generations, developing empathy, respect, and a genuine sense of belonging. Activities like litter picking are not just about developing fine motor skills. They help children understand their role in the world around them, becoming kind, responsible little ambassadors within their community."
    blobColor="#7A9471"
    blobInner={null}
    doodles={
      <>
        <div className="absolute top-12 left-12 float-slow"><HouseDoodle size={68} color="#2A3A2E"/></div>
        <div className="absolute bottom-14 right-12"><FigureDuo size={120}/></div>
        <div className="absolute top-1/3 right-10"><LeafDoodle size={42} fill="#F4C9A8" stroke="#2A3A2E"/></div>
        <StarDoodle className="absolute bottom-8 left-16" size={20} color="#FAF6F0"/>
        <SparkDoodle className="absolute top-6 right-1/3" size={16} color="#FAF6F0"/>
      </>
    }
  />
);

const SustainabilitySection = () => (
  <StoryBlock
    reverse
    label="Sustainability"
    title="Caring for"
    titleEm="our world."
    body="We encourage children to care for the environment through everyday experiences. From recycling to exploring the natural world, we help children develop an early understanding of how to look after the planet with respect and responsibility. We are mindful of our environmental impact as a setting and committed to taking meaningful steps towards a more sustainable, net-zero future, helping create a better world for the children in our care."
    blobColor="#F4C9A8"
    doodles={
      <>
        <div className="absolute top-6 right-10 float-slower"><TreeDoodle size={130}/></div>
        <div className="absolute bottom-12 left-10"><RecycleDoodle size={80}/></div>
        <div className="absolute top-1/2 left-6"><LeafDoodle size={42} fill="#7A9471" stroke="#2A3A2E"/></div>
        <div className="absolute bottom-6 right-16"><LeafDoodle size={32} fill="#5E7A57" stroke="#2A3A2E"/></div>
        <SparkDoodle className="absolute top-10 left-1/3" size={16}/>
      </>
    }
  />
);

const StaffSection = () => (
  <StoryBlock
    label="Our Team"
    title="Happy children start with"
    titleEm="happy staff."
    body="We believe a nurturing environment for children begins with a happy, supported team. We invest in our staff's wellbeing, creating a positive, caring culture that children feel every day. We've stepped away from uniforms and rigid hierarchies, choosing instead to build a working culture rooted in trust, respect, and real human connection."
    blobColor="#E8B547"
    doodles={
      <>
        <div className="absolute top-10 left-10 float-slow"><HeartDoodle size={64}/></div>
        <div className="absolute bottom-14 left-1/3"><CoffeeDoodle size={84}/></div>
        <div className="absolute top-12 right-10 float-slower"><SunDoodle size={84} smiley/></div>
        <SparkDoodle className="absolute bottom-10 right-14" size={18}/>
        <StarDoodle className="absolute top-1/2 left-6" size={18} color="#2A3A2E"/>
      </>
    }
  />
);

const FamiliesSection = () => (
  <StoryBlock
    reverse
    label="Families"
    title="A place for families,"
    titleEm="not just children."
    body="We want every parent to feel welcome, supported, and part of our community from the very beginning. By building strong, trusting relationships, we ensure you feel confident, connected, and reassured every step of the way. We regularly engage in Stay and Play sessions, celebrate milestones together, and offer a listening, confidential ear whenever you need it."
    blobColor="#7A9471"
    doodles={
      <>
        <div className="absolute top-10 right-10"><FigureDuoHolding size={130}/></div>
        <div className="absolute bottom-12 left-12 float-slow"><FlowerDoodle size={64}/></div>
        <div className="absolute top-12 left-10 float-slower"><SunDoodle size={70} smiley/></div>
        <StarDoodle className="absolute bottom-8 right-16" size={20} color="#FAF6F0"/>
        <SparkDoodle className="absolute top-1/2 right-6" size={16} color="#FAF6F0"/>
      </>
    }
  />
);

const CharitySection = () => (
  <section className="bg-sage relative overflow-hidden">
    <div className="absolute top-10 left-10 hidden md:block"><StarDoodle size={22} color="#FAF6F0"/></div>
    <div className="absolute bottom-12 right-12 hidden md:block"><SparkDoodle size={20} color="#FAF6F0"/></div>
    <div className="absolute top-1/2 right-20 hidden md:block float-slow"><RainbowDoodle size={70}/></div>
    <div className="absolute bottom-20 left-20 hidden md:block float-slower"><CloudDoodle size={70} color="#FAF6F0"/></div>

    <div className="max-w-[1100px] mx-auto px-4 md:px-8 py-20 md:py-28 relative">
      <div className="bg-cream rounded-[32px] p-8 md:p-16 shadow-card border border-ink/5 max-w-[820px] mx-auto text-center relative">
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-peach text-ink text-[12px] font-semibold tracking-wide uppercase inline-flex items-center gap-1.5">
          <IconHeart size={14}/> Giving Back
        </div>
        <span className="font-hand italic text-peachDeep text-[22px]">A small kindness, every month</span>
        <h2 className="font-display-tight mt-3 text-[34px] md:text-[48px] leading-[1.05]">
          Committed to <em className="text-sageDeep">brighter futures,</em> beyond our walls.
        </h2>
        <p className="mt-6 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[640px] mx-auto">
          We're proud to support{" "}
          {/* CHARITY NAME PLACEHOLDER — swap once Cassim confirms */}
          <span className="px-2 py-0.5 rounded-md bg-bumble/30 border border-bumble/60 font-semibold text-ink whitespace-nowrap">[Charity Name]</span>{" "}
          through regular donations, helping children and families in our wider community. It matters to us that the values we live every day inside our setting reach further into the world around us.
        </p>
      </div>
    </div>
  </section>
);

const PartnersStrip = () => (
  <section className="bg-cream">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-24 text-center">
      <span className="font-hand italic text-peachDeep text-[22px]">Our Community</span>
      <h2 className="font-display-tight mt-2 text-[28px] md:text-[36px] leading-[1.1]">
        With thanks to our <em className="text-sageDeep">community partners.</em>
      </h2>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[820px] mx-auto">
        {["Catering Twist", "Renu Bathrooms", "AMS Fire & Security"].map((n,i) => (
          <div key={i} className="h-20 rounded-2xl border border-dashed border-ink/20 bg-creamDeep/50 flex items-center justify-center">
            <span className="font-display italic text-ink/55 text-[18px]">{n}</span>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[13px] text-ink/60 max-w-[680px] mx-auto">
        In partnership with <span className="font-semibold text-ink">Perth and Kinross Council</span> to deliver 1,140 hours of funded childcare.
      </p>
    </div>
  </section>
);

const PurposeBookCTA = () => (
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
        Come and <em className="text-bumble">feel it</em> for yourself.
      </h2>
      <p className="mt-5 text-cream/85 text-[17px] md:text-[19px] max-w-[600px] mx-auto leading-relaxed">
        The best way to understand what makes The Wendy House different is to walk through the door.
      </p>
      <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
        Book a Visit <IconArrow size={18}/>
      </a>
    </div>
  </section>
);

const PurposeApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <PageHeader />
      <CommunityBanner />
      <ConnectedSection />
      <SustainabilitySection />
      <StaffSection />
      <FamiliesSection />
      <CharitySection />
      <PartnersStrip />
      <PurposeBookCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<PurposeApp />);
