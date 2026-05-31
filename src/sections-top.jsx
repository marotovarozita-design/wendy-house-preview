// Top sections: TopBar, Header, Hero, About

const TopBar = () => (
  <div className="bg-creamDeep/70 text-ink/80 text-[12px] md:text-[13px] border-b border-ink/5">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-9 flex items-center justify-between gap-4">
      <div className="flex items-center gap-5 min-w-0">
        <span className="hidden md:inline-flex items-center gap-1.5"><IconPin size={14} stroke={1.6}/> 51 Muirend Road, Perth PH1 1JD</span>
        <a href="mailto:LL-hqnurseries@outlook.com" className="inline-flex items-center gap-1.5 hover:text-sageDeep truncate">
          <IconMail size={14} stroke={1.6}/> LL-hqnurseries@outlook.com
        </a>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="hidden sm:inline-flex items-center gap-1.5 hover:text-sageDeep">
          <IconFB size={14} stroke={1.6}/> Follow us on Facebook
        </a>
        <a href="#" className="inline-flex items-center gap-1.5 hover:text-sageDeep" title="Famly app">
          <span className="w-4 h-4 rounded-full bg-sage text-cream text-[9px] font-bold inline-flex items-center justify-center">F</span>
          <span className="hidden sm:inline">Famly</span>
        </a>
      </div>
    </div>
  </div>
);

// {/* LOGO PLACEHOLDER — swap with real logo when available */}
const Logo = ({ light = false }) => (
  <a href="index.html" className={`inline-flex items-center gap-2 ${light ? "text-cream" : "text-ink"}`}>
    <span className={`w-9 h-9 rounded-full flex items-center justify-center ${light ? "bg-cream/10" : "bg-sage/10"}`}>
      <HouseDoodle size={22} color={light ? "#FAF6F0" : "#2A3A2E"} />
    </span>
    <span className="font-display text-[22px] md:text-[24px] leading-none tracking-tight" style={{fontWeight: 600}}>
      The Wendy House
    </span>
  </a>
);

const NAV = [
  { label: "Home", href: "index.html" },
  { label: "Our Purpose", href: "our-purpose.html" },
  { label: "A Day at The Wendy House", href: "a-day.html" },
  { label: "The Wendy House Family", href: "the-family.html" },
  { label: "Our Playrooms", href: "our-playrooms.html" },
  { label: "Parent Information", href: "parent-information.html" },
  { label: "Contact", href: "contact.html" },
];

// True when the current page is the homepage (index.html or site root).
const isHomePage = (() => {
  const file = window.location.pathname.split("/").pop();
  return file === "" || file === "index.html";
})();

// "Book a Visit" target: scroll to the on-page enquiry form on the homepage,
// otherwise send visitors to the dedicated contact page.
const bookHref = isHomePage ? "#book" : "contact.html";

Object.assign(window, { NAV, isHomePage, bookHref });

const Header = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-ink/5">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[72px] md:h-[84px] flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-6 text-[14px]">
          {NAV.map((n,i) => (
            <a key={i} href={n.href} className={`relative whitespace-nowrap hover:text-sageDeep transition ${i===0 ? "text-ink font-semibold" : "text-ink/75"}`}>
              {n.label}
              {i===0 && <span className="absolute -bottom-1.5 left-0 right-0"><Squiggle w={40} h={6} color="#7A9471" className="w-full h-1.5"/></span>}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={bookHref} className="hidden md:inline-flex whitespace-nowrap items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-cream text-[14px] font-semibold hover:bg-sageDeep transition shadow-soft">
            Book a Visit <IconArrow size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-full hover:bg-ink/5" aria-label="Menu">
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-ink/5 bg-cream">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((n,i) => (
              <a key={i} href={n.href} className="py-2 text-[15px] text-ink/80 hover:text-sageDeep">{n.label}</a>
            ))}
            <a href={bookHref} className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-sage text-cream font-semibold">
              Book a Visit <IconArrow size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 md:pt-16 pb-20 md:pb-28 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
      {/* LEFT */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peach/40 text-ink/80 text-[12px] font-semibold tracking-wide uppercase">
          <SparkDoodle size={12}/> Now welcoming families
        </div>
        <h1 className="font-display-tight mt-5 text-[42px] md:text-[64px] leading-[1.02] text-ink">
          Where your child is
          <span className="relative inline-block px-1">
            <span className="relative z-10 italic"> the beating heart </span>
            <span className="absolute inset-x-0 bottom-1 h-3 bg-peach/70 -z-0 rounded-full"></span>
          </span>
          of our magical setting.
        </h1>
        <p className="mt-6 text-ink/75 text-[17px] md:text-[19px] max-w-[520px] leading-relaxed">
          A private nursery in Perth caring for children from <span className="font-semibold text-ink">3 months to 5 years</span>.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={bookHref} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
            Book a Visit <IconArrow size={18} />
          </a>
          <a href="#rooms" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent border-2 border-ink text-ink font-semibold hover:bg-ink hover:text-cream transition">
            Discover Our Playrooms
          </a>
        </div>
        <div className="mt-10 flex items-center gap-6 text-[13px] text-ink/70">
          <span className="inline-flex items-center gap-2"><IconCheck size={16} className="text-sage"/> Funded hours available</span>
          <span className="inline-flex items-center gap-2"><IconCheck size={16} className="text-sage"/> Eco-conscious care</span>
        </div>

        {/* scattered doodles */}
        <PencilDoodle className="absolute -top-4 -left-2 rotate-[-18deg] hidden md:block" size={56}/>
        <RainbowDoodle className="absolute top-2 right-0 hidden md:block" size={64}/>
      </div>

      {/* RIGHT — organic blob composition */}
      <div className="relative h-[420px] md:h-[560px]">
        {/* big blob */}
        <div className="absolute inset-0 blob-a bg-sage/25"></div>
        <div className="absolute inset-6 blob-b bg-sage/40"></div>
        <div className="absolute inset-14 blob-c bg-sage"></div>

        {/* dotted orbit */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 8 50 Q 50 -2 92 50 Q 50 102 8 50" stroke="#2A3A2E" strokeWidth="0.3" strokeDasharray="0.4 1.6" fill="none" opacity="0.4"/>
        </svg>

        {/* layered illustrations */}
        <div className="absolute top-6 left-10 float-slower">
          <BirdDoodle size={66}/>
        </div>
        <div className="absolute top-20 right-8 rotate-[12deg] float-slow">
          <LeafDoodle size={50} fill="#7A9471" stroke="#2A3A2E"/>
        </div>
        <div className="absolute bottom-24 left-8 float-slow">
          <WateringCanDoodle size={120}/>
        </div>
        <div className="absolute bottom-10 right-10 float-slower">
          <BlockDoodle size={68}/>
        </div>
        <div className="absolute top-1/2 right-20 -translate-y-1/2">
          <LeafDoodle size={36} fill="#F4C9A8" stroke="#2A3A2E"/>
        </div>
        <StarDoodle className="absolute top-10 right-24" size={22} color="#FAF6F0"/>
        <StarDoodle className="absolute bottom-20 right-32" size={16} color="#FAF6F0"/>
        <CloudDoodle className="absolute top-2 right-1/3" size={56} color="#FAF6F0"/>

        {/* badge */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 bg-cream rounded-2xl shadow-card px-5 py-3 flex items-center gap-3 border border-ink/5">
          <div className="w-10 h-10 rounded-full bg-bumble/30 flex items-center justify-center">
            <IconHeart size={18} className="text-sageDeep"/>
          </div>
          <div className="text-[12px] leading-tight">
            <div className="font-semibold text-ink">Newly opened</div>
            <div className="text-ink/60">Under new ownership · 31 March 2026</div>
          </div>
        </div>
      </div>
    </div>

    {/* cloud divider out */}
    <CloudDivider fill="#F2EAD9" className="absolute bottom-0 left-0 right-0"/>
  </section>
);

const AboutBlock = () => (
  <section className="bg-creamDeep relative">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      {/* LEFT — illustrated blob */}
      <div className="relative h-[420px] md:h-[520px] order-2 md:order-1">
        <div className="absolute inset-0 blob-c bg-peach/40"></div>
        <div className="absolute inset-10 blob-a bg-peach"></div>
        <div className="absolute top-10 left-10 float-slower">
          <TreeDoodle size={120}/>
        </div>
        <div className="absolute bottom-12 right-10 float-slow">
          <BookDoodle size={120}/>
        </div>
        <div className="absolute bottom-20 left-16">
          <PalettteDoodle size={86}/>
        </div>
        <div className="absolute top-20 right-12">
          <PaintBrushDoodle size={90} className="rotate-[18deg]"/>
        </div>
        <StarDoodle className="absolute top-6 right-24" size={20}/>
        <SparkDoodle className="absolute bottom-6 left-1/3" size={18}/>
        <RainbowDoodle className="absolute -top-4 left-1/3" size={56}/>
      </div>

      {/* RIGHT — copy */}
      <div className="order-1 md:order-2">
        <span className="font-hand text-peachDeep text-[22px]">About The Wendy House</span>
        <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05] text-ink">
          More than a nursery, <em className="text-sageDeep">a home</em> for little ones.
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-relaxed max-w-[560px]">
          Situated in Perth, The Wendy House is a vibrant, joyful haven where children are adored and encouraged to be unapologetically themselves. We welcome children from 3 months through to 5 years, sharing every giggle, celebrating every milestone, and cherishing every moment along the way.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 max-w-[520px]">
          {[
            { icon: <IconLeaf size={16}/>, label: "Eco-Conscious Care", c: "bg-sage/15 text-sageDeep" },
            { icon: <IconBook size={16}/>, label: "Curriculum for Excellence", c: "bg-bumble/20 text-ink" },
            { icon: <IconBaby size={16}/>, label: "1:3 Baby Ratios", c: "bg-peach/40 text-ink" },
            { icon: <IconCoin size={16}/>, label: "Funded Hours Available", c: "bg-butter/50 text-ink" },
          ].map((p,i) => (
            <div key={i} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full ${p.c} text-[13px] font-semibold`}>
              {p.icon}{p.label}
            </div>
          ))}
        </div>

        <a href="tel:01738632885" className="mt-8 inline-flex items-center gap-2 text-ink font-semibold hover:text-sageDeep">
          <span className="w-10 h-10 rounded-full bg-sage text-cream flex items-center justify-center"><IconPhone size={16}/></span>
          <span>
            <span className="block text-[12px] font-normal text-ink/60">Speak to our team</span>
            <span className="block text-[18px]">01738 632 885</span>
          </span>
        </a>
      </div>
    </div>
  </section>
);

Object.assign(window, { TopBar, Header, Hero, AboutBlock, Logo });
