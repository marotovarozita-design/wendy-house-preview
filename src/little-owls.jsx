// Little Owls room page — The Wendy House (opening Late-2026, register-interest led)

const MoonDoodle = ({ size = 56, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <path d="M44 8 C28 12 20 26 22 38 C24 50 36 56 50 50 C40 50 32 42 32 30 C32 22 36 14 44 8 Z"
      fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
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
const SunDoodle = ({ size = 56, className = "" }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="13" fill="#E8B547" stroke="#2A3A2E" strokeWidth="1.6"/>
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
    case "garden": return (<svg width={size} height={size} viewBox="0 0 24 24" {...s}><path d="M12 20v-6M12 14c-3 0-5-2-5-5 3 0 5 2 5 5ZM12 14c0-2.5 1.6-4.5 4-4.5C16 12 14.5 14 12 14Z"/><path d="M6 20h12"/></svg>);
    default: return null;
  }
};

const OwlHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 md:pt-14">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-cream text-[11px] font-semibold tracking-wide uppercase">
        <SparkDoodle size={12} color="#FAF6F0"/> Opening Late-2026
      </div>
      <div className="mt-4 text-[13px] flex items-center gap-2">
        <a href="our-playrooms.html" className="font-hand italic text-peachDeep text-[18px] hover:text-ink transition">Our Playrooms</a>
        <span className="text-peachDeep/60 text-[16px]">›</span>
        <span className="font-hand italic text-peachDeep text-[18px]">Little Owls</span>
      </div>
    </div>
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-7 md:pt-9 pb-16 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
      <div>
        <span className="font-hand italic text-peachDeep text-[24px]">Little Owls, ages 0 to 2</span>
        <h1 className="font-display-tight mt-3 text-[42px] md:text-[62px] leading-[1.04] text-ink">
          A cosy nest for your little owl <em className="text-sageDeep">to rest and grow.</em>
        </h1>
        <p className="mt-6 text-ink/75 text-[17px] md:text-[19px] leading-[1.65] max-w-[560px]">
          For many families, Little Owls is their child's first experience away from home. That's why we've created an intimate, magical space where children can feel safe, loved and completely at ease. With just 6 children in the room, every little one is surrounded by familiar faces, gentle encouragement, and caring adults who take the time to understand what makes them unique.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#register" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
            Register Interest <IconArrow size={18}/>
          </a>
          <a href="our-playrooms.html" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent border-2 border-ink text-ink font-semibold hover:bg-ink hover:text-cream transition">
            All Playrooms
          </a>
        </div>
      </div>
      <div className="relative h-[400px] md:h-[520px]">
        <div className="absolute inset-0 blob-c bg-owl/40"></div>
        <div className="absolute inset-8 blob-a bg-owl"></div>
        <div className="absolute inset-0 flex items-center justify-center"><OwlMascot size={250}/></div>
        <div className="absolute top-10 left-12 float-slower"><MoonDoodle size={70}/></div>
        <div className="absolute bottom-20 right-12 float-slow"><LeafDoodle size={46} fill="#FAF6F0" stroke="#2A3A2E"/></div>
        <StarDoodle className="absolute top-16 right-14" size={24} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-24 left-14" size={18} color="#FAF6F0"/>
        <StarDoodle className="absolute top-1/2 right-20" size={14} color="#FAF6F0"/>
        <SparkDoodle className="absolute bottom-32 left-1/3" size={16} color="#FAF6F0"/>
      </div>
    </div>
  </section>
);

const Banner = ({ tone = "peach", children, doodles }) => {
  const toneCls = tone === "sage" ? "bg-sage text-cream" : "bg-peach text-ink";
  return (
    <section className={`relative overflow-hidden ${toneCls}`}>
      <div className="absolute inset-0" aria-hidden="true">{doodles}</div>
      <div className="relative max-w-[920px] mx-auto px-4 md:px-8 py-16 md:py-24 text-center">{children}</div>
    </section>
  );
};

const OpeningSoonBanner = () => (
  <Banner tone="sage" doodles={
    <>
      <StarDoodle className="absolute top-12 left-1/4 hidden md:block" size={24} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-16 right-1/4 hidden md:block" size={18} color="#FAF6F0"/>
      <div className="absolute top-10 left-12 hidden md:block float-slow"><CloudDoodle size={64} color="#FAF6F0"/></div>
      <div className="absolute bottom-12 right-16 hidden md:block float-slower"><CloudDoodle size={76} color="#FAF6F0"/></div>
      <div className="absolute top-14 right-1/4 hidden md:block float-slow"><OwlMascot size={70}/></div>
      <SparkDoodle className="absolute bottom-20 left-1/3 hidden md:block" size={16} color="#FAF6F0"/>
    </>
  }>
    <h2 className="font-display-tight text-[30px] md:text-[48px] leading-[1.08] text-cream max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
      Our Little Owl room is opening <em className="text-bumble">Late-2026.</em>
    </h2>
    <p className="mt-5 text-cream/85 text-[16px] md:text-[18px] max-w-[600px] mx-auto leading-relaxed">
      Carefully prepared and thoughtfully designed, this newly refurbished space is welcoming early interest from families.
    </p>
    <a href="#register" className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Register Interest <IconArrow size={16}/>
    </a>
  </Banner>
);

const OwlKeyFacts = () => {
  const facts = [
    { k: "age", label: "Ages", value: "0 to 2" },
    { k: "ratio", label: "Ratio", value: "1:3" },
    { k: "children", label: "Just", value: "6 children" },
    { k: "garden", label: "Their own", value: "Outdoor garden" },
  ];
  return (
    <section className="bg-cream border-y border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x divide-sage/30 gap-y-6">
          {facts.map((f, i) => (
            <div key={i} className="flex items-center gap-3.5 md:justify-center md:px-4">
              <span className="shrink-0 w-12 h-12 rounded-full bg-owl/40 border border-owl/70 flex items-center justify-center"><FactIcon kind={f.k}/></span>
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

const OwlSessionTimes = () => {
  const cards = [
    { title: "Early Morning Service", time: "8:00am – 8:30am", bg: "bg-peach/50", icon: <SunDoodle size={46}/> },
    { title: "Morning Session", time: "8:30am – 1:30pm", bg: "bg-owl/45", icon: <CloudDoodle size={50} color="#2A3A2E"/> },
    { title: "Afternoon Session", time: "1:30pm – 5:30pm", bg: "bg-eagles/25", icon: <RainbowDoodle size={56}/> },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Session Times</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          A peaceful <em className="text-sageDeep">Little Owl day.</em>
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

const TheSpace = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">The Room</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Calm, cosy, and <em className="text-sageDeep">never rushed.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7]">
            We've created a calm and nurturing space where children are never rushed and never lost in the crowd. Instead, they are surrounded by familiar faces, gentle encouragement, and caring adults who take the time to understand what makes them unique. Every detail of the Little Owl room has been thoughtfully chosen to create a peaceful, nurturing environment for our youngest children. From soft tones to gentle textures, the room offers a sense of warmth and security from the very first moment.
          </p>
        </div>
        <div className="order-first md:order-last">
          <div className="relative w-full max-w-[480px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-owl/40"></div>
            <div className="absolute inset-10 blob-a bg-owl"></div>
            <div className="absolute top-10 left-10 float-slower"><Cushion size={96}/></div>
            <div className="absolute top-14 right-12 float-slow"><MoonDoodle size={64}/></div>
            <div className="absolute bottom-14 left-1/3"><Bird size={64} fill="#7A9471"/></div>
            <StarDoodle className="absolute bottom-20 right-16" size={22} color="#FAF6F0"/>
            <SparkDoodle className="absolute top-1/2 left-12" size={16} color="#FAF6F0"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const OutdoorGardenBanner = () => (
  <Banner tone="peach" doodles={
    <>
      <div className="absolute top-8 left-10 md:left-20 float-slow"><TreeDoodle size={90}/></div>
      <div className="absolute bottom-10 right-12 md:right-24 float-slower"><Bird size={56} fill="#7A9471"/></div>
      <div className="absolute top-16 right-1/4 hidden md:block"><LeafDoodle size={36} fill="#7A9471" stroke="#2A3A2E"/></div>
      <StarDoodle className="absolute bottom-16 left-1/3 hidden md:block" size={18}/>
      <SparkDoodle className="absolute top-20 left-1/4 hidden md:block" size={16}/>
    </>
  }>
    <p className="font-display italic text-[20px] md:text-[30px] leading-[1.4] text-ink max-w-[820px] mx-auto" style={{textWrap: 'pretty'}}>
      Our tiniest explorers have a garden of their very own, a safe, cosy outdoor space where they can feel the breeze and enjoy their first little adventures.
    </p>
  </Banner>
);

// ---- REGISTER INTEREST FORM ----
const RegField = ({ label, children, optional }) => (
  <label className="block">
    <span className="block text-[12px] uppercase tracking-wider font-bold text-ink/65 mb-2">
      {label} {optional && <span className="text-ink/40 normal-case tracking-normal font-medium italic">(optional)</span>}
    </span>
    {children}
  </label>
);
const regInput = "w-full px-4 py-3 rounded-2xl bg-cream border border-ink/15 text-ink text-[15px] placeholder:text-ink/40 focus:outline-none focus:border-sageDeep focus:ring-2 focus:ring-sage/30 transition";

const RegisterForm = () => {
  const [sent, setSent] = React.useState(false);
  const [data, setData] = React.useState({ name: "", email: "", dob: "", start: "", phone: "", message: "" });
  const ch = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    console.log("Wendy House — Little Owls register interest:", data);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <RegField label="Parent name"><input required className={regInput} value={data.name} onChange={ch("name")} placeholder="Your full name"/></RegField>
        <RegField label="Email"><input required type="email" className={regInput} value={data.email} onChange={ch("email")} placeholder="you@email.com"/></RegField>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <RegField label="Child's date of birth"><input required type="date" className={regInput} value={data.dob} onChange={ch("dob")}/></RegField>
        <RegField label="Preferred start date"><input type="month" className={regInput} value={data.start} onChange={ch("start")}/></RegField>
      </div>
      <RegField label="Phone" optional><input type="tel" className={regInput} value={data.phone} onChange={ch("phone")} placeholder="07000 000 000"/></RegField>
      <RegField label="Message" optional><textarea rows={4} className={regInput + " resize-none"} value={data.message} onChange={ch("message")} placeholder="Anything you'd like us to know about your little owl?"/></RegField>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
          Register Interest <IconArrow size={16}/>
        </button>
        {sent && <span className="font-hand italic text-sageDeep text-[20px]">Thank you — you're on the list ✦</span>}
      </div>
    </form>
  );
};

const EarlyInterest = () => (
  <section id="register" className="bg-creamDeep/50 scroll-mt-20">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div>
          <span className="font-hand italic text-peachDeep text-[22px]">Register Interest</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
            Be among <em className="text-sageDeep">the first.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[480px]">
            We are now welcoming early interest. If you would like to be among the first to secure a place or arrange a visit when the room opens, we would love to hear from you.
          </p>
          <div className="mt-8 relative w-full max-w-[360px] h-[220px] hidden md:block">
            <div className="absolute inset-0 blob-a bg-owl/40"></div>
            <div className="absolute inset-0 flex items-center justify-center"><OwlMascot size={150}/></div>
            <StarDoodle className="absolute top-4 right-8" size={20} color="#2A3A2E"/>
            <MoonDoodle className="absolute bottom-4 left-6" size={48}/>
          </div>
        </div>
        <div className="rounded-[32px] bg-cream border-2 border-sage/40 p-6 md:p-8 shadow-card relative overflow-hidden">
          <div className="absolute -top-3 -right-3 opacity-30 rotate-12"><StarDoodle size={32} color="#7A9471"/></div>
          <RegisterForm />
        </div>
      </div>
    </div>
  </section>
);

const OwlGallery = () => {
  const items = ["The cosy nest", "Outdoor garden", "Quiet corner"];
  const Squig = ({ v }) => {
    const sets = [
      <g key="0"><path d="M34 56 C24 48 24 38 34 38 C44 38 44 48 34 56 Z" fill="none" stroke="#EBA47A" strokeWidth="2.4"/><circle cx="58" cy="42" r="8" fill="none" stroke="#7A9471" strokeWidth="2.4"/><path d="M20 66 H80" stroke="#C4B8A8" strokeWidth="2" strokeLinecap="round"/></g>,
      <g key="1"><path d="M16 64 Q34 64 40 50 Q46 64 64 64 Q74 64 84 60" stroke="#7A9471" strokeWidth="2.4" fill="none" strokeLinecap="round"/><circle cx="68" cy="30" r="9" fill="none" stroke="#E8B547" strokeWidth="2.4"/><path d="M30 50 V64 M30 56 L24 60 M30 56 L36 60" stroke="#5E7A57" strokeWidth="2.2" strokeLinecap="round"/></g>,
      <g key="2"><path d="M40 30 C24 34 20 46 30 54 C26 44 32 38 40 36 C36 42 38 50 46 52 C54 46 52 34 40 30 Z" fill="none" stroke="#EBA47A" strokeWidth="2.2"/><path d="M56 36 Q64 32 68 40" stroke="#7A9471" strokeWidth="2.2" fill="none" strokeLinecap="round"/><path d="M22 66 H78" stroke="#C4B8A8" strokeWidth="2" strokeLinecap="round"/></g>,
    ];
    return <svg viewBox="0 0 100 90" className="w-full h-full" aria-hidden="true">{sets[v]}</svg>;
  };
  return (
    <section className="bg-cream">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="text-center mb-10">
          <span className="font-hand italic text-peachDeep text-[22px]">A first look</span>
          <h2 className="font-display-tight mt-2 text-[32px] md:text-[44px] leading-[1.1]">
            The Little Owls' <em className="text-sageDeep">nest, taking shape.</em>
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5 md:gap-6">
          {items.map((cap, i) => (
            <figure key={i}>
              <div className="relative bg-cream rounded-[20px] border-2 border-sage/40 aspect-[4/3] p-5 overflow-hidden">
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink text-cream text-[10px] font-semibold tracking-wide uppercase">
                  <SparkDoodle size={10} color="#FAF6F0"/> Coming Soon
                </span>
                <div className="h-full flex items-center justify-center opacity-80"><Squig v={i}/></div>
              </div>
              <figcaption className="mt-3 text-center text-[13.5px] italic text-ink/65">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

const OwlOtherRooms = () => {
  const rooms = [
    { name: "Eagles", ages: "3 – 5 years", color: "#8FA876", soft: "bg-eagles/25", border: "border-eagles/50", Mascot: EagleMascot, href: "eagles.html" },
    { name: "Bumblebees", ages: "2 – 3 years", color: "#E8B547", soft: "bg-bumble/25", border: "border-bumble/50", Mascot: BumblebeeMascot, href: "bumblebees.html" },
    { name: "Butterflies", ages: "0 – 2 years", color: "#C4B8A8", soft: "bg-butter/40", border: "border-butter/60", Mascot: ButterflyMascot, href: "butterflies.html" },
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

const OwlCTA = () => (
  <Banner tone="sage" doodles={
    <>
      <StarDoodle className="absolute top-12 left-1/4" size={26} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-16 right-1/4" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-10 left-1/3" size={20} color="#FAF6F0"/>
      <div className="absolute top-10 right-16 hidden md:block float-slow"><MoonDoodle size={56}/></div>
      <div className="absolute bottom-12 left-16 hidden md:block float-slower"><CloudDoodle size={70} color="#FAF6F0"/></div>
      <div className="absolute top-16 left-1/3 hidden md:block"><OwlMascot size={64}/></div>
    </>
  }>
    <h2 className="font-display-tight text-[34px] md:text-[56px] leading-[1.05] text-cream max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
      Want to know more <em className="text-bumble">before the room opens?</em>
    </h2>
    <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
      Get in Touch <IconArrow size={18}/>
    </a>
  </Banner>
);

const LittleOwlsApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <OwlHeader />
      <OpeningSoonBanner />
      <OwlKeyFacts />
      <OwlSessionTimes />
      <TheSpace />
      <OutdoorGardenBanner />
      <EarlyInterest />
      <OwlGallery />
      <OwlOtherRooms />
      <OwlCTA />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<LittleOwlsApp />);
