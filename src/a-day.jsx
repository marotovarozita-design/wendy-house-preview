// A Day at The Wendy House — content-heavy editorial walkthrough

const DayPageHeader = () => (
  <section className="bg-cream relative overflow-hidden">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20">
      <div className="text-[13px] text-ink/55 mb-6 flex items-center gap-2">
        <a href="index.html" className="hover:text-sageDeep">Home</a>
        <span className="text-ink/30">/</span>
        <span className="text-ink/80">A Day at The Wendy House</span>
      </div>
      <span className="font-hand italic text-peachDeep text-[24px]">A Day at The Wendy House</span>
      <h1 className="font-display-tight mt-3 text-[44px] md:text-[72px] leading-[1.02] text-ink max-w-[860px]">
        Come and explore <em className="text-sageDeep">what a day looks like.</em>
      </h1>
      <p className="mt-7 text-ink/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[680px]">
        From the first hello at the door to the last hug goodbye, every moment is shaped around your child.
      </p>

      {/* day clock motif */}
      <div className="mt-10 flex items-center gap-4 text-[12px] uppercase tracking-wider text-ink/55 font-semibold">
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-sage"></span> Arrive</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-bumble"></span> Play</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-peachDeep"></span> Eat</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-butter"></span> Rest</span>
        <span className="text-ink/20">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-owl"></span> Home</span>
      </div>
    </div>
    <StarDoodle className="absolute top-24 right-12 hidden md:block" size={20} color="#7A9471"/>
    <SparkDoodle className="absolute top-40 left-10 hidden md:block" size={16} color="#EBA47A"/>
  </section>
);

const StaffSection = () => (
  <section className="bg-cream">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 py-16 md:py-24">
      <span className="font-hand italic text-peachDeep text-[22px]">Our Team</span>
      <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05] max-w-[760px]">
        Exceptional care begins with <em className="text-sageDeep">exceptional people.</em>
      </h2>
      <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[680px]">
        Our team is made up of wonderful humans who bring deep knowledge and expertise, alongside genuine warmth, kindness, and compassion. Together, they create a nurturing environment where every child feels safe, understood, and truly at home in our little haven.
      </p>

      {/* quote banner */}
      <div className="mt-12 relative bg-sage text-cream rounded-[28px] px-7 py-10 md:px-14 md:py-14 overflow-hidden">
        <div className="absolute top-6 right-8 opacity-30"><SparkDoodle size={22} color="#FAF6F0"/></div>
        <div className="absolute bottom-6 left-8 opacity-30"><StarDoodle size={20} color="#FAF6F0"/></div>
        <svg className="text-cream/30 mb-2" width="38" height="28" viewBox="0 0 32 24" aria-hidden="true">
          <path d="M2 22 V14 Q 2 4 12 2 V8 Q 8 10 8 14 H14 V22 Z M18 22 V14 Q 18 4 28 2 V8 Q 24 10 24 14 H30 V22 Z" fill="currentColor"/>
        </svg>
        <p className="font-display italic text-[24px] md:text-[34px] leading-[1.25] max-w-[800px]">
          I love working at The Wendy House because every day feels like family.
        </p>
        <p className="mt-5 text-cream/70 text-[12px] uppercase tracking-wider font-semibold">— Wendy House team member</p>
      </div>
    </div>
  </section>
);

// small bespoke icons for play/curriculum pills
const PlayIco = ({ kind, size = 22 }) => {
  const stroke = "#2A3A2E";
  const w = size, sw = 1.6;
  switch (kind) {
    case "independence": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="6" r="3"/><path d="M12 9v8M8 14l4-2 4 2M9 22l3-5 3 5"/>
      </svg>);
    case "motor": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12c2-4 6-6 9-6s7 2 9 6c-2 4-6 6-9 6s-7-2-9-6Z"/><circle cx="12" cy="12" r="2.5"/>
      </svg>);
    case "comm": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11c0-3 3-6 7-6s7 3 7 6-3 6-7 6c-1 0-2 0-3-.4L3 18l1.5-3C3.5 14 3 12.5 3 11Z"/>
        <circle cx="8" cy="11" r="0.8" fill={stroke}/><circle cx="11" cy="11" r="0.8" fill={stroke}/><circle cx="14" cy="11" r="0.8" fill={stroke}/>
      </svg>);
    case "confidence": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 L14 8 L20 8 L15 12 L17 19 L12 15 L7 19 L9 12 L4 8 L10 8 Z"/>
      </svg>);
    case "creativity": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c5 0 9 3 9 7s-3 5-5 4-3 1-2 3-2 4-5 4-7-3-7-7 4-11 10-11Z"/>
        <circle cx="8" cy="10" r="1" fill={stroke}/><circle cx="12" cy="7" r="1" fill={stroke}/><circle cx="16" cy="10" r="1" fill={stroke}/>
      </svg>);
    case "problem": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="6"/><path d="M9 9c0-2 1.5-3 3-3s3 1 3 3c0 2-3 2-3 4M12 16h0"/>
        <path d="M9 18h6M10 21h4"/>
      </svg>);
    case "literacy": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h7v16H4zM13 4h7v16h-7z"/><path d="M6 8h3M6 12h3M15 8h3M15 12h3"/>
      </svg>);
    case "sensory": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12c0-4 3-7 7-7s7 3 7 7-3 7-7 7"/><path d="M5 12H2M8 17l-2 2M8 7L6 5"/>
        <circle cx="12" cy="12" r="2.5"/>
      </svg>);
    case "science": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3v6L4 19c-1 2 1 3 3 3h10c2 0 4-1 3-3l-5-10V3"/><path d="M8 3h8"/><circle cx="11" cy="16" r="0.8" fill={stroke}/>
      </svg>);
    case "creative": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l4-1 12-12-3-3L4 17l-1 4Z"/><path d="M14 6l3 3"/>
      </svg>);
    case "physical": return (
      <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2"/><path d="M9 22l1-7-3-3 3-4 5 1 4 4M14 22l-1-7"/>
      </svg>);
    default: return null;
  }
};

const PILL_BG = ["bg-sage/20","bg-peach/40","bg-bumble/25","bg-butter/50"];

const PlaySection = () => {
  const skills = [
    { k: "independence", label: "Independence" },
    { k: "motor", label: "Motor Skills" },
    { k: "comm", label: "Communication" },
    { k: "confidence", label: "Confidence" },
    { k: "creativity", label: "Creativity" },
    { k: "problem", label: "Problem-Solving" },
  ];
  return (
    <section className="bg-creamDeep">
      <div className="max-w-[1080px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Play</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05] max-w-[700px]">
          Play that <em className="text-sageDeep">grows with</em> your child.
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[680px]">
          We take great pride in the play that enhances your child's development, both indoors and outdoors. We value every child's voice, and adapt our environments and experiences to reflect children's interests, passions, and natural curiosity.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {skills.map((s,i)=>(
            <div key={i} className={`${PILL_BG[i % 4]} rounded-2xl px-5 py-4 flex items-center gap-3 border border-ink/5`}>
              <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center shrink-0">
                <PlayIco kind={s.k}/>
              </span>
              <span className="font-semibold text-ink text-[15px]">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-peach rounded-[24px] p-7 md:p-9 relative overflow-hidden">
          <div className="absolute top-4 right-6"><SparkDoodle size={18}/></div>
          <p className="font-display italic text-[20px] md:text-[26px] leading-[1.35] text-ink max-w-[820px]">
            Our approach to play is guided by Realising the Ambition and Space to Grow, ensuring every experience is thoughtfully designed.
          </p>
        </div>
      </div>
    </section>
  );
};

// Accordion for Your Child sections
const Accordion = ({ id, label, defaultOpen, children, openId, setOpenId }) => {
  const open = openId === id;
  return (
    <div className={`rounded-[24px] overflow-hidden border border-ink/10 transition ${open ? "bg-cream shadow-soft" : "bg-creamDeep/40"}`}>
      <button onClick={()=>setOpenId(open ? null : id)} className="w-full text-left px-6 md:px-8 py-6 flex items-center justify-between gap-4">
        <span className="flex items-center gap-4">
          <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${open ? "bg-sage text-cream" : "bg-cream text-ink border border-ink/10"}`}>
            <IconShield size={18}/>
          </span>
          <span className="font-display text-[22px] md:text-[26px] text-ink">{label}</span>
        </span>
        <span className={`w-9 h-9 rounded-full flex items-center justify-center transition ${open ? "rotate-45 bg-ink text-cream" : "bg-cream border border-ink/10"}`}>
          <IconClose size={16}/>
        </span>
      </button>
      <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 pb-8">{children}</div>
        </div>
      </div>
    </div>
  );
};

const YourChildSection = () => {
  const [openId, setOpenId] = React.useState("settle");
  return (
    <section className="bg-cream">
      <div className="max-w-[980px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Your Child</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05] max-w-[760px]">
          Your child is at the heart of <em className="text-sageDeep">every decision</em> we make.
        </h2>

        <div className="mt-10 space-y-4">
          <Accordion id="settle" label="Settling In to The Wendy House" defaultOpen openId={openId} setOpenId={setOpenId}>
            <p className="text-ink/75 text-[16px] leading-[1.7] max-w-[760px]">
              When joining The Wendy House, we offer complimentary settling-in sessions, giving both you and your child the opportunity to experience our setting, build trust, and begin forming meaningful connections with our team. Every child settles in their own way, which is why our thoughtful approach considers both your child's needs and yours, supporting you both every step of the way.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                "Regular updates and open communication",
                "A dedicated key person",
                "Gentle, well-supported transitions",
              ].map((p,i)=>(
                <span key={i} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/15 text-sageDeep border border-sage/20 text-[13px] font-semibold">
                  <IconCheck size={14}/> {p}
                </span>
              ))}
            </div>
          </Accordion>

          <Accordion id="safe" label="Safeguarding and Security" openId={openId} setOpenId={setOpenId}>
            <p className="text-ink/75 text-[16px] leading-[1.7] max-w-[760px]">
              Your child's safety is at the heart of everything we do. All visitors are carefully ID-checked and never left unsupervised. We will only ever release children to a parent or authorised guardian. With a vigilant, highly trained team and clear safeguarding practices, you can feel confident your child is safe in our care, every moment of every day.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5 md:gap-7 max-w-[640px]">
              {[
                { name: "Laura", role: "Manager & Child Protection Officer", quote: "“Every child should feel seen, heard and held.”", bg: "#7A9471" },
                { name: "Alanna", role: "Child Protection Officer", quote: "“Safety is built in the small, daily moments.”", bg: "#F4C9A8" },
              ].map((p,i) => (
                <div key={i} className="text-center">
                  <div className="relative">
                    <PortraitSilhouette bg={p.bg} className="w-full"/>
                    <span className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-cream text-[10px] font-semibold text-ink/70 border border-ink/10">portrait placeholder</span>
                  </div>
                  <h4 className="font-display text-[18px] mt-3">{p.name}</h4>
                  <p className="text-[11px] text-ink/60 uppercase tracking-wide font-semibold">{p.role}</p>
                  <p className="font-hand text-[16px] text-ink/80 mt-2">{p.quote}</p>
                </div>
              ))}
            </div>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

const FoodSection = () => (
  <section className="bg-creamDeep">
    <div className="max-w-[980px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <span className="font-hand italic text-peachDeep text-[22px]">Food and Snack</span>
      <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
        Real food, <em className="text-sageDeep">made with care.</em>
      </h2>
      <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[700px]">
        Throughout the day, children enjoy a morning snack, a nutritious lunch, and an afternoon snack, ensuring they're well fuelled and ready to learn and play. We take great care in creating a positive, relaxed atmosphere during mealtimes, where children are encouraged to be independent and enjoy the social experience of eating together.
      </p>

      {/* meal timeline */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { time: "9:30", label: "Morning snack", c: "bg-bumble/25" },
          { time: "12:00", label: "Nutritious lunch", c: "bg-sage/15" },
          { time: "15:00", label: "Afternoon snack", c: "bg-peach/40" },
        ].map((m,i)=>(
          <div key={i} className={`${m.c} rounded-2xl px-5 py-5 border border-ink/5 flex items-center gap-4`}>
            <span className="font-display text-[28px] text-ink leading-none">{m.time}</span>
            <span className="font-semibold text-ink text-[15px]">{m.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-peach rounded-[24px] p-7 md:p-9 relative overflow-hidden">
        <div className="absolute top-4 right-6"><StarDoodle size={20}/></div>
        <p className="font-display italic text-[20px] md:text-[26px] leading-[1.35] text-ink max-w-[820px]">
          We carefully consider all dietary needs, preferences, and allergies, ensuring every child feels included and well cared for.
        </p>
      </div>
    </div>
  </section>
);

const HeartDoodle = ({ size = 50, fill = "#FAF6F0" }) => (
  <svg viewBox="0 0 50 46" width={size} height={size * 46/50} aria-hidden="true">
    <path d="M25 42 C8 30 4 20 8 12 C12 4 22 4 25 12 C28 4 38 4 42 12 C46 20 42 30 25 42 Z"
      fill={fill} stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const ChefHatDoodle = ({ size = 90 }) => (
  <svg viewBox="0 0 80 80" width={size} height={size} aria-hidden="true">
    <path d="M16 44 Q4 36 12 24 Q12 14 24 14 Q28 6 40 8 Q52 6 56 14 Q68 14 68 24 Q76 36 64 44 Z" fill="#FAF6F0" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M16 44 H64 V52 H16 Z" fill="#F4C9A8" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M22 56 V70 M58 56 V70 M22 70 H58 V64 H22 Z" stroke="#2A3A2E" strokeWidth="1.4" fill="#FAF6F0"/>
  </svg>
);
const SpoonDoodle = ({ size = 70 }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true">
    <ellipse cx="20" cy="20" rx="12" ry="9" fill="#C4B8A8" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M28 26 L52 50" stroke="#C4B8A8" strokeWidth="6" strokeLinecap="round"/>
    <path d="M28 26 L52 50" stroke="#2A3A2E" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
  </svg>
);
const VeggieDoodle = ({ size = 80 }) => (
  <svg viewBox="0 0 80 60" width={size} height={size * 60/80} aria-hidden="true">
    {/* carrot */}
    <path d="M8 50 L16 22 L26 50 Z" fill="#EBA47A" stroke="#2A3A2E" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M14 22 Q12 12 18 12 M18 22 Q22 14 26 16" stroke="#5E7A57" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
    {/* apple */}
    <circle cx="48" cy="38" r="14" fill="#7A9471" stroke="#2A3A2E" strokeWidth="1.6"/>
    <path d="M48 22 Q52 18 56 20" stroke="#5E7A57" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* leaf */}
    <path d="M62 28 Q72 22 74 32 Q66 34 62 28 Z" fill="#5E7A57" stroke="#2A3A2E" strokeWidth="1.4"/>
  </svg>
);

const ChefSection = () => (
  <section className="bg-cream">
    <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-20 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* blob */}
        <div className="relative">
          <div className="relative w-full max-w-[460px] h-[400px] md:h-[480px] mx-auto">
            <div className="absolute inset-0 blob-c bg-peach/40"></div>
            <div className="absolute inset-8 blob-a bg-peach"></div>
            <div className="absolute top-8 left-10 float-slower"><ChefHatDoodle size={110}/></div>
            <div className="absolute bottom-12 right-10 float-slow"><SpoonDoodle size={86}/></div>
            <div className="absolute bottom-16 left-12"><VeggieDoodle size={100}/></div>
            <div className="absolute top-16 right-14"><HeartDoodle size={42} fill="#FAF6F0"/></div>
            <SparkDoodle className="absolute top-10 right-1/3" size={16}/>
            <StarDoodle className="absolute bottom-4 right-1/3" size={18}/>

            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-cream text-[11px] font-semibold text-ink/70 border border-ink/10 shadow-soft">
              portrait placeholder
            </span>
          </div>
        </div>

        {/* copy */}
        <div className="max-w-[540px]">
          <span className="font-hand italic text-peachDeep text-[22px]">Our Chef</span>
          <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05]">
            Meet <em className="text-sageDeep">Andzelika.</em>
          </h2>
          <div className="mt-6 relative">
            <svg className="text-peachDeep/60 absolute -left-1 -top-2" width="28" height="22" viewBox="0 0 32 24" aria-hidden="true">
              <path d="M2 22 V14 Q 2 4 12 2 V8 Q 8 10 8 14 H14 V22 Z M18 22 V14 Q 18 4 28 2 V8 Q 24 10 24 14 H30 V22 Z" fill="currentColor"/>
            </svg>
            <p className="font-display italic text-[18px] md:text-[20px] leading-[1.55] text-ink/85 pl-8">
              Hi! I'm Andzelika, and I make all the yummy, healthy meals for The Wendy House. I'm passionate about creating fresh, balanced, and nutritious food that supports children's growth and wellbeing, while still being full of flavour and fun. I use quality ingredients every day and always consider all dietary needs, so every child can enjoy their meals, try new things, and leave the table feeling happy. Keep an eye on the Famly app for updates from my kitchen.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-4">
            {/* placeholder links */}
            <a href="#" className="inline-flex items-center gap-2 text-ink font-semibold hover:text-sageDeep text-[14px] underline-offset-4 hover:underline">
              Visit Catering Twist website <IconArrowUR size={14}/>
            </a>
            <a href="#" className="inline-flex items-center gap-2 text-ink font-semibold hover:text-sageDeep text-[14px] underline-offset-4 hover:underline">
              Follow on Facebook <IconArrowUR size={14}/>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const NutritionFooter = () => (
  <section className="bg-cream">
    <div className="max-w-[820px] mx-auto px-4 md:px-8 pb-16 md:pb-24 text-center">
      <div className="flex items-center justify-center gap-3 text-ink/55 mb-3">
        <span className="w-8 h-px bg-ink/20"></span>
        <SparkDoodle size={14} color="#2A3A2E"/>
        <span className="w-8 h-px bg-ink/20"></span>
      </div>
      <p className="text-ink/65 text-[14px] md:text-[15px] leading-[1.7] italic">
        Our approach to food is guided by national best practice, including the Scottish Government's <span className="not-italic font-semibold text-ink/80">Setting the Table</span> and <span className="not-italic font-semibold text-ink/80">NHS nutritional guidance</span>, giving you confidence that your child receives meals that support overall health and development.
      </p>
    </div>
  </section>
);

const CurriculumSection = () => {
  const cards = [
    { k: "literacy", label: "Early Literacy & Numeracy", c: "bg-sage/20" },
    { k: "sensory",  label: "Sensory Exploration",       c: "bg-peach/40" },
    { k: "science",  label: "Science & Discovery",       c: "bg-bumble/25" },
    { k: "creative", label: "Creative Expression",       c: "bg-butter/50" },
    { k: "physical", label: "Physical Development",      c: "bg-owl/40" },
  ];
  return (
    <section className="bg-creamDeep">
      <div className="max-w-[1080px] mx-auto px-4 md:px-8 py-20 md:py-24">
        <span className="font-hand italic text-peachDeep text-[22px]">Curriculum</span>
        <h2 className="font-display-tight mt-2 text-[34px] md:text-[48px] leading-[1.05] max-w-[720px]">
          A curriculum that lays <em className="text-sageDeep">strong foundations.</em>
        </h2>
        <p className="mt-5 text-ink/75 text-[16px] md:text-[17px] leading-[1.7] max-w-[680px]">
          At The Wendy House, our curriculum is purposefully designed to give children the knowledge and confidence to shape their future. Through child-led exploration and carefully planned experiences, children are introduced to a wide range of learning opportunities.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c,i)=>(
            <div key={i} className={`${c.c} rounded-[20px] p-5 border border-ink/5 flex flex-col gap-4 min-h-[150px]`}>
              <span className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center">
                <PlayIco kind={c.k} size={24}/>
              </span>
              <h3 className="font-display text-[19px] leading-[1.2] mt-auto">{c.label}</h3>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-sage text-cream rounded-[24px] p-7 md:p-9 relative overflow-hidden">
          <div className="absolute top-4 right-6 opacity-40"><LeafDoodle size={28} fill="#FAF6F0" stroke="#FAF6F0"/></div>
          <p className="font-display italic text-[20px] md:text-[26px] leading-[1.35] max-w-[820px]">
            We embed sustainability and eco-conscious values into our curriculum, encouraging children to develop a lasting respect for their community and the planet.
          </p>
        </div>
      </div>
    </section>
  );
};

const ClosingBanner = () => (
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
      <h2 className="font-display italic text-[32px] md:text-[54px] leading-[1.1] max-w-[900px] mx-auto" style={{textWrap: 'balance'}}>
        We want every child to leave our setting full of confidence, curiosity, and love for learning.
      </h2>
      <a href="contact.html" className="mt-10 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-ink font-semibold hover:bg-bumble transition shadow-card">
        Book a Visit <IconArrow size={18}/>
      </a>
    </div>
  </section>
);

const DayApp = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <DayPageHeader />
      <StaffSection />
      <PlaySection />
      <YourChildSection />
      <FoodSection />
      <ChefSection />
      <NutritionFooter />
      <CurriculumSection />
      <ClosingBanner />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<DayApp />);
