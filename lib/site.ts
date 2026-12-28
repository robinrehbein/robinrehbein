import type { CSSProperties } from "react";

export const site = {
  name: "Robin Rehbein",
  role: "Software Engineer & Web Architect",
  location: "Stuttgart, Germany",
  email: "hello@robinrehbein.de",
  github: "https://github.com/robinrehbein",
  url: "https://robinrehbein.de",
  codingSince: 2015,
};

/** Absolute URL for a site path or an already absolute URL. */
export const absoluteUrl = (path: string) => /^https?:\/\//.test(path) ? path : `${site.url}${path === "/" ? "" : path}`;

/** Shortens a text to a search-snippet length at a word boundary. */
export function snippet(text: string, max = 158) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

/** Title, description, canonical, Open Graph and Twitter tags (and optional JSON-LD) for an indexable page. */
export function pageMeta(path: string, title: string, description: string, jsonLd: object[] = [], card?: { image: string; alt: string }) {
  const url = absoluteUrl(path);
  const image = absoluteUrl(card?.image ?? "/og-image.jpg");
  const alt = card?.alt ?? `${site.name} — ${site.role}`;
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
    ...jsonLd.map((schema) => ({ "script:ld+json": schema })),
  ];
}

export interface Project {
  slug: string;
  /** The project's page tells the longer story (lib/caseStudies.ts); links to it say so. */
  caseStudy?: boolean;
  role: string;
  status?: string;
  excerpt: string;
  index: string;
  title: string;
  /** The live site. Omit when it is offline. */
  href?: string;
  summary: string;
  description: string;
  tech: string;
  images: string[];
  /** Logo color for the project's wavy underline in the index. */
  brandColor: string;
  /** Darker hover text color, for brand colors too light to read as text. */
  brandText?: string;
  /** Lighter brand color for the dark theme, for brand colors too dark to see on dark paper. */
  brandDark?: string;
  /** Shown as a card under "Selected work" on the home page. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "noah",
    caseStudy: true,
    featured: true,
    brandColor: "#fc4c00",
    index: "01",
    title: "Noah",
    role: "Co-founder · Product engineering",
    status: "Launching 2027 · Waitlist open",
    excerpt: "A shared account for school classes, sports teams and clubs. I co-founded Noah and am building its backend, web platform and native apps end-to-end.",
    href: "https://join-noah.de",
    summary: "The shared account for groups without a legal form.",
    description:
      "Banks usually only open an account in a group's name for registered associations. School classes, running groups and teams without statutes fall through the cracks, and their money ends up in one member's private account. Noah will give them, and clubs too, an account of their own, with an IBAN for the group and shared responsibility. The launch is planned for 2027. I co-founded Noah in 2026 together with Fabian and am building the product end-to-end: a Kotlin and Ktor backend, React Router for the website and the admin app, and native Android and iOS apps that share their domain logic and API contracts through Kotlin Multiplatform.",
    tech: "Kotlin · Ktor · React Router · Kotlin Multiplatform",
    images: [
      "/noah_landing_desktop.webp",
      "/noah_landing_mobile.webp",
      "/noah_founders.webp",
    ],
  },
  {
    slug: "artwerk",
    featured: true,
    brandColor: "#5a776d",
    brandDark: "#93b5a8",
    index: "02",
    title: "artwerk studios",
    role: "Co-founder · Technical build",
    status: "Discontinued in 2026 · In dissolution",
    excerpt: "Personalized music posters, from a live preview to a premium print. I co-founded artwerk with two friends and focused on the technical build. We discontinued the business in 2026, and the company is being dissolved.",
    summary: "Favorite songs, turned into personalized posters.",
    description:
      "artwerk was a passion project I co-founded with two friends: customers turned a favorite song into a personalized poster, watched the live preview build in seconds and got it printed on premium paper in an environmentally friendly process. The shop was built on Next.js with Medusa as the headless commerce backend. As a co-founder I leaned hardest into the technical build, but all three of us were hands-on across the whole thing — product, design, business, no strict lanes. We discontinued the business in 2026, and the company is being dissolved.",
    tech: "Next.js · Medusa · TypeScript",
    images: [
      "/macbook_artwerk_landing_light.webp",
      "/iphone_artwerk_landing.webp",
      "/curved_3_artwerk_poster.webp",
      "/curved_1_artwerk_poster.webp",
      "/curved_2_artwerk_poster.webp",
    ],
  },
  {
    slug: "kirchmaier",
    featured: true,
    brandColor: "#dc83b2",
    brandText: "#a8457a",
    index: "03",
    title: "Kirchmaier & Staudacher",
    role: "Design & development",
    excerpt: "A digital presence for a property developer. I worked out the design with the client and built the frontend and deployment myself.",
    href: "https://www.kirchmaier-staudacher.de/",
    summary: "Digital presence for a property developer.",
    description:
      "Kirchmaier & Staudacher is a property developer that builds and holds its own real estate. I was the only developer on their website: I worked out the design closely with the client and built the frontend, on Svelte, and the deployment myself.",
    tech: "Svelte · TypeScript",
    images: [
      "/macbook_kirchmaier_landing_1.webp",
      "/iphone_kirchmaier_landing_1.webp",
      "/macbook_kirchmaier_landing_2.webp",
      "/iphone_kirchmaier_landing_2.webp",
      "/macbook_kirchmaier_landing_3.webp",
    ],
  },
  {
    slug: "aundohotline",
    brandColor: "#ff6f4f",
    brandText: "#b33922",
    index: "04",
    title: "A&O Hotline",
    role: "Design & development",
    excerpt: "Website and shop for the A&O Hotline podcast by Anahita and Olivia: new episodes, event recaps and tickets in one place.",
    href: "https://www.aundohotline.de",
    summary: "Website and shop for a weekly podcast.",
    description:
      "A&O Hotline is a weekly podcast by Anahita and Olivia, with live shows and community events. I built its website: the latest episodes pulled in from Spotify, galleries of past live events, and a shop for event tickets and merchandise. Built on Next.js with Medusa as the commerce backend and Stripe for payments.",
    tech: "Next.js · Medusa · Stripe · TypeScript",
    images: [
      "/aundohotline_landing_desktop.webp",
      "/aundohotline_landing_mobile.webp",
    ],
  },
  {
    slug: "anahitarehbein",
    brandColor: "#262626",
    brandDark: "#d6d6d6",
    index: "05",
    title: "Anahita Rehbein",
    role: "Design & development",
    excerpt: "The official link hub of content creator Anahita Rehbein, with a contact form for collaboration requests.",
    href: "https://anahitarehbein.de",
    summary: "Link hub and contact page for a content creator.",
    description:
      "The official home for Anahita Rehbein's channels — Instagram, TikTok, YouTube and the A&O Hotline podcast — plus a contact form for collaboration requests. Built with React Router and Express on Node, with privacy-friendly analytics and a cookie banner that keeps external embeds switched off until visitors opt in.",
    tech: "React Router · Express · Tailwind CSS",
    images: [
      "/anahita_landing_desktop.webp",
      "/anahita_landing_mobile.webp",
    ],
  },
];

export interface SideProject {
  slug: string;
  /** The project's page tells the longer story (lib/caseStudies.ts); links to it say so. */
  caseStudy?: boolean;
  title: string;
  /** Public link (usually GitHub). Omit for private projects. */
  href?: string;
  /** Public Google Play Store listing URL, when published. */
  playStoreUrl?: string;
  /** Shown instead of a link when there is no public repository. */
  note?: string;
  tagline: string;
  description: string;
  tech: string;
  icon: string;
  images?: string[];
  /** Shown in the lab teaser on the home page. */
  featured?: boolean;
}

export const sideProjects: SideProject[] = [
  {
    slug: "trailscape",
    title: "Trailscape",
    href: "https://github.com/robinrehbein/trailscape",
    tagline: "Tells you what to ride today — and builds the loop for it.",
    description:
      "A training companion for gravel and road bikes. Your watch's resting heart rate, HRV and sleep become a daily readiness score, the plan says what's due, and Trailscape builds a matching loop from your front door. Crash-safe GPS recording, Bluetooth sensors, offline maps — local-first, no account, no subscription.",
    tech: "Kotlin · Jetpack Compose · MapLibre · GPL-3.0",
    icon: "/lab_trailscape.webp",
    images: ["/trailscape_today.webp", "/trailscape_history.webp"],
    featured: true,
  },
  {
    slug: "drops",
    title: "Drops.",
    href: "https://github.com/robinrehbein/drops.",
    tagline: "A bean memory with dial-in helper for home espresso.",
    description:
      "Bought a bean again after a year? The recipe and grind setting are right there. Drops keeps your beans with roast date and freshness, logs dial-in attempts and saves the good one as the bean's recipe. A Kotlin Multiplatform app with an optional Ktor sync server — fully offline without an account.",
    tech: "Kotlin Multiplatform · Compose · SQLDelight · Ktor",
    icon: "/lab_drops.webp",
    images: ["/drops_library.webp", "/drops_bean.webp"],
  },
  {
    slug: "dottie",
    title: "Dottie.",
    href: "https://github.com/robinrehbein/dottie.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=de.robinrehbein.pointless",
    tagline: "A retro pixel reaction game — one tap decides.",
    description:
      "A dot circles a track; tap while it crosses the green zone, hit the bright center for PERFECT streaks. Rising scores unlock twists like pulsing, drifting and chained zones. Daily challenge, unlockable skins, a Wear OS companion — everything drawn in code, no assets.",
    tech: "Kotlin · Jetpack Compose · Wear OS",
    icon: "/lab_dottie.webp",
    images: ["/dottie_gameplay.webp", "/dottie_skins.webp"],
  },
  {
    slug: "pocketpi",
    caseStudy: true,
    title: "PocketPi",
    note: "Private repository",
    tagline: "Your coding agent's sessions, in your pocket.",
    description:
      "A native Android remote for the coding agents on my own computer, such as pi and Claude Code. Pair by QR code, follow sessions and subagents live, reply with text, voice, photos or files, and get a push when the agent finishes or has a question. A Wear OS app brings it to the wrist; everything is end-to-end encrypted.",
    tech: "Kotlin · Jetpack Compose · Wear OS",
    icon: "/lab_pocketpi.webp",
    images: ["/pocketpi_sessions.webp", "/pocketpi_chat.webp"],
    featured: true,
  },
  {
    slug: "mephi",
    title: "Mephi the Daemon",
    href: "https://github.com/robinrehbein/bevel-devil",
    tagline: "A troll platformer where the devil deals the traps.",
    description:
      "Bevel, a tiny data packet, just wants to reach the door, and Mephi, the croupier of hell, deals a trap card against him at every step. 144 levels descend from a hellish basement through a data center down to the circuit board. Hell-CRT pixel look, synthesized sound, an 80 KB APK.",
    tech: "Kotlin · Custom pixel renderer · Android",
    icon: "/lab_mephi.webp",
    images: ["/mephi_title.webp", "/mephi_trap.webp"],
    featured: true,
  },
  {
    slug: "birdy",
    title: "Birdy",
    href: "https://github.com/robinrehbein/birdy",
    tagline: "Tap. Dodge. Fly through — a one-finger arcade flyer in 3D.",
    description:
      "A low-poly 3D arcade flyer: tap to flap, swipe to switch between three lanes, each with its own gap in the pipes. Gaps shrink and move, cacti pop out in time with the music, zones change as you go. Kotlin Multiplatform with a hand-written OpenGL ES renderer.",
    tech: "Kotlin Multiplatform · Compose · OpenGL ES",
    icon: "/lab_birdy.webp",
    images: ["/birdy_lanes.webp", "/birdy_shop.webp"],
  },
  {
    slug: "mini-networks",
    title: "Mini Networks",
    href: "https://github.com/robinrehbein/mini-networks",
    tagline: "Mini Metro, but you're wiring the internet.",
    description:
      "Devices request services, you lay the cables, from ISDN to fiber, and keep bandwidth and ping in check while excavators cut your lines and servers overload. Five sceneries from the late '90s to 2030 on an isometric map, rendered in Kotlin with OpenGL ES, no game engine.",
    tech: "Kotlin · OpenGL ES · Android",
    icon: "/lab_mininetworks.webp",
    images: ["/mininetworks_town.webp", "/mininetworks_wireless.webp"],
    featured: true,
  },
];

export interface Position {
  role: string;
  company: string;
  /** Omit when the company's site is offline. */
  companyUrl?: string;
  period: string;
  current: boolean;
  description: string;
  /** Brand color for the company's wavy underline. */
  brandColor: string;
  /** Darker hover text color, for brand colors too light to read as text. */
  brandText?: string;
  /** Lighter brand color for the dark theme, for brand colors too dark to see on dark paper. */
  brandDark?: string;
}

/** The wavy underline in a given colour, as the SVG tile .link-wavy draws (period, crest to trough, stroke, tile height). */
export function waveImage(color: string, period = 7.5, height = 3, stroke = 1.6, h = 6.4) {
  const mid = h / 2, half = period / 2;
  const path = `M${-half} ${mid}Q${-period / 4} ${mid + height} 0 ${mid}T${half} ${mid}T${period} ${mid}T${period + half} ${mid}`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${period}' height='${h}' viewBox='0 0 ${period} ${h}'><path d='${path}' fill='none' stroke='${color}' stroke-width='${stroke}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** CSS variables consumed by .link-wavy-brand; `dark` replaces the color on dark paper when it is too dark to see there. */
export function brandStyle(color: string, text?: string, dark?: string) {
  return {
    "--wave-img": waveImage(color),
    "--brand-text": text ?? color,
    "--brand-dark": dark ?? color,
    ...(dark && { "--wave-img-dark": waveImage(dark) }),
  } as CSSProperties;
}

export const positions: Position[] = [
  {
    role: "Co-Founder",
    company: "Noah",
    companyUrl: "https://join-noah.de",
    period: "01/2026 — today",
    current: true,
    brandColor: "#fc4c00",
    description:
      "I'm responsible for product engineering and architecture at Noah, building the platform end-to-end — Kotlin and Ktor on the backend, React Router on the web, native Android and iOS apps on a shared Kotlin Multiplatform core — from data model to the last pixel, alongside co-founder Fabian.",
  },
  {
    role: "Senior Software Engineer",
    company: "Mimacom",
    companyUrl: "https://mimacom.com",
    period: "01/2026 — today",
    current: true,
    brandColor: "#ff0651",
    description:
      "At Mimacom, a software and consulting company, I design and build software for client projects as a senior engineer — from architecture decisions to shipping code. I also work as an AI forward deployed engineer, support pre-sales on AI topics and help wherever AI comes up.",
  },
  {
    role: "Co-Founder",
    company: "artwerk studios",
    period: "03/2023 — 2026",
    current: false,
    brandColor: "#5a776d",
    brandDark: "#93b5a8",
    description:
      "Co-founded artwerk with two friends — an online shop where customers personalized posters from their favorite songs, built on Next.js with Medusa as the commerce backend. I leaned hardest into the technical build, but all three of us stayed hands-on across product, design and business. We discontinued the business in 2026, and the company is being dissolved.",
  },
  {
    role: "Head of Development & Tech Lead",
    company: "Neosfer",
    companyUrl: "https://neosfer.de",
    period: "11/2022 — 12/2025",
    current: false,
    brandColor: "#00ffc2",
    brandText: "#00805f",
    description:
      "Neosfer is the innovation unit of Commerzbank AG. As Head of Development I led the development team, and as tech lead I was responsible for architecture and technical decisions. We built the event platform for the Impact Festival (impact-festival.earth) and prototypes for new business ideas.",
  },
  {
    role: "Senior Consultant",
    company: "MHP — A Porsche Company",
    companyUrl: "https://mhp.com",
    period: "08/2019 — 10/2022",
    current: false,
    brandColor: "#1d4ed8",
    brandDark: "#7b9bf5",
    description:
      "At MHP I initially worked as a consultant, developing a custom application for Porsche AG using Java and Spring. Later, as a senior consultant, I transitioned to a fully AWS-based project, where I was part of a team that developed two IoT applications to automate logistics and monitoring for manufacturers.",
  },
  {
    role: "IT Architect",
    company: "T-Systems / Deutsche Telekom",
    companyUrl: "https://t-systems.com",
    period: "10/2015 — 07/2019",
    current: false,
    brandColor: "#e20074",
    description:
      "I started in a dual study program, combining my degree with work at Deutsche Telekom until 2018, and stayed on as an IT architect. At Deutsche Telekom I planned and built network solutions for large customers, focusing on LAN and WLAN with Cisco and Meraki. At T-Systems International I contributed to a digital-twin concept, built an anomaly detection system using SVM and neural network techniques, and created and evaluated architecture prototypes for PLM software in C#.",
  },
];

export interface Certification {
  title: string;
  issuer?: string;
  year?: string;
  href?: string;
}

export const certifications: Certification[] = [
  {
    title: "Claude Certification — AI-Assisted Engineering",
    issuer: "Anthropic",
    year: "2026",
    href:
      "https://www.credly.com/badges/a95d77a3-7acc-4f00-aa8e-178f778e2b86/public_url",
  },
  {
    title: "CPSA-F — Software Architecture Foundation",
    issuer: "iSAQB",
    year: "2025",
  },
  {
    title: "Professional Scrum Master I",
    issuer: "Scrum.org",
    year: "2023",
  },
  {
    title: "Professional Scrum Product Owner I",
    issuer: "Scrum.org",
    year: "2023",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2020",
  },
];

export const likes = [
  "Coffee!",
  "Plants.",
  "Biking.",
  "Custom Keyboards.",
];
