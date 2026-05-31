// Bumblebees room page — The Wendy House

const Flower = ({ size = 44, className = "", petal = "#F4C9A8" }) => (
  <svg viewBox="0 0 40 48" width={size} height={size * 48/40} className={className} aria-hidden="true">
    <circle cx="20" cy="16" r="5" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.4"/>
    {[0,72,144,216,288].map((a,i)=>{
      const x = 20 + 9*Math.cos((a-90)*Math.PI/180);
      const y = 16 + 9*Math.sin((a-90)*Math.PI/180);
      return <circle key={i} cx={x} cy={y} r="5" fill={petal} stroke="#2A3A2E" strokeWidth="1.3"/>;
    })}
    <path d="M20 21 V46" stroke="#5E7A57" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M20 34 Q27 31 30 36" stroke="#5E7A57" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
  </svg>
);
const SunDoodle = ({ size = 56, className = "", smiley = false }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="13" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
    {smiley && (<>
      <circle cx="26" cy="28" r="1.4" fill="#2A3A2E"/><circle cx="34" cy="28" r="1.4" fill="#2A3A2E"/>
      <path d="M26 34 Q30 38 34 34" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    </>)}
    {[0,45,90,135,180,225,270,315].map((a,i)=>{
      const x1 = 30 + 17*Math.cos(a*Math.PI/180), y1 = 30 + 17*Math.sin(a*Math.PI/180);
      const x2 = 30 + 24*Math.cos(a*Math.PI/180), y2 = 30 + 24*Math.sin(a*Math.PI/180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3A2E" strokeWidth="1.5" strokeLinecap="round"/>;
    })}
  </svg>
);
const HoneyJar = ({ size = 64, className = "" }) => (
  <svg viewBox="0 0 56 64" width={size} height={size * 64/56} className={className} aria-hidden="true">
    <rect x="12" y="20" width="32" height="36" rx="6" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.8"/>
    <rect x="10" y="14" width="36" height="8" rx="3" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <rect x="18" y="30" width="20" height="16" rx="2" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.4"/>
    <path d="M22 38 Q28 34 34 38" stroke="#E8B547" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M28 4 V14 M24 8 Q28 5 32 8" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const Ladybird = ({ size = 48, className = "" }) => (
  <svg viewBox="0 0 56 48" width={size} height={size * 48/56} className={className} aria-hidden="true">
    <ellipse cx="30" cy="28" rx="18" ry="15" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1.8"/>
    <path d="M30 13 V43" stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="22" cy="24" r="2.4" fill="#2A3A2E"/><circle cx="38" cy="24" r="2.4" fill="#2A3A2E"/>
    <circle cx="24" cy="34" r="2.4" fill="#2A3A2E"/><circle cx="36" cy="34" r="2.4" fill="#2A3A2E"/>
    <circle cx="14" cy="16" r="6" fill="#2A3A2E"/>
    <path d="M11 11 Q8 6 5 7 M17 10 Q18 5 21 6" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const Bird = ({ size = 52, className = "", fill = "#7A9471" }) => (
  <svg viewBox="0 0 60 40" width={size} height={size * 40/60} className={className} aria-hidden="true">
    <path d="M10 28 C8 18 18 10 28 12 C32 6 42 6 46 12 C54 12 56 22 50 26 C52 32 44 36 36 32 C30 36 18 36 14 32 C10 32 8 30 10 28 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="42" cy="16" r="1.4" fill="#2A3A2E"/>
    <path d="M48 18 L56 16" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
    <path d="M22 28 Q26 34 30 28" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const BedDoodle = ({ size = 80, className = "" }) => (
  <svg viewBox="0 0 80 56" width={size} height={size * 56/80} className={className} aria-hidden="true">
    <path d="M8 30 H58 Q66 30 66 38 V46 H8 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M8 46 V52 M66 46 V52" stroke="#2A3A2E" strokeWidth="1.8" strokeLinecap="round"/>
    <rect x="12" y="24" width="18" height="10" rx="3" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M8 38 H66" stroke="#2A3A2E" strokeWidth="1.2" opacity="0.4"/>
    <path d="M70 14 Q73 11 76 14 M70 20 Q73 17 76 20" stroke="#2A3A2E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
  </svg>
);
const MoonDoodle = ({ size = 56, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M44 8 C28 12 20 26 22 38 C24 50 36 56 50 50 C40 50 32 42 32 30 C32 22 36 14 44 8 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const FactIcon = ({ kind, size = 26 }) => {
  const s = { fill: "none", stroke: "#2A3A2E", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (kind) {
    case "age": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="12" cy="7" r="3.2"/><path d="M5.5 21c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/></svg>);
    case "ratio": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="8" cy="9" r="2.4"/><circle cx="16" cy="9" r="2.4"/><path d="M3.5 19c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5M12.5 19c.4-2.2 2.2-3.8 4.4-3.8 2 0 3.6 1.4 3.6 3.8"/></svg>);
    case "children": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="12" cy="6" r="2.6"/><path d="M12 8.6V14M7 11l5-1 5 1M9 21l3-7 3 7"/></svg>);
    case "outdoor": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><path d="M12 3c3.5.4 6 3 5.6 6.4.9.6 1.4 1.7.8 2.8.4 1.6-1 3-2.6 2.6-.4 1.4-2.4 1.4-2.8 0-1.6.4-3-1-2.6-2.6-.6-1.1-.1-2.2.8-2.8C9.4 6 11.9 3.4 12 3Z"/><path d="M12 14v7"/></svg>);
    default: return null;
  }
};

const BHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 md:pt-14">
      <div className="text-[13px] flex items-center gap-2">
        <a href="our-playrooms.html" className="font-hand italic text-peachDeep text-[18px] hover:text-ink transition">Our Playrooms</a>
        <span className="text-peachDeep/60 text-[16px]">›</span>
        <span className="font-hand italic text-peachDeep text-[18px]">Bumblebees</span>
      </div>
    </div>
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 md:pt-10 pb-16 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
      <div>
        <span className="font-hand italic text-peachDeep text-[24px]">Bumblebees, ages 2 to 3</span>
        <h1 className="font-display-tight mt-3 text-[44px] md:text-[68px] leading-[1.02] text-ink">
          A warm start for <em className="text-sageDeep">busy little bees.</em>
        </h1>
        <p className="mt-6 text-ink/75 text-[17px] md:text-[19px] leading-[1.65] max-w-[540px]">
          Our Bumblebees Room is a sunshine-filled space created especially for our 2 to 3 year olds, a place where children feel safe, settled, and truly cared for as they begin to find their independence.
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
      <div className="relative h-[400px] md:h-[520px]">
        <div className="absolute inset-0 blob-c bg-bumble/30"></div>
        <div className="absolute inset-8 blob-a bg-bumble"></div>
        <div className="absolute inset-0 flex items-center justify-center"><BumblebeeMascot size={250}/></div>
        <div className="absolute top-10 left-12 float-slower"><Flower size={60}/></div>
        <div className="absolute bottom-16 right-10 float-slow"><SunDoodle size={70}/></div>
        <div className="absolute bottom-24 left-12"><LeafDoodle size={44} fill="#FAF6F0" stroke="#2A3A2E"/></div>
        <StarDoodle className="absolute top-16 right-14" size={22} color="#2A3A2E"/>
        <SparkDoodle className="absolute bottom-28 left-1/3" size={16} color="#2A3A2E"/>
      </div>
    </div>
  </section>
);

const BKeyFacts = () => {
  const facts = [
    { k: "age", label: "Ages", value: "2 to 3" },
    { k: "ratio", label: "Ratio", value: "1:5" },
    { k: "children", label: "Up to", value: "18 children" },
    { k: "outdoor", label: "Their own", value: "Outdoor classroom" },
  ];
  return (
    <section className="bg-cream border-y border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x divide-sage/30 gap-y-6">
          {facts.map((f, i) => (
            <div key={i} className="flex items-center gap-3.5 md:justify-center md:px-4">
              <span className="shrink-0 w-12 h-12 rounded-full bg-bumble/25 border border-bumble/50 flex items-center justify-center"><FactIcon kind={f.k}/></span>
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

const BSessionTimes = () => {
  const cards = [
    { title: "Early Morning Service", time: "8:00am – 8:30am", bg: "bg-peach/50", icon: <SunDoodle size={46}/> },
    { title: "Morning Session", time: "8:30am – 1:30pm", bg: "bg-bumble/30", icon: <CloudDoodle size={50} color="#2A3A2E"/> },
    { title: "Afternoon Session", time: "1:30pm – 5:30pm", bg: "bg-eagles/25", icon: <RainbowDoodle size={56}/> },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Session Times</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          The shape of a <em className="text-sageDeep">Bumblebee day.</em>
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

const Banner = ({ tone = "peach", children, doodles }) => {
  const toneCls = tone === "sage" ? "bg-sage text-cream" : "bg-peach text-ink";
  return (
    <section className={`relative overflow-hidden ${toneCls}`}>
      <div className="absolute inset-0" aria-hidden="true">{doodles}</div>
      <div className="relative max-w-[920px] mx-auto px-4 md:px-8 py-16 md:py-24 text-center">{children}</div>
    </section>
  );
};

const BigStepsBanner = () => (
  <Banner tone="peach" doodles={
    <>
      <div className="absolute top-8 left-10 md:left-20 float-slower"><Ladybird size={56}/></div>
      <div className="absolute bottom-10 right-10 md:right-24 float-slow"><Flower size={56}/></div>
      <StarDoodle className="absolute top-14 right-1/4 hidden md:block" size={20}/>
      <SparkDoodle className="absolute bottom-14 left-1/3 hidden md:block" size={16}/>
    </>
  }>
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      At this special stage, little ones are taking big steps every day. Our nurturing team gently supports each child as they build confidence, find their voice, and begin to explore the world around them.
    </p>
  </Banner>
);

const BLearning = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Their Day</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Friendships found, <em className="text-sageDeep">confidence grown.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            Through play, laughter, and meaningful interactions, children form friendships, learn to express themselves, and grow in confidence within our warm and welcoming honeycomb haven. With access to large outdoor areas, our Bumblebees are free to explore, discover, and simply enjoy being little, knowing they are safe, valued, and supported every step of the way.
          </p>
        </div>
        <div className="order-first md:order-last">
          <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-bumble/30"></div>
            <div className="absolute inset-10 blob-a bg-bumble"></div>
            <div className="absolute top-10 left-10 float-slower"><HoneyJar size={86}/></div>
            <div className="absolute bottom-10 right-12 float-slow"><Flower size={64}/></div>
            <div className="absolute bottom-20 left-14"><Ladybird size={60}/></div>
            <StarDoodle className="absolute top-16 right-1/3" size={20} color="#2A3A2E"/>
            <SparkDoodle className="absolute top-24 right-12" size={16} color="#2A3A2E"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const OutdoorBanner = () => (
  <Banner tone="sage" doodles={
    <>
      <div className="absolute top-6 left-10 md:left-20 float-slow"><TreeDoodle size={96}/></div>
      <div className="absolute bottom-10 right-12 md:right-24 float-slower"><Bird size={60} fill="#F4C9A8"/></div>
      <div className="absolute top-16 right-1/4 hidden md:block"><LeafDoodle size={36} fill="none" stroke="#FAF6F0"/></div>
      <StarDoodle className="absolute bottom-16 left-1/3 hidden md:block" size={18} color="#FAF6F0"/>
    </>
  }>
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-cream max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      Our Bumblebees have their very own outdoor classroom, which provides exciting opportunities for active learning, creativity, and developing a connection with nature.
    </p>
  </Banner>
);

const StrongStartBanner = () => (
  <Banner tone="peach" doodles={
    <>
      <div className="absolute top-8 left-12 md:left-24 float-slower"><Flower size={50}/></div>
      <div className="absolute bottom-10 right-12 md:right-24 float-slow"><SunDoodle size={56} smiley/></div>
      <StarDoodle className="absolute top-16 right-1/4 hidden md:block" size={20}/>
      <SparkDoodle className="absolute bottom-16 left-1/4 hidden md:block" size={16}/>
    </>
  }>
    <p className="font-display italic text-[19px] md:text-[28px] leading-[1.42] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      Funded childcare may be available for eligible 2 year olds through the Strong Start Programme, and our team is here to help you understand the criteria and support you through the process.
    </p>
    <a href="parent-information.html#funded" className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Learn about funding <IconArrow size={16}/>
    </a>
  </Banner>
);

const Routines = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Routines</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Home routines, <em className="text-sageDeep">mirrored at nursery.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            We work in partnership with families to mirror home routines wherever possible, ensuring The Wendy House is a true extension of home. This helps children feel secure, supported, and understood, while giving parents peace of mind that their child's individual needs and routines are valued.
          </p>
        </div>
        <div className="order-first md:order-last">
          <div className="relative w-full max-w-[480px] h-[380px] md:h-[460px] mx-auto">
            <div className="absolute inset-0 blob-c bg-peach/40"></div>
            <div className="absolute inset-10 blob-a bg-peach"></div>
            <div className="absolute top-12 left-10 float-slower"><BedDoodle size={120}/></div>
            <div className="absolute top-14 right-12 float-slow"><MoonDoodle size={66}/></div>
            <StarDoodle className="absolute bottom-20 right-16" size={22} color="#2A3A2E"/>
            <StarDoodle className="absolute bottom-28 left-16" size={16} color="#2A3A2E"/>
            <SparkDoodle className="absolute top-1/2 left-12" size={16} color="#2A3A2E"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const BLunch = () => (
  <section className="bg-creamDeep/50">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="max-w-[680px]">
        <span className="font-hand italic text-peachDeep text-[22px]">Lunch and Snack</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          Flexibility <em className="text-sageDeep">for families.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
          Parents can choose to provide a packed lunch for their child or purchase a freshly prepared lunch on the day, offering flexibility for families while giving children the opportunity to explore new foods, flavours, and textures in a positive and social mealtime environment. Children are also provided a fresh AM and PM snack, with access to fruit and milk to keep them well fuelled and energised throughout the day.
        </p>
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-5">
        <div className="rounded-[28px] bg-bumble/25 border border-bumble/50 p-7 flex items-center gap-5">
          <span className="shrink-0 w-16 h-16 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center"><HoneyJar size={48}/></span>
          <div>
            <h3 className="font-display text-[22px] leading-tight text-ink">Packed or freshly prepared</h3>
            <p className="text-ink/70 text-[14px] mt-1">Choose what works for your family.</p>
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
    </div>
  </section>
);

const BGallery = () => {
  const items = [
    { caption: "Sensory play area", variant: 0 },
    { caption: "Outdoor classroom", variant: 1 },
    { caption: "Creative corner", variant: 2 },
  ];
  const Squig = ({ v }) => {
    const sets = [
      <g key="0"><circle cx="32" cy="44" r="10" fill="none" stroke="#E8B547" strokeWidth="2.4"/><circle cx="56" cy="40" r="7" fill="none" stroke="#7A9471" strokeWidth="2.4"/><path d="M18 64 Q40 54 78 62" stroke="#EBA47A" strokeWidth="2.2" fill="none" strokeLinecap="round"/></g>,
      <g key="1"><path d="M16 64 Q34 64 40 50 Q46 64 64 64 Q74 64 84 60" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/><circle cx="68" cy="30" r="9" fill="none" stroke="#E8B547" strokeWidth="2.4"/><path d="M30 50 V64 M30 56 L24 60 M30 56 L36 60" stroke="#5E7A57" strokeWidth="2.2" strokeLinecap="round"/></g>,
      <g key="2"><path d="M28 62 L28 34 L46 44 L28 34 L40 26" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="58" cy="36" r="8" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><path d="M52 30 L64 42 M64 30 L52 42" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/></g>,
    ];
    return <svg viewBox="0 0 100 90" className="w-full h-full" aria-hidden="true">{sets[v]}</svg>;
  };
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-10">
          <span className="font-hand italic text-peachDeep text-[22px]">Inside the room</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[44px] leading-[1.1]">
            A peek at the <em className="text-sageDeep">Bumblebees' world.</em>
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

const BOtherRooms = () => {
  const rooms = [
    { name: "Eagles", ages: "3 – 5 years", color: "#8FA876", soft: "bg-eagles/25", border: "border-eagles/50", Mascot: EagleMascot, href: "eagles.html" },
    { name: "Butterflies", ages: "0 – 2 years", color: "#C4B8A8", soft: "bg-butter/40", border: "border-butter/60", Mascot: ButterflyMascot, href: "butterflies.html" },
    { name: "Little Owls", ages: "0 – 2 years", color: "#F0B89A", soft: "bg-owl/40", border: "border-owl/60", Mascot: OwlMascot, href: "little-owls.html" },
  ];
  return (
    <section className="bg-creamDeep/50">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <span className="font-hand italic text-peachDeep text-[22px]">Explore more</span>
            <h2 className="font-display-tight mt-2 text-[30px] md:text-[42px] leading-[1.1]">
              Our other <em className="text-sageDeep">little worlds.</em>
            </h2>
          </div>
          <a href="our-playrooms.html" className="hidden md:inline-flex items-center gap-2 text-ink font-semibold hover:gap-3 transition-all">All playrooms <IconArrow size={16}/></a>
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

const BCTA = () => (
  <Banner tone="sage" doodles={
    <>
      <StarDoodle className="absolute top-12 left-1/4" size={26} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-16 right-1/4" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-10 left-1/3" size={20} color="#FAF6F0"/>
      <div className="absolute top-10 right-16 hidden md:block float-slow"><Flower size={50} petal="#FAF6F0"/></div>
      <div className="absolute bottom-12 left-16 hidden md:block float-slower"><CloudDoodle size={70} color="#FAF6F0"/></div>
      <div className="absolute top-16 left-1/3 hidden md:block"><RainbowDoodle size={70}/></div>
    </>
  }>
    <h2 className="font-display-tight text-[34px] md:text-[56px] leading-[1.05] text-cream max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
      Curious about a place for your <em className="text-bumble">little Bumblebee?</em>
    </h2>
    <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Book a Visit <IconArrow size={18}/>
    </a>
  </Banner>
);

const BumblebeesApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <BHeader />
      <BKeyFacts />
      <BSessionTimes />
      <BigStepsBanner />
      <BLearning />
      <OutdoorBanner />
      <StrongStartBanner />
      <Routines />
      <BLunch />
      <BGallery />
      <BOtherRooms />
      <BCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<BumblebeesApp />);
