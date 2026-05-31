// Inline lucide-style icons (no external import needed)
const Ico = ({ d, size = 20, stroke = 1.7, className = "", children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const IconArrow = (p) => (
  <Ico {...p}>
    <path d="M5 12h14" /><path d="m13 5 7 7-7 7" />
  </Ico>
);
const IconArrowR = IconArrow;
const IconArrowL = (p) => (
  <Ico {...p}>
    <path d="M19 12H5" /><path d="m11 5-7 7 7 7" />
  </Ico>
);
const IconArrowUR = (p) => (
  <Ico {...p}>
    <path d="M7 17 17 7" /><path d="M7 7h10v10" />
  </Ico>
);
const IconPhone = (p) => (
  <Ico {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </Ico>
);
const IconMail = (p) => (
  <Ico {...p}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
    <path d="m22 7-10 6L2 7" />
  </Ico>
);
const IconPin = (p) => (
  <Ico {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Ico>
);
const IconClock = (p) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
  </Ico>
);
const IconHeart = (p) => (
  <Ico {...p}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </Ico>
);
const IconLeaf = (p) => (
  <Ico {...p}>
    <path d="M11 20A7 7 0 0 1 4 13c0-3 1-5 3-7 6-2 13-1 14 1 1 4-3 13-10 13Z" />
    <path d="M2 22c5-2 8-5 12-12" />
  </Ico>
);
const IconBook = (p) => (
  <Ico {...p}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
  </Ico>
);
const IconSun = (p) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </Ico>
);
const IconUsers = (p) => (
  <Ico {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Ico>
);
const IconSparkle = (p) => (
  <Ico {...p}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    <circle cx="12" cy="12" r="2.5" />
  </Ico>
);
const IconShield = (p) => (
  <Ico {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </Ico>
);
const IconCalendar = (p) => (
  <Ico {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </Ico>
);
const IconCoin = (p) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.5 9c-.5-1-1.5-1.5-2.5-1.5-1.5 0-3 .8-3 2.3s1.5 2.2 3 2.2 3 .7 3 2.2-1.5 2.3-3 2.3c-1 0-2-.5-2.5-1.5M12 6v12" />
  </Ico>
);
const IconBaby = (p) => (
  <Ico {...p}>
    <path d="M9 12h.01M15 12h.01" />
    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
    <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
  </Ico>
);
const IconFB = (p) => (
  <Ico {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
  </Ico>
);
const IconInsta = (p) => (
  <Ico {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </Ico>
);
const IconMenu = (p) => (
  <Ico {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Ico>
);
const IconClose = (p) => (
  <Ico {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Ico>
);
const IconCheck = (p) => (
  <Ico {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Ico>
);
const IconChevR = (p) => (
  <Ico {...p}><path d="m9 18 6-6-6-6" /></Ico>
);
const IconChevL = (p) => (
  <Ico {...p}><path d="m15 18-6-6 6-6" /></Ico>
);

Object.assign(window, {
  IconArrow, IconArrowR, IconArrowL, IconArrowUR,
  IconPhone, IconMail, IconPin, IconClock,
  IconHeart, IconLeaf, IconBook, IconSun, IconUsers, IconSparkle,
  IconShield, IconCalendar, IconCoin, IconBaby,
  IconFB, IconInsta, IconMenu, IconClose, IconCheck,
  IconChevR, IconChevL,
});
