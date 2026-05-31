// Bottom sections: Baby Room CTA, Parent Info, Book a Visit, Newsletter, Footer

const BabyRoomCTA = () => (
  <section className="relative overflow-hidden bg-sage text-cream">
    <div className="absolute inset-0 opacity-20" aria-hidden="true">
      <svg className="absolute top-6 left-10 float-slow" width="60" height="40" viewBox="0 0 60 40"><path d="M10 30 Q4 30 4 22 Q4 14 14 16 Q16 8 26 10 Q36 10 38 18 Q48 18 48 26 Q48 30 42 30 Z" fill="none" stroke="#FAF6F0" strokeWidth="1.6"/></svg>
      <svg className="absolute top-12 right-16 float-slower" width="80" height="50" viewBox="0 0 80 50"><path d="M14 40 Q4 40 4 30 Q4 20 18 22 Q22 10 36 12 Q50 12 54 22 Q70 20 74 32 Q74 40 64 40 Z" fill="none" stroke="#FAF6F0" strokeWidth="1.6"/></svg>
      <StarDoodle className="absolute top-20 left-1/3" size={28} color="#FAF6F0"/>
      <StarDoodle className="absolute bottom-12 right-1/4" size={20} color="#FAF6F0"/>
      <SparkDoodle className="absolute bottom-20 left-1/4" size={20} color="#FAF6F0"/>
      <RainbowDoodle className="absolute bottom-6 right-12" size={70}/>
    </div>
    <div className="relative max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-24 grid md:grid-cols-[1fr_auto] gap-10 md:gap-12 items-center">
      <div className="max-w-[680px]">
        <span className="font-hand text-peach text-[22px]">Coming Soon</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[52px] leading-[1.05]">
          Our new <em className="text-bumble">Little Owls</em> baby room is opening soon.
        </h2>
        <p className="mt-5 text-cream/85 text-[16px] md:text-[17px] leading-relaxed">
          Register your interest to be among the first to secure a place for your little one in our cosy new nest.
        </p>
      </div>
      <div className="flex md:justify-end items-center gap-4">
        <div className="hidden md:block float-slow"><OwlMascot size={140}/></div>
        <a href="#" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
          Register Interest <IconArrow size={18}/>
        </a>
      </div>
    </div>
  </section>
);

const ParentInfoTeasers = () => {
  const cards = [
    { Icon: IconCoin, title: "Funded Childcare Explained", body: "Up to 1,140 hours of funded childcare, available to eligible 3 and 4 year olds.", c: "bg-sage/15", iconC: "bg-sage text-cream" },
    { Icon: IconSparkle, title: "Tax-Free Childcare", body: "For every £8 you pay, the government adds £2 — up to £2,000 per child each year.", c: "bg-peach/40", iconC: "bg-peachDeep text-cream" },
    { Icon: IconClock, title: "Opening Hours", body: "Monday to Friday, 8:30am – 5:30pm. Open 50 weeks a year, with flexible sessions.", c: "bg-bumble/25", iconC: "bg-bumble text-ink" },
  ];
  return (
    <section className="bg-cream">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="font-hand text-peachDeep text-[22px]">Parent Information</span>
            <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
              The practical bits, <em className="text-sageDeep">made simple.</em>
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-ink font-semibold hover:gap-3 transition-all">
            All parent information <IconArrow size={16}/>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {cards.map((c,i) => (
            <a href="#" key={i} className={`group block rounded-[24px] p-7 ${c.c} border border-ink/5 hover:shadow-card transition relative overflow-hidden`}>
              <div className="absolute -top-6 -right-6 w-32 h-32 blob-a opacity-40" style={{background:"#FAF6F0"}}></div>
              <div className={`relative w-12 h-12 rounded-2xl ${c.iconC} flex items-center justify-center`}>
                <c.Icon size={22}/>
              </div>
              <h3 className="font-display text-[24px] mt-5 leading-tight">{c.title}</h3>
              <p className="text-ink/70 text-[14.5px] mt-2 leading-relaxed">{c.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[14px] text-ink group-hover:gap-3 transition-all">
                Learn more <IconArrow size={16}/>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookAVisit = () => {
  const [form, setForm] = React.useState({ name: "", email: "", age: "", schedule: "", phone: "", message: "" });
  const [sent, setSent] = React.useState(false);
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    console.log("Wendy House enquiry:", form);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  const Field = ({ label, children }) => (
    <label className="block">
      <span className="text-[12px] font-semibold uppercase tracking-wide text-ink/60">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
  const inputCls = "w-full px-4 py-3 rounded-xl bg-cream border border-ink/10 focus:border-sage focus:ring-2 focus:ring-sage/20 outline-none text-[15px]";
  return (
    <section id="book" className="bg-creamDeep relative">
      <CloudDivider fill="#FAF6F0" flip/>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14">
        <div>
          <span className="font-hand text-peachDeep text-[22px]">Get In Touch</span>
          <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
            Come and <em className="text-sageDeep">meet us.</em>
          </h2>
          <p className="mt-4 text-ink/70 max-w-[480px]">
            Tell us a little about your family and we'll be in touch to arrange a visit at a time that suits you.
          </p>

          <form onSubmit={submit} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><Field label="Parent Name"><input value={form.name} onChange={upd("name")} required className={inputCls} placeholder="Your name"/></Field></div>
            <Field label="Email"><input type="email" value={form.email} onChange={upd("email")} required className={inputCls} placeholder="you@example.com"/></Field>
            <Field label="Phone (optional)"><input value={form.phone} onChange={upd("phone")} className={inputCls} placeholder="01738 …"/></Field>
            <Field label="Child's Age">
              <select value={form.age} onChange={upd("age")} required className={inputCls}>
                <option value="">Choose an age range</option>
                <option>0 – 12 months</option>
                <option>1 – 2 years</option>
                <option>2 – 3 years</option>
                <option>3 – 5 years</option>
                <option>Expecting</option>
              </select>
            </Field>
            <Field label="Preferred Schedule"><input value={form.schedule} onChange={upd("schedule")} className={inputCls} placeholder="e.g. Mon–Wed mornings"/></Field>
            <div className="sm:col-span-2"><Field label="Message">
              <textarea rows={4} value={form.message} onChange={upd("message")} className={inputCls + " resize-none"} placeholder="Anything we should know?"/>
            </Field></div>
            <div className="sm:col-span-2 flex items-center gap-4">
              <button type="submit" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sage text-cream font-semibold hover:bg-sageDeep transition shadow-soft">
                Send Enquiry <IconArrow size={18}/>
              </button>
              {sent && <span className="text-sageDeep font-semibold text-[14px] inline-flex items-center gap-1.5"><IconCheck size={16}/> Thank you — we'll be in touch.</span>}
            </div>
          </form>
        </div>

        {/* RIGHT — contact card */}
        <div className="space-y-5">
          <div className="rounded-[24px] bg-cream p-7 border border-ink/5 shadow-soft">
            <h3 className="font-display text-[24px]">The Wendy House</h3>
            <p className="text-ink/60 text-[13px] mt-1">Private nursery · Perth, Scotland</p>
            <div className="mt-5 space-y-3.5 text-[14.5px]">
              <a href="tel:01738632885" className="flex items-start gap-3 hover:text-sageDeep">
                <span className="w-9 h-9 shrink-0 rounded-full bg-sage/15 text-sageDeep flex items-center justify-center"><IconPhone size={16}/></span>
                <span><span className="block text-[12px] text-ink/55">Call us</span><span className="font-semibold">01738 632 885</span></span>
              </a>
              <a href="mailto:LL-hqnurseries@outlook.com" className="flex items-start gap-3 hover:text-sageDeep">
                <span className="w-9 h-9 shrink-0 rounded-full bg-peach/40 text-peachDeep flex items-center justify-center"><IconMail size={16}/></span>
                <span><span className="block text-[12px] text-ink/55">Email</span><span className="font-semibold break-all">LL-hqnurseries@outlook.com</span></span>
              </a>
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-bumble/30 text-ink flex items-center justify-center"><IconPin size={16}/></span>
                <span><span className="block text-[12px] text-ink/55">Visit</span><span className="font-semibold">51 Muirend Road, Perth PH1 1JD</span></span>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-butter/60 text-ink flex items-center justify-center"><IconClock size={16}/></span>
                <span><span className="block text-[12px] text-ink/55">Open</span><span className="font-semibold">Mon – Fri · 8:30am – 5:30pm</span></span>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-[24px] overflow-hidden border border-ink/5 shadow-soft bg-cream relative h-[260px]">
            {/* stylised map */}
            <svg viewBox="0 0 600 260" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="600" height="260" fill="#EFE6D2"/>
              <path d="M0 80 Q 200 60 380 100 T 600 90" stroke="#7A9471" strokeWidth="3" fill="none" opacity="0.5"/>
              <path d="M40 200 Q 200 180 380 210 T 600 200" stroke="#C4B8A8" strokeWidth="3" fill="none" opacity="0.6"/>
              <path d="M60 0 L 220 260" stroke="#FAF6F0" strokeWidth="14"/>
              <path d="M380 0 L 540 260" stroke="#FAF6F0" strokeWidth="10"/>
              <path d="M0 140 H 600" stroke="#FAF6F0" strokeWidth="8"/>
              <circle cx="80" cy="60" r="20" fill="#7A9471" opacity="0.25"/>
              <circle cx="500" cy="200" r="28" fill="#F4C9A8" opacity="0.5"/>
              {/* pin */}
              <g transform="translate(300 110)">
                <circle r="32" fill="#FAF6F0" opacity="0.7"/>
                <path d="M0 -22 C 14 -22 22 -10 22 0 C 22 14 0 30 0 30 C 0 30 -22 14 -22 0 C -22 -10 -14 -22 0 -22 Z" fill="#7A9471" stroke="#2A3A2E" strokeWidth="2"/>
                <circle cy="-2" r="6" fill="#FAF6F0"/>
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 right-3 bg-cream rounded-xl px-3 py-2 text-[12px] flex items-center justify-between border border-ink/5">
              <span><span className="font-semibold">51 Muirend Road</span> · Perth PH1 1JD</span>
              <a href="#" className="font-semibold text-sageDeep inline-flex items-center gap-1">Open in Maps <IconArrowUR size={14}/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">
      <div className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px] mx-auto md:mx-0">
        <div className="absolute inset-0 blob-a bg-peach/50"></div>
        <div className="absolute inset-6 blob-b bg-peach"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <IconMail size={70} className="text-ink"/>
        </div>
        <StarDoodle className="absolute -top-2 right-6" size={22}/>
        <SparkDoodle className="absolute bottom-6 -left-2" size={18}/>
        <LeafDoodle className="absolute -right-2 top-1/2" size={36} fill="#7A9471" stroke="#2A3A2E"/>
      </div>
      <div>
        <span className="font-hand text-peachDeep text-[22px]">Newsletter</span>
        <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
          Stay <em className="text-sageDeep">connected.</em>
        </h2>
        <p className="mt-4 text-ink/70 text-[16px] md:text-[17px] max-w-[520px]">
          Occasional updates from The Wendy House family — open days, seasonal notes, and stories from our playrooms. No spam, ever.
        </p>
        <form onSubmit={(e)=>{e.preventDefault(); console.log('newsletter signup');}} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-[520px]">
          <input type="email" required placeholder="your@email.com" className="flex-1 px-5 py-3.5 rounded-full bg-creamDeep/60 border border-ink/10 outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 text-[15px]"/>
          <button className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-ink text-cream font-semibold hover:bg-sageDeep transition">
            Subscribe <IconArrow size={16}/>
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-ink text-cream/85 relative">
    <CloudDivider fill="#FAF6F0" flip />
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-20 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          {/* LOGO PLACEHOLDER — swap with real logo when available */}
          <Logo light/>
          <p className="mt-4 text-cream/65 text-[14px] leading-relaxed max-w-[260px]">
            A vibrant, joyful haven where children are adored and encouraged to be unapologetically themselves.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href="#" className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center"><IconFB size={16}/></a>
            <a href="#" className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center" title="Famly">
              <span className="font-bold text-[12px]">F</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center"><IconInsta size={16}/></a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-cream text-[18px] mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-[14px]">
            {[
              { name: "Home", href: "index.html" },
              { name: "Our Purpose", href: "our-purpose.html" },
              { name: "A Day at The Wendy House", href: "a-day.html" },
              { name: "The Wendy House Family", href: "the-family.html" },
              { name: "Our Playrooms", href: "our-playrooms.html" },
              { name: "Parent Information", href: "parent-information.html" },
              { name: "Contact", href: "contact.html" },
            ].map((l,i)=>(
              <li key={i}><a href={l.href} className="hover:text-cream">{l.name}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-cream text-[18px] mb-4">Contact</h4>
          <ul className="space-y-2.5 text-[14px]">
            <li className="flex items-start gap-2"><IconPhone size={14} className="mt-1 shrink-0"/> 01738 632 885</li>
            <li className="flex items-start gap-2"><IconMail size={14} className="mt-1 shrink-0"/> <span className="break-all">LL-hqnurseries@outlook.com</span></li>
            <li className="flex items-start gap-2"><IconPin size={14} className="mt-1 shrink-0"/> 51 Muirend Road,<br/>Perth PH1 1JD</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-cream text-[18px] mb-4">Recent Updates</h4>
          <ul className="space-y-3 text-[13.5px]">
            {[
              { tag: "Journal", title: "Spring planting in the Eagles garden" },
              { tag: "News", title: "Little Owls baby room — registration now open" },
              { tag: "Notes", title: "Why we chose play-led learning" },
            ].map((p,i)=>(
              <li key={i}>
                <a href="#" className="block group">
                  <span className="text-[10px] uppercase tracking-wider text-peach/80 font-semibold">{p.tag}</span>
                  <span className="block text-cream/85 group-hover:text-cream leading-snug">{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-cream/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[12.5px] text-cream/55">
        <span>© 2026 The Wendy House Nursery. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-cream">Privacy Policy</a>
          <a href="#" className="hover:text-cream">Terms</a>
          <a href="#" className="hover:text-cream">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

Object.assign(window, { BabyRoomCTA, ParentInfoTeasers, BookAVisit, Newsletter, Footer });
