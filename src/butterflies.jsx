// Butterflies room page — The Wendy House

const HeartLittle = ({ size = 40, fill = "#EBA47A", className = "" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} className={className} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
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
const Teddy = ({ size = 80, className = "" }) => (
  <svg viewBox="0 0 70 76" width={size} height={size * 76/70} className={className} aria-hidden="true">
    <circle cx="18" cy="14" r="9" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.8"/>
    <circle cx="52" cy="14" r="9" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.8"/>
    <circle cx="18" cy="14" r="4" fill="#FAF6F0"/>
    <circle cx="52" cy="14" r="4" fill="#FAF6F0"/>
    <circle cx="35" cy="30" r="18" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.8"/>
    <ellipse cx="35" cy="34" rx="8" ry="7" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.2"/>
    <circle cx="29" cy="27" r="1.8" fill="#2A3A2E"/><circle cx="41" cy="27" r="1.8" fill="#2A3A2E"/>
    <circle cx="35" cy="31" r="2" fill="#2A3A2E"/>
    <path d="M35 33 Q32 36 30 35 M35 33 Q38 36 40 35" stroke="#2A3A2E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M20 46 Q35 58 50 46 V64 Q35 72 20 64 Z" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="35" cy="56" r="5" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.2"/>
  </svg>
);
const Cushion = ({ size = 72, className = "" }) => (
  <svg viewBox="0 0 70 60" width={size} height={size * 60/70} className={className} aria-hidden="true">
    <path d="M12 12 Q35 6 58 12 Q64 30 58 48 Q35 54 12 48 Q6 30 12 12 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M12 12 L20 20 M58 12 L50 20 M12 48 L20 40 M58 48 L50 40" stroke="#2A3A2E" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="35" cy="30" r="5" fill="none" stroke="#2A3A2E" strokeWidth="1.3"/>
  </svg>
);
const Bird = ({ size = 52, className = "", fill = "#7A9471" }) => (
  <svg viewBox="0 0 60 40" width={size} height={size * 40/60} className={className} aria-hidden="true">
    <path d="M10 28 C8 18 18 10 28 12 C32 6 42 6 46 12 C54 12 56 22 50 26 C52 32 44 36 36 32 C30 36 18 36 14 32 C10 32 8 30 10 28 Z" fill={fill} stroke="#2A3A2E" strokeWidth="1.6"/>
    <circle cx="42" cy="16" r="1.4" fill="#2A3A2E"/>
    <path d="M48 18 L56 16" stroke="#E8B547" strokeWidth="2" strokeLinecap="round"/>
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

const FactIcon = ({ kind, size = 26 }) => {
  const s = { fill: "none", stroke: "#2A3A2E", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (kind) {
    case "age": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="12" cy="7" r="3.2"/><path d="M5.5 21c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/></svg>);
    case "ratio": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="8" cy="9" r="2.4"/><circle cx="16" cy="9" r="2.4"/><path d="M3.5 19c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5M12.5 19c.4-2.2 2.2-3.8 4.4-3.8 2 0 3.6 1.4 3.6 3.8"/></svg>);
    case "children": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="12" cy="6" r="2.6"/><path d="M12 8.6V14M7 11l5-1 5 1M9 21l3-7 3 7"/></svg>);
    case "routine": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>);
    default: return null;
  }
};

const ButHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 md:pt-14">
      <div className="text-[13px] flex items-center gap-2">
        <a href="our-playrooms.html" className="font-hand italic text-peachDeep text-[18px] hover:text-ink transition">Our Playrooms</a>
        <span className="text-peachDeep/60 text-[16px]">›</span>
        <span className="font-hand italic text-peachDeep text-[18px]">Butterflies</span>
      </div>
    </div>
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 md:pt-10 pb-16 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
      <div>
        <span className="font-hand italic text-peachDeep text-[24px]">Butterflies, ages 0 to 2</span>
        <h1 className="font-display-tight mt-3 text-[44px] md:text-[68px] leading-[1.02] text-ink">
          Where tiny wings <em className="text-sageDeep">begin to flutter.</em>
        </h1>
        <p className="mt-6 text-ink/75 text-[17px] md:text-[19px] leading-[1.65] max-w-[540px]">
          In our Butterflies Room, every cuddle, every first word, first step and moment of discovery matters. With just 9 children and a dedicated member of our Wendy House Family for every 3 little ones, there is always time for a comforting cuddle and a familiar face.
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
        <div className="absolute inset-0 blob-c bg-butter/40"></div>
        <div className="absolute inset-8 blob-a bg-butter"></div>
        <div className="absolute inset-0 flex items-center justify-center"><ButterflyMascot size={250}/></div>
        <div className="absolute top-12 left-12 float-slower"><LeafDoodle size={48} fill="#7A9471" stroke="#2A3A2E"/></div>
        <div className="absolute bottom-16 right-12 float-slow"><HeartLittle size={44}/></div>
        <div className="absolute bottom-24 left-12"><Flower size={52}/></div>
        <StarDoodle className="absolute top-16 right-14" size={22} color="#2A3A2E"/>
        <SparkDoodle className="absolute bottom-28 left-1/3" size={16} color="#2A3A2E"/>
      </div>
    </div>
  </section>
);

const ButKeyFacts = () => {
  const facts = [
    { k: "age", label: "Ages", value: "0 to 2" },
    { k: "ratio", label: "Ratio", value: "1:3" },
    { k: "children", label: "Just", value: "9 children" },
    { k: "routine", label: "Always", value: "Tailored routines" },
  ];
  return (
    <section className="bg-cream border-y border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x divide-sage/30 gap-y-6">
          {facts.map((f, i) => (
            <div key={i} className="flex items-center gap-3.5 md:justify-center md:px-4">
              <span className="shrink-0 w-12 h-12 rounded-full bg-butter/40 border border-butter/70 flex items-center justify-center"><FactIcon kind={f.k}/></span>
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

const ButSessionTimes = () => {
  const cards = [
    { title: "Early Morning Service", time: "8:00am – 8:30am", bg: "bg-peach/50", icon: <SunDoodle size={46}/> },
    { title: "Morning Session", time: "8:30am – 1:30pm", bg: "bg-butter/40", icon: <CloudDoodle size={50} color="#2A3A2E"/> },
    { title: "Afternoon Session", time: "1:30pm – 5:30pm", bg: "bg-eagles/25", icon: <RainbowDoodle size={56}/> },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Session Times</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          A gentle <em className="text-sageDeep">Butterfly day.</em>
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

const CareConnection = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Their World</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Time for cuddles, <em className="text-sageDeep">time for discovery.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            We take the time to learn their quirks, celebrate their milestones, soothe their tears and share in their joy, creating bonds that help them feel secure enough to explore, learn, and thrive. We strive to create the same warmth, comfort, and sense of belonging that they feel at home, so that every child knows they are valued, every parent feels reassured, and every family feels part of The Wendy House.
          </p>
        </div>
        <div className="order-first md:order-last">
          <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-peach/40"></div>
            <div className="absolute inset-10 blob-a bg-peach"></div>
            <div className="absolute top-10 left-10 float-slower"><Teddy size={120}/></div>
            <div className="absolute bottom-10 right-12 float-slow"><Cushion size={96}/></div>
            <div className="absolute bottom-20 left-14"><HeartLittle size={46}/></div>
            <StarDoodle className="absolute top-16 right-1/3" size={20} color="#2A3A2E"/>
            <SparkDoodle className="absolute top-24 right-12" size={16} color="#2A3A2E"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const IndividualRoutinesBanner = () => (
  <Banner tone="peach" doodles={
    <>
      <div className="absolute top-8 left-10 md:left-20 float-slower"><HeartLittle size={44}/></div>
      <div className="absolute bottom-10 right-10 md:right-24 float-slow"><Cushion size={64}/></div>
      <StarDoodle className="absolute top-14 right-1/4 hidden md:block" size={20}/>
      <SparkDoodle className="absolute bottom-14 left-1/3 hidden md:block" size={16}/>
      <div className="absolute top-20 left-1/4 hidden md:block"><Flower size={40}/></div>
    </>
  }>
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      We follow each child's individual routine, working closely with you to mirror home comforts as much as possible. From quiet cuddles and sensory play to early exploration and discovery, every experience is thoughtfully shaped around your baby's needs and stage of development.
    </p>
  </Banner>
);

const ButLunch = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="max-w-[700px]">
        <span className="font-hand italic text-peachDeep text-[22px]">Lunch and Snack</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          Home routines, <em className="text-sageDeep">honoured at every meal.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
          We understand that the youngest children thrive on familiarity, routine, and the comforts of home. During these precious early years, mealtimes are about so much more than food, they are moments of connection, security, and reassurance. Families provide their child's lunch and snacks, allowing us to follow feeding routines that are familiar to each child and reflect the practices established at home. Whether it's a favourite snack or a bottle prepared in a particular way, we work closely with parents to ensure every child's needs are met with care and consistency.
        </p>
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-5">
        <div className="rounded-[28px] bg-butter/40 border border-butter/70 p-7 flex items-center gap-5">
          <span className="shrink-0 w-16 h-16 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center"><Teddy size={52}/></span>
          <div>
            <h3 className="font-display text-[22px] leading-tight text-ink">Parent-provided lunches</h3>
            <p className="text-ink/70 text-[14px] mt-1">Following each child's feeding routine.</p>
          </div>
        </div>
        <div className="rounded-[28px] bg-peach/50 border border-peachDeep/30 p-7 flex items-center gap-5">
          <span className="shrink-0 w-16 h-16 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center"><LeafDoodle size={40} fill="#7A9471" stroke="#2A3A2E"/></span>
          <div>
            <h3 className="font-display text-[22px] leading-tight text-ink">Fresh milk &amp; fruit</h3>
            <p className="text-ink/70 text-[14px] mt-1">Age-appropriate, throughout the day.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AllergyBanner = () => (
  <Banner tone="sage" doodles={
    <>
      <div className="absolute top-8 left-10 md:left-20 float-slow"><LeafDoodle size={40} fill="none" stroke="#FAF6F0"/></div>
      <div className="absolute bottom-10 right-12 md:right-24 float-slower"><Bird size={56} fill="#F4C9A8"/></div>
      <StarDoodle className="absolute top-16 right-1/4 hidden md:block" size={18} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-16 left-1/3 hidden md:block" size={16} color="#FAF6F0"/>
    </>
  }>
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-cream max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      This approach also provides peace of mind for families, helping to minimise the risk of unidentified allergens while ensuring children enjoy foods that are safe, suitable, and familiar to them. By continuing the routines children know and trust, we create a seamless bridge between home and nursery.
    </p>
  </Banner>
);

const ButGallery = () => {
  const items = [
    { caption: "Soft play corner", variant: 0 },
    { caption: "Sensory exploration area", variant: 1 },
    { caption: "Quiet cuddle space", variant: 2 },
  ];
  const Squig = ({ v }) => {
    const sets = [
      <g key="0"><rect x="22" y="40" width="22" height="22" rx="6" fill="none" stroke="#7A9471" strokeWidth="2.4"/><circle cx="58" cy="46" r="9" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><path d="M16 66 H82" stroke="#C4B8A8" strokeWidth="2.2" strokeLinecap="round"/></g>,
      <g key="1"><circle cx="34" cy="40" r="9" fill="none" stroke="#E8B547" strokeWidth="2.4"/><circle cx="56" cy="48" r="7" fill="none" stroke="#7A9471" strokeWidth="2.4"/><path d="M20 64 Q40 56 78 62" stroke="#EBA47A" strokeWidth="2.2" fill="none" strokeLinecap="round"/></g>,
      <g key="2"><path d="M34 56 C24 48 24 38 34 38 C44 38 44 48 34 56 Z" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><path d="M50 40 Q60 34 66 42 Q60 50 50 46" fill="none" stroke="#7A9471" strokeWidth="2.4" strokeLinecap="round"/><path d="M20 66 H80" stroke="#C4B8A8" strokeWidth="2" strokeLinecap="round"/></g>,
    ];
    return <svg viewBox="0 0 100 90" className="w-full h-full" aria-hidden="true">{sets[v]}</svg>;
  };
  return (
    <section className="bg-creamDeep/50">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-10">
          <span className="font-hand italic text-peachDeep text-[22px]">Inside the room</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[44px] leading-[1.1]">
            A peek at the <em className="text-sageDeep">Butterflies' world.</em>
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

const ButOtherRooms = () => {
  const rooms = [
    { name: "Eagles", ages: "3 – 5 years", color: "#8FA876", soft: "bg-eagles/25", border: "border-eagles/50", Mascot: EagleMascot, href: "eagles.html" },
    { name: "Bumblebees", ages: "2 – 3 years", color: "#E8B547", soft: "bg-bumble/25", border: "border-bumble/50", Mascot: BumblebeeMascot, href: "bumblebees.html" },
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

const ButCTA = () => (
  <Banner tone="sage" doodles={
    <>
      <StarDoodle className="absolute top-12 left-1/4" size={26} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-16 right-1/4" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-10 left-1/3" size={20} color="#FAF6F0"/>
      <div className="absolute top-10 right-16 hidden md:block float-slow"><HeartLittle size={42} fill="#FAF6F0"/></div>
      <div className="absolute bottom-12 left-16 hidden md:block float-slower"><CloudDoodle size={70} color="#FAF6F0"/></div>
      <div className="absolute top-16 left-1/3 hidden md:block"><RainbowDoodle size={70}/></div>
    </>
  }>
    <h2 className="font-display-tight text-[34px] md:text-[56px] leading-[1.05] text-cream max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
      Curious about a place for your <em className="text-bumble">little Butterfly?</em>
    </h2>
    <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Book a Visit <IconArrow size={18}/>
    </a>
  </Banner>
);

const ButterfliesApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <ButHeader />
      <ButKeyFacts />
      <ButSessionTimes />
      <CareConnection />
      <IndividualRoutinesBanner />
      <ButLunch />
      <AllergyBanner />
      <ButGallery />
      <ButOtherRooms />
      <ButCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<ButterfliesApp />);
