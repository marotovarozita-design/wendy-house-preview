// Eagles room page — The Wendy House
// Page-local doodles (feather, backpack, recycle, earth, sun, small key-fact icons)

const Feather = ({ size = 56, className = "" }) => (
  <svg viewBox="0 0 50 60" width={size} height={size * 60/50} className={className} aria-hidden="true">
    <path d="M10 56 L36 14 Q44 4 40 22 Q46 22 42 30 Q46 32 38 36 Q44 40 32 42 Q38 48 24 46 L18 54 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M30 22 L20 38 M34 30 L24 44 M28 14 L18 30" stroke="#2A3A2E" strokeWidth="1" opacity="0.5"/>
  </svg>
);
const SunDoodle = ({ size = 56, className = "", smiley = false }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="13" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {smiley && (
      <>
        <circle cx="26" cy="28" r="1.4" fill="#2A3A2E"/>
        <circle cx="34" cy="28" r="1.4" fill="#2A3A2E"/>
        <path d="M26 34 Q30 38 34 34" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      </>
    )}
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1 = 30 + 17*Math.cos(a*Math.PI/180), y1 = 30 + 17*Math.sin(a*Math.PI/180);
      const x2 = 30 + 24*Math.cos(a*Math.PI/180), y2 = 30 + 24*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.5" strokeLinecap="round"/>;
    })}
  </svg>
);
const BackpackDoodle = ({ size = 70, className = "" }) => (
  <svg viewBox="0 0 60 70" width={size} height={size * 70/60} className={className} aria-hidden="true">
    <path d="M14 24 Q14 10 30 10 Q46 10 46 24 V58 Q46 64 40 64 H20 Q14 64 14 58 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M22 24 Q22 16 30 16 Q38 16 38 24" fill="none" stroke="#2A3A2E" strokeWidth="1.6"/>
    <rect x="20" y="34" width="20" height="16" rx="3" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M30 34 V50" stroke="#2A3A2E" strokeWidth="1.2" opacity="0.5"/>
    <path d="M18 58 H42" stroke="#2A3A2E" strokeWidth="1.4" opacity="0.4"/>
  </svg>
);
const RecycleDoodle = ({ size = 64, className = "", color = "#FAF6F0" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M14 38 L8 32 L14 26 M8 32 H32 Q42 32 42 22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M44 22 L48 28 L42 30 M48 28 Q52 18 42 14 H30" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M30 44 L36 44 L34 50 M30 44 Q24 44 22 38" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const EarthDoodle = ({ size = 64, className = "", color = "#FAF6F0" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="22" fill="none" stroke={color} strokeWidth="2"/>
    <path d="M12 24 Q22 28 26 22 Q30 16 38 20 Q44 22 48 20" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M14 38 Q22 34 28 40 Q34 46 42 42 Q46 40 49 42" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M30 8 V52" stroke={color} strokeWidth="1.2" opacity="0.5"/>
  </svg>
);
const HeartLittle = ({ size = 36, fill = "#EBA47A", className = "" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

// Small line icons for the key-facts strip
const FactIcon = ({ kind, size = 26 }) => {
  const s = { fill: "none", stroke: "#2A3A2E", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (kind) {
    case "age": return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
        <circle cx="12" cy="7" r="3.2"/><path d="M5.5 21c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/>
      </svg>);
    case "ratio": return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
        <circle cx="8" cy="9" r="2.4"/><circle cx="16" cy="9" r="2.4"/>
        <path d="M3.5 19c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5M12.5 19c.4-2.2 2.2-3.8 4.4-3.8 2 0 3.6 1.4 3.6 3.8"/>
      </svg>);
    case "children": return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
        <circle cx="12" cy="6" r="2.6"/><path d="M12 8.6V14M7 11l5-1 5 1M9 21l3-7 3 7"/>
      </svg>);
    case "outdoor": return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
        <path d="M12 3c3.5.4 6 3 5.6 6.4.9.6 1.4 1.7.8 2.8.4 1.6-1 3-2.6 2.6-.4 1.4-2.4 1.4-2.8 0-1.6.4-3-1-2.6-2.6-.6-1.1-.1-2.2.8-2.8C9.4 6 11.9 3.4 12 3Z"/>
        <path d="M12 14v7"/>
      </svg>);
    default: return null;
  }
};

const EaglesHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 md:pt-14">
      <div className="text-[13px] text-ink/55 flex items-center gap-2">
        <a href="our-playrooms.html" className="font-hand italic text-peachDeep text-[18px] hover:text-ink transition">Our Playrooms</a>
        <span className="text-peachDeep/60 text-[16px]">›</span>
        <span className="font-hand italic text-peachDeep text-[18px]">Eagles</span>
      </div>
    </div>

    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 md:pt-10 pb-16 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
      {/* LEFT */}
      <div>
        <span className="font-hand italic text-peachDeep text-[24px]">Eagles, ages 3 to 5</span>
        <h1 className="font-display-tight mt-3 text-[44px] md:text-[68px] leading-[1.02] text-ink">
          Where curiosity <em className="text-sageDeep">takes flight.</em>
        </h1>
        <p className="mt-6 text-ink/75 text-[17px] md:text-[19px] leading-[1.65] max-w-[540px]">
          Our bright Eagle Room is designed to inspire curious, confident little learners. Flooded with natural light and with access to two large outdoor areas, our Eagles enjoy plenty of opportunities to learn through play.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="contact.html" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
            Book a Visit <IconArrow size={18}/>
          </a>
          <a href="our-playrooms.html" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent border-2 border-ink text-ink font-semibold hover:bg-ink hover:text-cream transition">
            All Playrooms
          </a>
        </div>
      </div>

      {/* RIGHT — blob with eagle */}
      <div className="relative h-[400px] md:h-[520px]">
        <div className="absolute inset-0 blob-c bg-eagles/30"></div>
        <div className="absolute inset-8 blob-a bg-eagles"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <EagleMascot size={240}/>
        </div>
        <div className="absolute top-10 right-12 float-slow rotate-[-18deg]"><Feather size={72}/></div>
        <div className="absolute bottom-16 left-10 float-slower"><LeafDoodle size={48} fill="#FAF6F0" stroke="#2A3A2E"/></div>
        <StarDoodle className="absolute top-16 left-14" size={24} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-20 right-16" size={16} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-28 left-1/3" size={16} color="#FAF6F0"/>
      </div>
    </div>
  </section>
);

const KeyFacts = () => {
  const facts = [
    { k: "age", label: "Ages", value: "3 to 5" },
    { k: "ratio", label: "Ratio", value: "1:8" },
    { k: "children", label: "Up to", value: "30 children" },
    { k: "outdoor", label: "Access to", value: "Two outdoor areas" },
  ];
  return (
    <section className="bg-cream border-y border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x divide-sage/30 gap-y-6">
          {facts.map((f, i) => (
            <div key={i} className="flex items-center gap-3.5 md:justify-center md:px-4">
              <span className="shrink-0 w-12 h-12 rounded-full bg-eagles/20 border border-eagles/40 flex items-center justify-center">
                <FactIcon kind={f.k}/>
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-ink/50">{f.label}</div>
                <div className="font-display text-[19px] md:text-[21px] leading-tight text-ink">{f.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SessionTimes = () => {
  const cards = [
    { title: "Early Morning Service", time: "8:00am – 8:30am", bg: "bg-peach/50", icon: <SunDoodle size={46}/> },
    { title: "Morning Session", time: "8:30am – 1:30pm", bg: "bg-eagles/30", icon: <CloudDoodle size={50} color="#2A3A2E"/> },
    { title: "Afternoon Session", time: "1:30pm – 5:30pm", bg: "bg-bumble/30", icon: <RainbowDoodle size={56}/> },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Session Times</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          When the <em className="text-sageDeep">Eagles fly.</em>
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div key={i} className={`relative rounded-[28px] ${c.bg} border border-ink/10 p-7 overflow-hidden`}>
              <div className="absolute -top-2 -right-2 opacity-25"><StarDoodle size={36}/></div>
              <div className="w-14 h-14 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center">{c.icon}</div>
              <h3 className="mt-5 font-display text-[22px] leading-tight text-ink">{c.title}</h3>
              <p className="mt-1.5 text-ink/70 text-[15px] font-semibold tabular-nums">{c.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reusable full-width banner
const Banner = ({ tone = "peach", children, doodles }) => {
  const toneCls = tone === "sage" ? "bg-sage text-cream" : "bg-peach text-ink";
  return (
    <section className={`relative overflow-hidden ${toneCls}`}>
      <div className="absolute inset-0" aria-hidden="true">{doodles}</div>
      <div className="relative max-w-[920px] mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
        {children}
      </div>
    </section>
  );
};

const PreparingBanner = () => (
  <Banner
    tone="peach"
    doodles={
      <>
        <div className="absolute top-8 left-8 md:left-16 float-slow"><BackpackDoodle size={70}/></div>
        <div className="absolute bottom-10 right-10 md:right-20 float-slower rotate-[12deg]"><PencilDoodle size={64}/></div>
        <StarDoodle className="absolute top-12 right-1/4 hidden md:block" size={22}/>
        <StarDoodle className="absolute bottom-12 left-1/4 hidden md:block" size={16}/>
        <SparkDoodle className="absolute top-20 left-1/3 hidden md:block" size={16}/>
      </>
    }
  >
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      As children prepare for Primary 1, our Eagles Room provides an environment that closely reflects the size and social dynamics of a typical school class. With Primary 1 classes often consisting of up to 25 children, our Eagles become accustomed to learning, playing, and building relationships within a larger group. This helps make the transition to school feel familiar rather than daunting.
    </p>
  </Banner>
);

const LearningThroughPlay = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Their Learning</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Flooded with natural light, <em className="text-sageDeep">full of life.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            Flooded with natural light and with access to two large outdoor areas, our Eagles enjoy plenty of opportunities to learn through play, whether they're discovering nature, building friendships, or setting off on their next adventure. Through fun, engaging, and interconnected learning experiences inspired by Scotland's Curriculum for Excellence, we gently prepare your little Eagle for their next big step.
          </p>
        </div>
        <div className="order-first md:order-last">
          <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-eagles/30"></div>
            <div className="absolute inset-10 blob-a bg-eagles"></div>
            <div className="absolute top-10 left-10 float-slower"><SunDoodle size={84} smiley/></div>
            <div className="absolute bottom-8 right-10 float-slow"><TreeDoodle size={120}/></div>
            <div className="absolute bottom-20 left-14"><BlockDoodle size={70}/></div>
            <div className="absolute top-20 right-12"><LeafDoodle size={42} fill="#FAF6F0" stroke="#2A3A2E"/></div>
            <StarDoodle className="absolute top-6 right-1/3" size={20} color="#FAF6F0"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SustainabilityBanner = () => (
  <Banner
    tone="sage"
    doodles={
      <>
        <div className="absolute top-8 left-10 md:left-20 float-slow"><RecycleDoodle size={70}/></div>
        <div className="absolute bottom-10 right-10 md:right-24 float-slower"><EarthDoodle size={72}/></div>
        <div className="absolute top-14 right-1/4 hidden md:block"><LeafDoodle size={36} fill="none" stroke="#FAF6F0"/></div>
        <div className="absolute bottom-14 left-1/4 hidden md:block"><LeafDoodle size={28} fill="none" stroke="#FAF6F0"/></div>
        <StarDoodle className="absolute top-20 left-1/3 hidden md:block" size={18} color="#FAF6F0"/>
      </>
    }
  >
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-cream max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      Our Eagles are sustainability pioneers, leading the way through recycling, litter picking and environmental initiatives. As role models within the nursery, they help bring our Sustainability value to life and inspire positive change in their community and beyond.
    </p>
  </Banner>
);

const CommunityBanner = () => (
  <Banner
    tone="peach"
    doodles={
      <>
        <div className="absolute top-8 left-10 md:left-20 float-slower"><HouseDoodle size={60} color="#2A3A2E"/></div>
        <div className="absolute bottom-10 right-12 md:right-24 float-slow"><BirdDoodle size={60} fill="#7A9471"/></div>
        <StarDoodle className="absolute top-14 right-1/4 hidden md:block" size={20}/>
        <SparkDoodle className="absolute bottom-16 left-1/3 hidden md:block" size={16}/>
        <HeartLittle className="absolute top-20 left-1/4 hidden md:block" size={32}/>
      </>
    }
  >
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      Our Eagles love their visits to Ochill Care Home and Forest School and benefit from visits from our Community Partners, helping them develop a sense of belonging and understand the important role they play within their community and the wider world.
    </p>
  </Banner>
);

const LunchAndSnack = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="max-w-[680px]">
        <span className="font-hand italic text-peachDeep text-[22px]">Lunch and Snack</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          Real food, <em className="text-sageDeep">made with care.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
          Our Eagles enjoy a free lunch prepared by our professional chef, Andzelika, with meals freshly prepared every day. Staff model positive eating habits by dining alongside the children, encouraging them to explore new flavours and textures in a relaxed and supportive environment. Menus are shared in advance through the Famly App.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-5">
        <div className="rounded-[28px] bg-eagles/25 border border-eagles/40 p-7 flex items-center gap-5">
          <span className="shrink-0 w-16 h-16 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center"><BookDoodle size={56}/></span>
          <div>
            <h3 className="font-display text-[22px] leading-tight text-ink">Fresh lunch by Andzelika</h3>
            <p className="text-ink/70 text-[14px] mt-1">Freshly prepared, every day.</p>
          </div>
        </div>
        <div className="rounded-[28px] bg-peach/50 border border-peachDeep/30 p-7 flex items-center gap-5">
          <span className="shrink-0 w-16 h-16 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center"><LeafDoodle size={40} fill="#7A9471" stroke="#2A3A2E"/></span>
          <div>
            <h3 className="font-display text-[22px] leading-tight text-ink">AM &amp; PM snacks</h3>
            <p className="text-ink/70 text-[14px] mt-1">Fruit and milk throughout the day.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-peach rounded-[28px] p-7 md:p-9 relative overflow-hidden">
        <div className="absolute top-4 right-6"><StarDoodle size={20}/></div>
        <p className="font-display italic text-[19px] md:text-[24px] leading-[1.45] text-ink max-w-[860px]" style={{textWrap: 'pretty'}}>
          At The Wendy House, we champion inclusivity for all, catering for all dietary requirements and lifestyle choices. Following the Scottish Government's Setting the Table guidance, we provide healthy, balanced, and nutritious meals and snacks.
        </p>
      </div>
    </div>
  </section>
);

const FundedBanner = () => (
  <Banner
    tone="sage"
    doodles={
      <>
        <StarDoodle className="absolute top-12 left-1/4 hidden md:block" size={24} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-12 right-1/4 hidden md:block" size={18} color="#FAF6F0"/>
        <div className="absolute top-10 right-16 hidden md:block float-slow"><RainbowDoodle size={64}/></div>
        <div className="absolute bottom-8 left-16 hidden md:block float-slower"><CloudDoodle size={64} color="#FAF6F0"/></div>
      </>
    }
  >
    <h2 className="font-display-tight text-[28px] md:text-[44px] leading-[1.1] text-cream max-w-[720px] mx-auto" style={{textWrap: 'balance'}}>
      Eligible for <em className="text-bumble">1,140 hours</em> of funded childcare.
    </h2>
    <a href="parent-information.html#funded" className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Learn about funding <IconArrow size={16}/>
    </a>
  </Banner>
);

const ImageryGallery = () => {
  const items = [
    { caption: "Detail of the reading corner", variant: 0 },
    { caption: "Wooden play resources", variant: 1 },
    { caption: "Outdoor exploration area", variant: 2 },
  ];
  const Squig = ({ v }) => {
    const sets = [
      <g key="0"><path d="M14 60 Q30 30 50 50 T 86 44" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/><circle cx="50" cy="34" r="8" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><path d="M20 72 H80" stroke="#C4B8A8" strokeWidth="2" strokeLinecap="round"/></g>,
      <g key="1"><rect x="26" y="40" width="22" height="22" rx="3" fill="none" stroke="#7A9471" strokeWidth="2.4"/><rect x="50" y="48" width="16" height="14" rx="2" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><path d="M30 30 L40 40 M40 30 L30 40" stroke="#E8B547" strokeWidth="2.2" strokeLinecap="round"/></g>,
      <g key="2"><path d="M16 64 Q34 64 40 50 Q46 64 64 64 Q74 64 84 60" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/><circle cx="68" cy="30" r="9" fill="none" stroke="#E8B547" strokeWidth="2.4"/><path d="M30 50 V64 M30 56 L24 60 M30 56 L36 60" stroke="#5E7A57" strokeWidth="2.2" strokeLinecap="round"/></g>,
    ];
    return <svg viewBox="0 0 100 90" className="w-full h-full" aria-hidden="true">{sets[v]}</svg>;
  };
  return (
    <section className="bg-creamDeep/50">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-10">
          <span className="font-hand italic text-peachDeep text-[22px]">Inside the room</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[44px] leading-[1.1]">
            A peek at the <em className="text-sageDeep">Eagles' world.</em>
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5 md:gap-6">
          {items.map((it, i) => (
            <figure key={i}>
              <div className="relative bg-cream rounded-[20px] border-2 border-sage/40 aspect-[4/3] p-5 overflow-hidden">
                <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-cream text-[10px] font-semibold text-ink/55 border border-ink/10">image placeholder</span>
                <div className="h-full flex items-center justify-center"><Squig v={it.variant}/></div>
              </div>
              <figcaption className="mt-3 text-center text-[13.5px] italic text-ink/65">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

const OtherRooms = () => {
  const rooms = [
    { name: "Bumblebees", ages: "2 – 3 years", color: "#E8B547", soft: "bg-bumble/25", border: "border-bumble/50", Mascot: BumblebeeMascot, href: "bumblebees.html" },
    { name: "Butterflies", ages: "0 – 2 years", color: "#C4B8A8", soft: "bg-butter/40", border: "border-butter/60", Mascot: ButterflyMascot, href: "butterflies.html" },
    { name: "Little Owls", ages: "0 – 2 years", color: "#F0B89A", soft: "bg-owl/40", border: "border-owl/60", Mascot: OwlMascot, href: "little-owls.html" },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <span className="font-hand italic text-peachDeep text-[22px]">Explore more</span>
            <h2 className="font-display-tight mt-2 text-[30px] md:text-[42px] leading-[1.1]">
              Our other <em className="text-sageDeep">little worlds.</em>
            </h2>
          </div>
          <a href="our-playrooms.html" className="hidden md:inline-flex items-center gap-2 text-ink font-semibold hover:gap-3 transition-all">
            All playrooms <IconArrow size={16}/>
          </a>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {rooms.map((r, i) => (
            <a key={i} href={r.href} className={`group relative rounded-[24px] ${r.soft} border ${r.border} p-6 overflow-hidden hover:shadow-card transition`}>
              <div className="absolute -top-6 -right-6 w-32 h-32 blob-a opacity-50" style={{ background: r.color }}></div>
              <div className="relative h-[90px] flex items-end"><r.Mascot size={104}/></div>
              <div className="relative mt-4 flex items-end justify-between">
                <div>
                  <h3 className="font-display text-[24px] leading-none text-ink">{r.name}</h3>
                  <p className="text-ink/65 text-[13px] font-semibold mt-1.5">{r.ages}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-cream border border-ink/15 flex items-center justify-center group-hover:bg-ink group-hover:text-cream transition"><IconArrow size={16}/></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const EaglesCTA = () => (
  <Banner
    tone="sage"
    doodles={
      <>
        <StarDoodle className="absolute top-12 left-1/4" size={26} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-16 right-1/4" size={20} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-10 left-1/3" size={20} color="#FAF6F0"/>
        <div className="absolute top-10 right-16 hidden md:block float-slow"><Feather size={56} className="rotate-[20deg]"/></div>
        <div className="absolute bottom-12 left-16 hidden md:block float-slower"><CloudDoodle size={70} color="#FAF6F0"/></div>
        <div className="absolute top-16 left-1/3 hidden md:block"><RainbowDoodle size={70}/></div>
      </>
    }
  >
    <h2 className="font-display-tight text-[34px] md:text-[56px] leading-[1.05] text-cream max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
      Curious about a place for your <em className="text-bumble">little Eagle?</em>
    </h2>
    <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Book a Visit <IconArrow size={18}/>
    </a>
  </Banner>
);

const EaglesApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <EaglesHeader />
      <KeyFacts />
      <SessionTimes />
      <PreparingBanner />
      <LearningThroughPlay />
      <SustainabilityBanner />
      <CommunityBanner />
      <LunchAndSnack />
      <FundedBanner />
      <ImageryGallery />
      <OtherRooms />
      <EaglesCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<EaglesApp />);
