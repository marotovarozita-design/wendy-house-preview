// Parent Information page — practical reference style

const sections = [
  { id: "fees", label: "Fees", color: "bg-peach" },
  { id: "hours", label: "Opening Hours", color: "bg-eagles/30" },
  { id: "funded", label: "Funded Childcare", color: "bg-bumble/30" },
  { id: "tax-free", label: "Tax-Free Childcare", color: "bg-owl/40" },
];

const PIHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-10 md:pb-14">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">Parent Information</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">Parent Information</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[820px]">
        The practical bits, <em className="text-sageDeep">made simple.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        Everything you need to know about fees, funding, and how it all works at The Wendy House.
      </p>

      {/* Anchor pills */}
      <nav className="mt-10 flex flex-wrap gap-2 md:gap-3" aria-label="Page sections">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full ${s.color} border border-ink/10 text-[13px] md:text-[14px] font-semibold text-ink hover:border-ink/30 transition`}
          >
            {s.label}
            <IconArrow size={14} />
          </a>
        ))}
      </nav>
    </div>
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-44 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

// Reusable label
const SectionLabel = ({ children }) => (
  <span className="font-hand italic text-peachDeep text-[22px]">{children}</span>
);

// FEES
const FeesSection = () => (
  <section id="fees" className="bg-cream scroll-mt-24">
    <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-5">
          <SectionLabel>Fees</SectionLabel>
          <h2 className="font-display-tight mt-3 text-[34px] md:text-[52px] leading-[1.05]">
            What's <em className="text-sageDeep">included.</em>
          </h2>
          <div className="mt-6 hidden md:flex items-center gap-3">
            <Squiggle w={120} h={14} color="#7A9471"/>
            <SparkDoodle size={14} color="#7A9471"/>
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="text-ink/80 text-[17px] md:text-[18px] leading-[1.75]">
            At The Wendy House, we provide wipes, healthy snacks for all age groups, and nutritious meals for children accessing funded placements and Strong Start programmes. We also offer as many settling-in sessions as needed, giving your child the time and reassurance they need to feel safe, settled, and truly at home.
          </p>

          {/* mini included grid */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              {label: "Wipes provided", icon: <CloudDoodle size={28} color="#5E7A57"/>},
              {label: "Healthy snacks", icon: <LeafDoodle size={22} fill="#7A9471" stroke="#2A3A2E"/>},
              {label: "Meals (funded & Strong Start)", icon: <BookDoodle size={28}/>},
              {label: "Settling-in sessions", icon: <HeartLittle size={22}/>},
            ].map((it, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-creamDeep/50 border border-ink/8">
                <div className="shrink-0 w-9 h-9 rounded-full bg-cream border border-ink/10 flex items-center justify-center">
                  {it.icon}
                </div>
                <span className="text-[14px] font-semibold text-ink/85">{it.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Peach baby banner */}
      <div className="mt-14 relative">
        <div className="bg-peach rounded-[36px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-3 right-8 hidden md:block float-slow"><HeartLittle size={36}/></div>
          <div className="absolute bottom-4 left-10 hidden md:block"><StarDoodle size={20}/></div>
          <div className="absolute top-6 left-6 hidden md:block"><SparkDoodle size={14}/></div>
          <div className="flex items-start gap-5">
            <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center">
              <BlockDoodle size={26}/>
            </div>
            <p className="font-display italic text-[18px] md:text-[24px] leading-[1.5] text-ink max-w-[820px]" style={{textWrap: 'pretty'}}>
              For children aged 0 to 2, we work closely with you to follow your child's individual feeding routine. As every baby is at a different stage in their weaning journey, we ask parents to provide their child's meals and milk, ensuring consistency, familiarity, and safety during these early stages.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// HOURS
const HoursSection = () => {
  const cards = [
    { title: "Morning Session", time: "8:30am – 1:30pm", bg: "bg-eagles/35", icon: <SmallSun size={48}/> },
    { title: "Afternoon Session", time: "1:30pm – 5:30pm", bg: "bg-owl/55", icon: <CloudDoodle size={50} color="#5E7A57"/> },
    { title: "Full Day", time: "8:30am – 5:30pm", bg: "bg-bumble/40", icon: <RainbowDoodle size={56}/> },
  ];
  return (
    <section id="hours" className="bg-creamDeep/50 scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <SectionLabel>Opening Hours</SectionLabel>
            <h2 className="font-display-tight mt-3 text-[34px] md:text-[52px] leading-[1.05]">
              When <em className="text-sageDeep">we're open.</em>
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-ink/80 text-[17px] md:text-[18px] leading-[1.75]">
              The Wendy House is open from <strong>8:30am to 5:30pm, Monday to Friday</strong>. We are closed for Easter Weekend and for two weeks through the Christmas and New Year period. We mirror Perth and Kinross Council to ensure parents with older children are not impacted throughout this time. This means The Wendy House is open for approximately <strong>50 weeks throughout the year</strong>.
            </p>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div key={i} className={`relative rounded-[28px] ${c.bg} border border-ink/10 p-7 overflow-hidden`}>
              <div className="absolute -top-2 -right-2 opacity-30">
                <StarDoodle size={36}/>
              </div>
              <div className="w-14 h-14 rounded-full bg-cream/80 border border-ink/10 flex items-center justify-center">
                {c.icon}
              </div>
              <h3 className="mt-5 font-display text-[22px] leading-tight text-ink">{c.title}</h3>
              <p className="mt-1.5 text-ink/70 text-[15px] font-semibold tabular-nums">{c.time}</p>
            </div>
          ))}
        </div>

        {/* Closure dates strip */}
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 p-5 md:p-6 rounded-3xl bg-cream border border-ink/10">
          <div className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-cream text-[11px] font-semibold uppercase tracking-wide">
            <SparkDoodle size={12} color="#FAF6F0"/> Closures
          </div>
          <div className="text-[14px] md:text-[15px] text-ink/80">
            <strong>Easter Weekend</strong> · <strong>Two weeks at Christmas/New Year</strong> · <span className="text-ink/55">aligned with Perth & Kinross Council</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// FUNDED CHILDCARE
const FundedSection = () => {
  const pills = [
    "Provided by Scottish Government",
    "In partnership with Perth & Kinross Council",
    "Strong Start programme support",
    "Guidance from our team",
  ];
  return (
    <section id="funded" className="bg-cream scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <SectionLabel>Funded Childcare</SectionLabel>
            <h2 className="font-display-tight mt-3 text-[34px] md:text-[52px] leading-[1.05]">
              <em className="text-sageDeep">1,140 hours</em> of funded care, every year.
            </h2>
            <div className="mt-6 hidden md:flex items-center gap-3">
              <Squiggle w={140} h={14} color="#EBA47A"/>
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="text-ink/80 text-[17px] md:text-[18px] leading-[1.75]">
              We're proud to offer funded Early Learning and Childcare, giving eligible children access to up to <strong>1,140 hours of funded care each year</strong>. This funding is provided by the Scottish Government and allows children aged 3 to 5, and some eligible 2 year olds, to benefit from high-quality early learning in a nurturing, play-based environment, at no cost to families for those funded hours.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {pills.map((p, i) => (
                <span key={i} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-eagles/25 border border-eagles/50 text-[13px] font-semibold text-ink/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-sageDeep"></span>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* WHEN DOES FUNDING START */}
        <div className="mt-16">
          <h3 className="font-display text-[26px] md:text-[34px] leading-tight text-ink">
            When does funding start?
          </h3>
          <p className="mt-3 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[680px]">
            Your child's funded hours begin from the term after their 3rd birthday.
          </p>

          <div className="mt-7 overflow-hidden rounded-3xl border border-sage/40 bg-cream">
            {/* header row */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-sage/15 border-b border-sage/40 text-[12px] uppercase tracking-wide font-bold text-ink/70">
              <div className="col-span-7">Your child turns 3 between</div>
              <div className="col-span-5">Funding begins</div>
            </div>
            {[
              { range: "1 March – 31 August", begin: "August (new term)", peach: false },
              { range: "1 September – 31 December", begin: "January", peach: true },
              { range: "1 January – end of February", begin: "April", peach: false },
            ].map((row, i) => (
              <div
                key={i}
                className={`grid md:grid-cols-12 gap-2 md:gap-4 px-6 py-5 border-b last:border-b-0 border-sage/30 items-center ${row.peach ? "bg-peach/40" : ""}`}
              >
                <div className="md:col-span-7 flex items-center gap-3">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-sage/20 border border-sage/40 flex items-center justify-center text-sageDeep font-bold text-[13px]">
                    {i + 1}
                  </div>
                  <span className="text-ink text-[15px] md:text-[16px] font-semibold">{row.range}</span>
                </div>
                <div className="md:col-span-5 flex items-center gap-2 pl-11 md:pl-0">
                  <IconArrow size={14} />
                  <span className="font-display italic text-[18px] md:text-[20px] text-ink">{row.begin}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// TAX-FREE
const TaxFreeSection = () => {
  const checklist = [
    "You and your partner are working",
    "You earn at least the minimum required but less than £100,000 per year",
    "Your child is under 12, or under 17 with a disability",
  ];
  const steps = [
    "Set up an online childcare account at childcarechoices.gov.uk",
    "Pay into the account",
    "The government tops it up automatically",
    "Use the account to pay us directly",
  ];
  return (
    <section id="tax-free" className="bg-creamDeep/50 scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5">
            <SectionLabel>Tax-Free Childcare</SectionLabel>
            <h2 className="font-display-tight mt-3 text-[34px] md:text-[52px] leading-[1.05]">
              For every <em className="text-sageDeep">£8 you pay</em>, the government adds £2.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-ink/80 text-[17px] md:text-[18px] leading-[1.75]">
              We accept Tax-Free Childcare, a government scheme designed to help make childcare more affordable for working families. You can receive up to <strong>£2,000 per year per child</strong>, or <strong>£4,000 for children with disabilities</strong>, towards your childcare costs.
            </p>

            {/* visual £8 + £2 */}
            <div className="mt-8 flex items-center gap-4 p-5 rounded-3xl bg-bumble/25 border border-bumble/50">
              <span className="font-display text-[44px] md:text-[56px] leading-none text-ink">£8</span>
              <span className="text-ink/55 text-[20px]">+</span>
              <span className="font-display text-[44px] md:text-[56px] leading-none text-sageDeep">£2</span>
              <span className="text-ink/55 text-[20px]">=</span>
              <span className="font-display italic text-[22px] md:text-[28px] leading-tight text-ink">a little less worry.</span>
            </div>
          </div>
        </div>

        {/* two-column block */}
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {/* who can apply */}
          <div className="rounded-[32px] bg-cream border border-ink/10 p-7 md:p-9 relative overflow-hidden">
            <div className="absolute -top-2 -right-2 opacity-30 rotate-12"><StarDoodle size={32} color="#7A9471"/></div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/20 text-sageDeep text-[11px] font-semibold uppercase tracking-wide">Eligibility</div>
            <h3 className="mt-4 font-display text-[26px] md:text-[30px] leading-tight">Who can apply?</h3>
            <ul className="mt-5 space-y-3.5">
              {checklist.map((c, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] md:text-[16px] text-ink/85 leading-[1.55]">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-sage flex items-center justify-center">
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M3 8 L7 12 L13 4" fill="none" stroke="#FAF6F0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* how it works */}
          <div className="rounded-[32px] bg-cream border border-ink/10 p-7 md:p-9 relative overflow-hidden">
            <div className="absolute -top-2 -right-2 opacity-30 rotate-12"><SparkDoodle size={26} color="#EBA47A"/></div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peach text-ink text-[11px] font-semibold uppercase tracking-wide">How it works</div>
            <h3 className="mt-4 font-display text-[26px] md:text-[30px] leading-tight">Four simple steps.</h3>
            <ol className="mt-5 space-y-4">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-4 text-[15px] md:text-[16px] text-ink/85 leading-[1.55]">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-peach/70 border border-peachDeep/40 flex items-center justify-center font-display text-[16px] text-ink">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

// HELP BANNER
const HelpBanner = () => (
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
    <div className="relative max-w-[960px] mx-auto px-4 md:px-8 py-24 md:py-28 text-center">
      <h2 className="font-display-tight text-[32px] md:text-[52px] leading-[1.05] max-w-[760px] mx-auto" style={{textWrap: 'balance'}}>
        We understand funding can <em className="text-bumble">feel overwhelming.</em>
      </h2>
      <p className="mt-5 text-cream/85 text-[16px] md:text-[18px] max-w-[640px] mx-auto leading-relaxed">
        If you have questions about Tax-Free Childcare or how to use it alongside your funded hours, our team is always happy to help guide you through.
      </p>
      <a href="contact.html" className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
        Get in Touch <IconArrow size={18}/>
      </a>
    </div>
  </section>
);

const ParentInfoApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <PIHeader />
      <FeesSection />
      <HoursSection />
      <FundedSection />
      <TaxFreeSection />
      <HelpBanner />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<ParentInfoApp />);

// Local helper (small heart, not in illustrations file)
function HeartLittle({ size = 22, fill = "#EBA47A" }) {
  return (
    <svg viewBox="0 0 50 46" width={size} height={size * 46/50} aria-hidden="true">
      <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
        fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  );
}
function SmallSun({ size = 50 }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true">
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
}
