// Our Playrooms overview page

const PlayroomsHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">Our Playrooms</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">Our Playrooms</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[820px]">
        Four rooms. <em className="text-sageDeep">Four little worlds.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        Each room has been designed lovingly by our staff to provide your child with a stimulating, thoughtful, and personal experience. Step inside.
      </p>

      {/* room legend dots */}
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] uppercase tracking-wider text-ink/55 font-semibold">
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-eagles"></span> Eagles</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-bumble"></span> Bumblebees</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-butter"></span> Butterflies</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-owl"></span> Little Owls</span>
      </div>
    </div>
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-40 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

const IntroBanner = () => (
  <section className="bg-peach relative overflow-hidden">
    <div className="absolute top-8 left-10 hidden md:block"><StarDoodle size={22}/></div>
    <div className="absolute bottom-10 right-12 hidden md:block"><StarDoodle size={20}/></div>
    <div className="absolute top-12 right-1/4 hidden md:block float-slow"><RainbowDoodle size={64}/></div>
    <div className="absolute bottom-10 left-1/4 hidden md:block float-slower"><CloudDoodle size={70} color="#2A3A2E"/></div>
    <div className="max-w-[920px] mx-auto px-4 md:px-8 py-16 md:py-24 text-center relative">
      <p className="font-display italic text-[28px] md:text-[44px] leading-[1.2] text-ink" style={{textWrap: 'balance'}}>
        We hope you love them as much as we do.
      </p>
    </div>
  </section>
);

// tiny extra doodles
const FeatherDoodle = ({ size = 50, className = "" }) => (
  <svg viewBox="0 0 50 60" width={size} height={size * 60/50} className={className} aria-hidden="true">
    <path d="M10 56 L36 14 Q44 4 40 22 Q46 22 42 30 Q46 32 38 36 Q44 40 32 42 Q38 48 24 46 L18 54 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M30 22 L20 38 M34 30 L24 44 M28 14 L18 30" stroke="#2A3A2E" strokeWidth="1" opacity="0.5"/>
  </svg>
);
const MoonDoodle = ({ size = 60, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M44 8 C28 12 20 26 22 38 C24 50 36 56 50 50 C40 50 32 42 32 30 C32 22 36 14 44 8 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
const FlowerDoodle = ({ size = 36, className = "" }) => (
  <svg viewBox="0 0 36 40" width={size} height={size * 40/36} className={className} aria-hidden="true">
    <circle cx="18" cy="14" r="4" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
    {[0,72,144,216,288].map((a,i)=>{
      const x = 18 + 8*Math.cos((a-90)*Math.PI/180);
      const y = 14 + 8*Math.sin((a-90)*Math.PI/180);
      return <circle key={i} cx={x} cy={y} r="4" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.2"/>;
    })}
    <path d="M18 18 V38" stroke="#5E7A57" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);
const SmallSun = ({ size = 50, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="11" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1 = 30 + 15*Math.cos(a*Math.PI/180);
      const y1 = 30 + 15*Math.sin(a*Math.PI/180);
      const x2 = 30 + 22*Math.cos(a*Math.PI/180);
      const y2 = 30 + 22*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.4" strokeLinecap="round"/>;
    })}
  </svg>
);
const HeartLittle = ({ size = 36, fill = "#EBA47A", className = "" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const RoomTeaser = ({ reverse, num, label, title, titleEm, body, pills, blobColor, mascot, doodles, ctas, badge }) => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
        {/* blob */}
        <div>
          <div className="relative w-full max-w-[500px] h-[400px] md:h-[500px] mx-auto">
            <div className="absolute inset-0 blob-c" style={{ background: blobColor + "55" }}></div>
            <div className="absolute inset-10 blob-a" style={{ background: blobColor }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              {mascot}
            </div>
            {doodles}
          </div>
        </div>

        {/* copy */}
        <div className="max-w-[540px]">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-[60px] md:text-[80px] leading-none text-ink/15">{num}</span>
            <span className="font-hand italic text-peachDeep text-[22px]">{label}</span>
          </div>
          <h2 className="font-display-tight mt-3 text-[34px] md:text-[48px] leading-[1.05]">
            {title} {titleEm && <em className="text-sageDeep">{titleEm}</em>}
          </h2>
          {badge && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-cream text-[11px] font-semibold tracking-wide uppercase">
              <SparkDoodle size={12} color="#FAF6F0"/>{badge}
            </div>
          )}
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            {body}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {pills.map((p,i) => (
              <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-creamDeep border border-ink/10 text-[12px] font-semibold text-ink/75">
                {p}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {ctas}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Eagles = () => (
  <RoomTeaser
    num="01"
    label="Eagles, ages 3 – 5"
    title="Where curiosity"
    titleEm="takes flight."
    body="Our bright Eagle Room is designed to inspire curious, confident little learners. With natural wooden resources and a calm, welcoming feel, it's a space where children can explore, create, and let their imaginations take flight."
    pills={["Ages 3 – 5", "Ratio 1:8", "Up to 30 children"]}
    blobColor="#8FA876"
    mascot={<EagleMascot size={220}/>}
    doodles={
      <>
        <div className="absolute top-10 right-12 float-slow rotate-[-20deg]"><FeatherDoodle size={70}/></div>
        <StarDoodle className="absolute top-12 left-12" size={22} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-14 right-16" size={18} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-20 left-14" size={16} color="#FAF6F0"/>
      </>
    }
    ctas={
      <a href="eagles.html" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
        Visit the Eagles room <IconArrow size={16}/>
      </a>
    }
  />
);

const Bumblebees = () => (
  <RoomTeaser
    reverse
    num="02"
    label="Bumblebees, ages 2 – 3"
    title="A warm start for"
    titleEm="busy little bees."
    body="Our bright and cheerful Bumblebee Room is a sunshine-filled space for our 2 to 3 year olds, where children feel safe, settled, and truly cared for as they begin to find their independence."
    pills={["Ages 2 – 3", "Ratio 1:5", "Honeycomb haven"]}
    blobColor="#E8B547"
    mascot={<BumblebeeMascot size={220}/>}
    doodles={
      <>
        <div className="absolute top-10 left-10 float-slower"><FlowerDoodle size={56}/></div>
        <div className="absolute bottom-16 right-12 float-slow"><SmallSun size={70}/></div>
        <SparkDoodle className="absolute top-20 right-16" size={16}/>
        <StarDoodle className="absolute bottom-10 left-1/3" size={18}/>
      </>
    }
    ctas={
      <a href="bumblebees.html" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
        Visit the Bumblebees room <IconArrow size={16}/>
      </a>
    }
  />
);

const Butterflies = () => (
  <RoomTeaser
    num="03"
    label="Butterflies, ages 0 – 2"
    title="Where tiny wings"
    titleEm="begin to flutter."
    body="Our calm and soothing Butterfly Room is a beautifully neutral space, with soft tones creating a peaceful, comforting environment for our youngest children."
    pills={["Ages 0 – 2", "Ratio 1:3", "Own outdoor garden"]}
    blobColor="#C4B8A8"
    mascot={<ButterflyMascot size={220}/>}
    doodles={
      <>
        <div className="absolute top-12 left-12 float-slower"><LeafDoodle size={42} fill="#7A9471" stroke="#2A3A2E"/></div>
        <div className="absolute bottom-14 right-12"><HeartLittle size={42}/></div>
        <SparkDoodle className="absolute top-16 right-20" size={16}/>
        <StarDoodle className="absolute bottom-20 left-16" size={18} color="#2A3A2E"/>
      </>
    }
    ctas={
      <a href="butterflies.html" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
        Visit the Butterflies room <IconArrow size={16}/>
      </a>
    }
  />
);

const LittleOwls = () => (
  <RoomTeaser
    reverse
    num="04"
    label="Little Owls, ages 0 – 2"
    title="A cosy nest for"
    titleEm="your little owl."
    body="Our soft and calming Little Owl Room is a peaceful, nurturing space designed especially for our youngest children, with gentle peach tones and a cosy, homely feel."
    pills={["Ages 0 – 2", "Ratio 1:3", "Newly refurbished"]}
    badge="Opening Late-2026 · Register Interest"
    blobColor="#F0B89A"
    mascot={<OwlMascot size={220}/>}
    doodles={
      <>
        <div className="absolute top-10 left-10 float-slow"><MoonDoodle size={70}/></div>
        <StarDoodle className="absolute top-16 right-14" size={22} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-20 right-20" size={16} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-12 left-14" size={16} color="#FAF6F0"/>
        <StarDoodle className="absolute top-1/2 left-12" size={14} color="#FAF6F0"/>
      </>
    }
    ctas={
      <>
        <a href="little-owls.html" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
          Visit the Little Owls room <IconArrow size={16}/>
        </a>
        <a href="little-owls.html#register" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-transparent border-2 border-ink text-ink font-semibold hover:bg-ink hover:text-cream transition">
          Register Interest
        </a>
      </>
    }
  />
);

const RoomsCTA = () => (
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
        Want to <em className="text-bumble">see them</em> in person?
      </h2>
      <p className="mt-5 text-cream/85 text-[17px] md:text-[19px] max-w-[600px] mx-auto leading-relaxed">
        Book a visit to walk through each room and meet the team.
      </p>
      <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
        Book a Visit <IconArrow size={18}/>
      </a>
    </div>
  </section>
);

const PlayroomsApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <PlayroomsHeader />
      <IntroBanner />
      <Eagles />
      <Bumblebees />
      <Butterflies />
      <LittleOwls />
      <RoomsCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<PlayroomsApp />);
