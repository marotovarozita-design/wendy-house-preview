// Mid sections: Rooms, Approach, Safeguarding, Testimonials, Community

const ROOMS = [
  { name: "Eagles", color: "#8FA876", soft: "#8FA876", ages: "3 – 5 years", ratio: "1:8", desc: "Where curiosity takes flight.", Mascot: () => window.EagleMascot({size:120}) },
  { name: "Bumblebees", color: "#E8B547", ages: "2 – 3 years", ratio: "1:5", desc: "A warm start for busy little bees.", Mascot: () => window.BumblebeeMascot({size:120}) },
  { name: "Butterflies", color: "#C4B8A8", ages: "0 – 2 years", ratio: "1:3", desc: "Where tiny wings begin to flutter.", Mascot: () => window.ButterflyMascot({size:120}) },
  { name: "Little Owls", color: "#F0B89A", ages: "0 – 2 years", ratio: "1:3", desc: "A cosy new nest for our youngest.", badge: "Opening Mid-2026 · Register Interest", Mascot: () => window.OwlMascot({size:120}) },
];

const RoomCard = ({ r, i }) => (
  <div className="group relative rounded-[28px] p-6 md:p-7 overflow-hidden border border-ink/5 shadow-soft hover:shadow-card transition"
       style={{ background: r.color + "55" }}>
    {/* organic shape behind mascot */}
    <div className="absolute -top-6 -right-6 w-44 h-44 blob-a opacity-60" style={{ background: r.color }}></div>
    <div className="relative h-[140px] flex items-end">
      <r.Mascot />
    </div>
    <div className="relative mt-5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-[26px] md:text-[28px] text-ink leading-none">{r.name}</h3>
        <span className="font-hand text-ink/60 text-[18px]">0{i+1}</span>
      </div>
      <div className="mt-2 flex items-center gap-3 text-[12px] font-semibold text-ink/70">
        <span className="inline-flex items-center gap-1"><IconCalendar size={13}/> {r.ages}</span>
        <span className="w-1 h-1 rounded-full bg-ink/30"></span>
        <span className="inline-flex items-center gap-1"><IconUsers size={13}/> Ratio {r.ratio}</span>
      </div>
      <p className="mt-3 text-ink/80 text-[15px] leading-relaxed">{r.desc}</p>
      {r.badge ? (
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-cream text-[11px] font-semibold tracking-wide">
          <SparkDoodle size={12} color="#FAF6F0"/>{r.badge}
        </div>
      ) : null}
      <a href="#" className="mt-5 inline-flex items-center gap-2 text-ink font-semibold text-[14px] group-hover:gap-3 transition-all">
        Visit the room <IconArrow size={16}/>
      </a>
    </div>
  </div>
);

const RoomsSection = () => (
  <section id="rooms" className="bg-creamDeep relative">
    <CloudDivider fill="#FAF6F0" flip />
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <span className="font-hand text-peachDeep text-[22px]">Our Playrooms</span>
          <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05] text-ink max-w-[640px]">
            Four rooms. <em className="text-sageDeep">Four little worlds.</em>
          </h2>
        </div>
        <p className="text-ink/70 max-w-[380px] text-[15px]">
          Each playroom is shaped around the rhythm of its age group — quiet corners for tiny ones, busy projects for the bigger explorers.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {ROOMS.map((r,i) => <RoomCard key={i} r={r} i={i}/>)}
      </div>
    </div>
  </section>
);

const STEPS = [
  { n: "01", title: "Settle In", body: "Complimentary tailored sessions to ease your child gently into nursery life.", color: "peach", IconBlob: ({size=70}) => <HouseDoodle size={size} color="#2A3A2E"/> },
  { n: "02", title: "Key Person", body: "A dedicated, trusted adult for every child — a familiar face from day one.", color: "sage", IconBlob: ({size=70}) => <IconHeart size={size} stroke={1.6}/> },
  { n: "03", title: "Play-Led Learning", body: "Guided by Realising the Ambition and Curriculum for Excellence.", color: "peach", IconBlob: ({size=70}) => <IconBook size={size} stroke={1.6}/> },
  { n: "04", title: "Family Partnership", body: "Regular updates and photos through the Famly app, every step of the way.", color: "sage", IconBlob: ({size=70}) => <IconUsers size={size} stroke={1.6}/> },
];

const ApproachSection = () => (
  <section className="bg-cream relative overflow-hidden">
    <CloudDivider fill="#F2EAD9" flip />
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 relative">
      <div className="text-center max-w-[640px] mx-auto">
        <span className="font-hand text-peachDeep text-[22px]">Our Approach</span>
        <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
          How we care for <em className="text-sageDeep">your child.</em>
        </h2>
      </div>

      {/* connecting dotted path (desktop) */}
      <svg className="hidden lg:block absolute left-0 right-0 mx-auto pointer-events-none" style={{top:"58%"}} width="1200" height="80" viewBox="0 0 1200 80">
        <path d="M50 40 Q 250 0 450 40 T 850 40 T 1150 40" stroke="#7A9471" strokeWidth="2" strokeDasharray="2 8" fill="none" strokeLinecap="round"/>
      </svg>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 relative">
        {STEPS.map((s,i) => {
          const bg = s.color === "peach" ? "#F4C9A8" : "#7A9471";
          const isPeach = s.color === "peach";
          return (
            <div key={i} className="text-center relative">
              <div className="relative w-[130px] h-[130px] mx-auto">
                <div className="absolute inset-0 blob-a" style={{ background: bg + (isPeach ? "AA" : "55") }}></div>
                <div className="absolute inset-3 blob-b" style={{ background: bg }}></div>
                <div className={`absolute inset-0 flex items-center justify-center ${isPeach ? "text-ink" : "text-cream"}`}>
                  <s.IconBlob size={44}/>
                </div>
                <span className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-cream border-2 border-ink text-ink font-display text-[16px] flex items-center justify-center shadow-soft">{s.n}</span>
              </div>
              <h3 className="font-display text-[22px] mt-5">{s.title}</h3>
              <p className="text-ink/70 text-[14px] mt-2 max-w-[240px] mx-auto leading-relaxed">{s.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const SafeguardingSection = () => (
  <section className="bg-creamDeep relative">
    <CloudDivider fill="#FAF6F0" flip/>
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div>
        <span className="font-hand text-peachDeep text-[22px]">Safeguarding</span>
        <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
          Your child's safety, <em className="text-sageDeep">every moment.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-relaxed max-w-[520px]">
          All visitors are carefully ID-checked and never left unsupervised. We will only ever release children to a parent or authorised guardian. With a vigilant, highly trained team and clear safeguarding practices, you can feel confident your child is safe in our care.
        </p>
        <div className="mt-7 inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-sage/15 text-sageDeep text-[14px] font-semibold border border-sage/30">
          <IconShield size={20}/> Enhanced PVG &amp; child protection training, all staff
        </div>
      </div>

      {/* portraits — abstract floral silhouettes (PORTRAIT PLACEHOLDERS) */}
      <div className="grid grid-cols-2 gap-5 md:gap-7">
        {[
          { name: "Laura", role: "Manager & Child Protection Officer", quote: "“Every child should feel seen, heard and held.”", bg: "#7A9471" },
          { name: "Alanna", role: "Child Protection Officer", quote: "“Safety is built in the small, daily moments.”", bg: "#F4C9A8" },
        ].map((p,i) => (
          <div key={i} className="text-center">
            <div className="relative">
              <PortraitSilhouette bg={p.bg} className="w-full"/>
              <span className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-cream text-[10px] font-semibold text-ink/70 border border-ink/10">portrait placeholder</span>
            </div>
            <h4 className="font-display text-[20px] mt-3">{p.name}</h4>
            <p className="text-[12px] text-ink/60 uppercase tracking-wide font-semibold">{p.role}</p>
            <p className="font-hand text-[18px] text-ink/80 mt-2">{p.quote}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TESTIMONIALS = [
  { name: "Sarah M.", color: "#7A9471", text: "From day one, the team felt like family. Our daughter skips to nursery now — and we get a full picture of her day through Famly. We couldn't have hoped for more." },
  { name: "James R.", color: "#F4C9A8", text: "The settling-in sessions made all the difference. The key person approach means our son has a real bond with his carer, and we've seen him blossom because of it." },
  { name: "Priya K.", color: "#E8B547", text: "Beautiful, calm, considered. The food is fresh, the garden is loved, and the staff are warm and incredibly thoughtful. Wholly recommend." },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = React.useState(0);
  const next = () => setIdx((idx + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <section className="bg-creamDeep relative">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="font-hand text-peachDeep text-[22px]">Testimonials</span>
            <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
              What our parents <em className="text-sageDeep">say.</em>
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={prev} className="w-11 h-11 rounded-full border-2 border-ink hover:bg-ink hover:text-cream transition flex items-center justify-center"><IconChevL size={18}/></button>
            <button onClick={next} className="w-11 h-11 rounded-full border-2 border-ink hover:bg-ink hover:text-cream transition flex items-center justify-center"><IconChevR size={18}/></button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t,i) => {
            const active = i === idx;
            return (
              <div key={i} className={`relative rounded-[28px] p-7 transition-all duration-500 ${active ? "md:scale-[1.02] md:shadow-card" : "md:opacity-90"}`}
                   style={{ background: t.color + "55", border: "1px solid rgba(42,58,46,0.06)" }}>
                {/* speech tail */}
                <svg className="absolute -bottom-4 left-10" width="34" height="22" viewBox="0 0 34 22" aria-hidden="true">
                  <path d="M2 2 Q 12 22 32 4 Z" fill={t.color + "55"} stroke="rgba(42,58,46,0.06)"/>
                </svg>
                <svg width="32" height="24" viewBox="0 0 32 24" className="text-ink/30">
                  <path d="M2 22 V14 Q 2 4 12 2 V8 Q 8 10 8 14 H14 V22 Z M18 22 V14 Q 18 4 28 2 V8 Q 24 10 24 14 H30 V22 Z" fill="currentColor"/>
                </svg>
                <p className="mt-3 text-ink/85 text-[15.5px] leading-relaxed">{t.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-cream text-ink font-display text-[16px] flex items-center justify-center border border-ink/10">{t.name.charAt(0)}</span>
                  <div>
                    <div className="font-semibold text-ink text-[14px]">{t.name}</div>
                    <div className="text-[12px] text-ink/55">Parent at The Wendy House</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* mobile arrows */}
        <div className="flex md:hidden justify-center gap-2 mt-6">
          <button onClick={prev} className="w-11 h-11 rounded-full border-2 border-ink flex items-center justify-center"><IconChevL size={18}/></button>
          <button onClick={next} className="w-11 h-11 rounded-full border-2 border-ink flex items-center justify-center"><IconChevR size={18}/></button>
        </div>
      </div>
    </section>
  );
};

const CommunitySection = () => (
  <section className="bg-cream relative">
    <CloudDivider fill="#F2EAD9" flip/>
    <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 md:py-28 text-center">
      <span className="font-hand text-peachDeep text-[22px]">Our Community</span>
      <h2 className="font-display-tight mt-2 text-[36px] md:text-[52px] leading-[1.05]">
        Proudly <em className="text-sageDeep">Perth-based.</em>
      </h2>
      <p className="mt-5 text-ink/70 max-w-[640px] mx-auto text-[16px] md:text-[17px] leading-relaxed">
        We believe a nursery is woven into the place it calls home. Where we can, we work with local makers, growers and family-run businesses — keeping things close, considered and kind to our city.
      </p>

      {/* logo strip — placeholder marks */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[820px] mx-auto">
        {["Catering Twist", "Renu Bathrooms", "AMS Fire & Security"].map((n,i) => (
          <div key={i} className="h-20 rounded-2xl border border-dashed border-ink/20 bg-creamDeep/50 flex items-center justify-center">
            <span className="font-display italic text-ink/55 text-[18px]">{n}</span>
          </div>
        ))}
      </div>

      <p className="mt-10 text-[13px] text-ink/60 max-w-[680px] mx-auto">
        In partnership with <span className="font-semibold text-ink">Perth and Kinross Council</span> to deliver 1,140 hours of funded childcare.
      </p>
    </div>
  </section>
);

Object.assign(window, { RoomsSection, ApproachSection, SafeguardingSection, TestimonialsSection, CommunitySection });
