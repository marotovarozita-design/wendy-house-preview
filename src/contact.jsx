// Contact Us page

const ContactHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-10 md:pb-14">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">Contact Us</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">Contact Us</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[820px]">
        Come and <em className="text-sageDeep">meet us.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[660px]">
        Whether you have a quick question, want to register interest, or are ready to book a visit, we'd love to hear from you.
      </p>

      {/* small at-a-glance row */}
      <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[14px] text-ink/80">
        <a href="tel:01738632885" className="inline-flex items-center gap-2 font-semibold hover:text-sageDeep">
          <span className="w-7 h-7 rounded-full bg-sage/15 border border-sage/40 flex items-center justify-center"><IconPhone size={13}/></span>
          01738 632 885
        </a>
        <a href="mailto:LL-hqnurseries@outlook.com" className="inline-flex items-center gap-2 font-semibold hover:text-sageDeep">
          <span className="w-7 h-7 rounded-full bg-peach/60 border border-peachDeep/40 flex items-center justify-center"><IconMail size={13}/></span>
          LL-hqnurseries@outlook.com
        </a>
        <span className="inline-flex items-center gap-2 text-ink/70">
          <span className="w-7 h-7 rounded-full bg-bumble/30 border border-bumble/50 flex items-center justify-center"><IconClock size={13}/></span>
          Mon – Fri, 8:30am – 5:30pm
        </span>
      </div>
    </div>
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-44 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

// ---- FORM ----
const Field = ({ label, children, optional }) => (
  <label className="block">
    <span className="block text-[12px] uppercase tracking-wider font-bold text-ink/65 mb-2">
      {label} {optional && <span className="text-ink/40 normal-case tracking-normal font-medium italic">(optional)</span>}
    </span>
    {children}
  </label>
);

const inputCls = "w-full px-4 py-3 rounded-2xl bg-cream border border-ink/15 text-ink text-[15px] placeholder:text-ink/40 focus:outline-none focus:border-sageDeep focus:ring-2 focus:ring-sage/30 transition";

const BookForm = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [data, setData] = React.useState({
    name: "", email: "", phone: "", age: "", schedule: "", message: "",
  });
  const onChange = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Wendy House — Book a Visit form submission:", data);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Parent name">
          <input required className={inputCls} value={data.name} onChange={onChange("name")} placeholder="Your full name"/>
        </Field>
        <Field label="Email">
          <input required type="email" className={inputCls} value={data.email} onChange={onChange("email")} placeholder="you@email.com"/>
        </Field>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Phone" optional>
          <input type="tel" className={inputCls} value={data.phone} onChange={onChange("phone")} placeholder="07000 000 000"/>
        </Field>
        <Field label="Child's age">
          <select required className={inputCls + " appearance-none pr-10 bg-no-repeat bg-[right_1rem_center]"} value={data.age} onChange={onChange("age")}
            style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%232A3A2E' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>\")"}}
          >
            <option value="" disabled>Select age</option>
            <option>3 – 6 months</option>
            <option>6 – 12 months</option>
            <option>1 year</option>
            <option>2 years</option>
            <option>3 years</option>
            <option>4 years</option>
            <option>5 years</option>
          </select>
        </Field>
      </div>

      <Field label="Preferred schedule">
        <input className={inputCls} value={data.schedule} onChange={onChange("schedule")} placeholder="e.g. Mon to Wed mornings"/>
      </Field>

      <Field label="Message">
        <textarea rows={5} className={inputCls + " resize-none"} value={data.message} onChange={onChange("message")} placeholder="Tell us a little about your family, any questions, or which room you'd like to know more about."/>
      </Field>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
          Send Enquiry <IconArrow size={16}/>
        </button>
        {submitted && (
          <span className="font-hand italic text-sageDeep text-[20px]">Thank you — we'll be in touch soon ✿</span>
        )}
        <span className="text-[12px] text-ink/50">We'll only use your details to reply.</span>
      </div>
    </form>
  );
};

// ---- CONTACT CARD + MAP ----
const ContactRow = ({ icon, color, label, primary, secondary, href }) => {
  const Wrap = href ? "a" : "div";
  return (
    <Wrap href={href} className={`flex items-start gap-4 py-4 border-b last:border-b-0 border-ink/10 ${href ? "hover:bg-cream/60 -mx-3 px-3 rounded-xl transition" : ""}`}>
      <span className={`shrink-0 w-10 h-10 rounded-full ${color} border border-ink/10 flex items-center justify-center`}>{icon}</span>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider font-bold text-ink/55">{label}</div>
        <div className="font-display text-[19px] md:text-[21px] leading-tight text-ink mt-0.5 break-words">{primary}</div>
        {secondary && <div className="text-[13px] text-ink/65 mt-1">{secondary}</div>}
      </div>
    </Wrap>
  );
};

const ContactCard = () => (
  <div className="rounded-[32px] bg-cream border-2 border-sage/40 p-6 md:p-8 relative overflow-hidden shadow-card">
    <div className="absolute -top-3 -right-3 opacity-30 rotate-12"><StarDoodle size={32} color="#7A9471"/></div>
    <div className="absolute bottom-4 left-4 opacity-30"><SparkDoodle size={18} color="#EBA47A"/></div>

    <div className="flex items-center gap-3 pb-2">
      <HouseDoodle size={26} color="#5E7A57"/>
      <h3 className="font-display text-[24px] md:text-[28px] text-ink">The Wendy House</h3>
    </div>
    <Squiggle w={140} h={12} color="#7A9471" className="opacity-60"/>

    <div className="mt-3 -mx-1">
      <ContactRow
        label="Phone"
        primary="01738 632 885"
        secondary="Call us, ask for Laura or Alanna"
        color="bg-sage/15"
        icon={<IconPhone size={16}/>}
        href="tel:01738632885"
      />
      <ContactRow
        label="Email"
        primary="LL-hqnurseries@outlook.com"
        color="bg-peach/60"
        icon={<IconMail size={16}/>}
        href="mailto:LL-hqnurseries@outlook.com"
      />
      <ContactRow
        label="Address"
        primary="51 Muirend Road"
        secondary="Perth PH1 1JD"
        color="bg-bumble/30"
        icon={<IconPin size={16}/>}
      />
      <ContactRow
        label="Opening Hours"
        primary="Mon – Fri, 8:30am – 5:30pm"
        secondary="50 weeks of the year"
        color="bg-owl/55"
        icon={<IconClock size={16}/>}
      />
    </div>
  </div>
);

const MapPlaceholder = () => (
  <div className="mt-6 rounded-[28px] overflow-hidden border border-ink/10 bg-creamDeep relative">
    <div className="aspect-[4/3] md:aspect-[5/3] relative">
      {/* stylised map */}
      <svg viewBox="0 0 600 360" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="600" height="360" fill="#F2EAD9"/>
        {/* river */}
        <path d="M-20 240 Q120 220 180 250 T360 240 T620 220" fill="none" stroke="#A8C0B5" strokeWidth="34" opacity="0.55"/>
        {/* park */}
        <ellipse cx="450" cy="120" rx="110" ry="56" fill="#C9D9BB" opacity="0.7"/>
        <ellipse cx="120" cy="100" rx="80" ry="40" fill="#C9D9BB" opacity="0.55"/>
        {/* roads */}
        <path d="M0 180 L600 160" stroke="#FAF6F0" strokeWidth="18" strokeLinecap="round"/>
        <path d="M0 180 L600 160" stroke="#2A3A2E" strokeWidth="1" strokeDasharray="4 8" opacity="0.25"/>
        <path d="M260 0 L300 360" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round"/>
        <path d="M260 0 L300 360" stroke="#2A3A2E" strokeWidth="1" strokeDasharray="4 8" opacity="0.2"/>
        <path d="M80 0 L120 360" stroke="#FAF6F0" strokeWidth="10" strokeLinecap="round"/>
        <path d="M420 0 L460 360" stroke="#FAF6F0" strokeWidth="10" strokeLinecap="round"/>
        {/* blocks */}
        {[
          [40, 220, 70, 36], [150, 220, 90, 30], [320, 200, 70, 30], [410, 220, 70, 30], [510, 220, 70, 30],
          [40, 290, 60, 30], [140, 290, 70, 30], [330, 290, 60, 30], [420, 290, 60, 30], [510, 290, 60, 30],
          [40, 40, 50, 30], [310, 40, 70, 36], [490, 30, 70, 30],
        ].map((b, i) => (
          <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} fill="#E8DDC8" stroke="#2A3A2E" strokeWidth="0.6" opacity="0.7" rx="2"/>
        ))}
        {/* trees */}
        {[[80,60],[170,90],[480,150],[420,90],[540,80],[60,300],[180,310],[520,310]].map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="6" fill="#8FA876" opacity="0.7"/>
        ))}
        {/* labels */}
        <text x="500" y="125" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="13" fill="#5E7A57" opacity="0.7">North Inch</text>
        <text x="50" y="270" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="11" fill="#5E7A57" opacity="0.55">River Tay</text>
        <text x="20" y="155" fontFamily="Nunito, sans-serif" fontSize="9" fill="#2A3A2E" opacity="0.5" letterSpacing="1">MUIREND ROAD</text>
      </svg>

      {/* pin */}
      <div className="absolute left-[58%] top-[48%] -translate-x-1/2 -translate-y-full">
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-sage border-4 border-cream flex items-center justify-center shadow-card">
            <HouseDoodle size={20} color="#FAF6F0"/>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 rotate-45 bg-sage"></div>
          <div className="absolute -inset-2 rounded-full border-2 border-sage/40 animate-ping" style={{animationDuration:"2.4s"}}></div>
        </div>
      </div>

      {/* compass */}
      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-cream/85 border border-ink/15 flex items-center justify-center text-[10px] font-bold text-ink/70">
        <span>N</span>
      </div>

      {/* placeholder badge */}
      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream/90 border border-ink/10 text-[10px] font-semibold text-ink/55 uppercase tracking-wider">
        <SparkDoodle size={10} color="#5E7A57"/> Map placeholder
      </div>
    </div>
    <div className="flex items-center justify-between p-4 md:p-5 bg-cream border-t border-ink/8">
      <div>
        <div className="text-[11px] uppercase tracking-wider font-bold text-ink/55">Find us</div>
        <div className="font-display text-[16px] md:text-[18px] text-ink">51 Muirend Road, Perth PH1 1JD</div>
      </div>
      <a href="https://maps.google.com/?q=51+Muirend+Road+Perth+PH1+1JD" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sageDeep hover:text-ink">
        Open in Maps <IconArrow size={13}/>
      </a>
    </div>
  </div>
);

const FormSection = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid lg:grid-cols-12 gap-10 md:gap-14">
        {/* Left: Form */}
        <div className="lg:col-span-7">
          <span className="font-hand italic text-peachDeep text-[22px]">Book a Visit</span>
          <h2 className="font-display-tight mt-3 text-[34px] md:text-[48px] leading-[1.05]">
            Tell us a little about <em className="text-sageDeep">your family.</em>
          </h2>
          <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[600px]">
            Fill in the form and we'll be in touch to arrange a visit at a time that suits you.
          </p>
          <div className="mt-8 rounded-[32px] bg-creamDeep/40 border border-ink/8 p-6 md:p-8">
            <BookForm />
          </div>
        </div>

        {/* Right: Card + Map */}
        <div className="lg:col-span-5">
          <ContactCard />
          <MapPlaceholder />
        </div>
      </div>
    </div>
  </section>
);

const SocialSection = () => (
  <section className="bg-peach relative overflow-hidden">
    <div className="absolute top-10 left-10 hidden md:block float-slow"><CloudDoodle size={70} color="#2A3A2E"/></div>
    <div className="absolute top-12 right-1/4 hidden md:block"><RainbowDoodle size={64}/></div>
    <div className="absolute bottom-12 left-1/4 hidden md:block"><StarDoodle size={22}/></div>
    <div className="absolute bottom-10 right-12 hidden md:block float-slower"><BirdDoodle size={60} fill="#7A9471"/></div>
    <div className="absolute top-20 left-1/3 hidden md:block"><SparkDoodle size={16}/></div>

    <div className="relative max-w-[820px] mx-auto px-4 md:px-8 py-20 md:py-24 text-center">
      <span className="font-hand italic text-ink text-[22px]">Stay in Touch</span>
      <h2 className="font-display-tight mt-3 text-[34px] md:text-[56px] leading-[1.05]">
        <em className="text-sageDeep">Follow</em> along.
      </h2>
      <p className="mt-5 text-ink/80 text-[17px] md:text-[19px] leading-[1.6] max-w-[560px] mx-auto">
        We share updates and snippets of nursery life on Facebook and through the Famly app.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <a href="#" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-ink text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
          <span className="w-7 h-7 rounded-full bg-cream/15 flex items-center justify-center text-[12px] font-bold">f</span>
          Follow on Facebook
        </a>
        <a href="#" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-cream text-ink font-semibold border-2 border-ink hover:bg-ink hover:text-cream transition">
          <span className="w-7 h-7 rounded-full bg-sage/30 border border-sage/50 flex items-center justify-center">
            <BirdDoodle size={16} fill="#7A9471"/>
          </span>
          Famly App
        </a>
      </div>
    </div>
  </section>
);

const BookingNote = () => (
  <section className="bg-cream">
    <div className="max-w-[820px] mx-auto px-4 md:px-8 py-14 md:py-20 text-center">
      <div className="inline-flex items-center gap-3 mb-5">
        <Squiggle w={60} h={10} color="#EBA47A" className="opacity-70"/>
        <OwlMascot size={56}/>
        <Squiggle w={60} h={10} color="#EBA47A" className="opacity-70"/>
      </div>
      <p className="font-display italic text-[18px] md:text-[22px] leading-[1.55] text-ink/85" style={{textWrap: 'pretty'}}>
        If you're enquiring about our new Little Owls baby room, please mention this in your message and we'll add you to our priority list.
      </p>
    </div>
  </section>
);

const ContactApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <ContactHeader />
      <FormSection />
      <SocialSection />
      <BookingNote />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<ContactApp />);
