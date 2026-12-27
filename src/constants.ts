export const CONTACT = {
  email: "team@articulatex.in",
  phones: [
    { label: "+91 95117 45106", href: "tel:+919511745106" },
    { label: "+91 90674 86470", href: "tel:+919067486470" },
  ],
  whatsappUrl: `https://wa.me/919511745106?text=${encodeURIComponent("Hi ArticulateX, I'd like to know more about your coaching.")}`,
  brochureUrl: "/articulatex-brochure.pdf",
} as const;

export const TAGLINE = "From Um to Unmissible.";

export const LEAD_ROLES = ["Founder", "Leader", "Working professional", "Student", "Organisation"] as const;

export const APP_CONTENT = {
  brand: { wordmark: "Articulate", mark: "X", uppercase: "ARTICULATE" },
  navigation: {
    items: [
      { name: "Courses", href: "#courses" },
      { name: "Method", href: "#method" },
      { name: "Mentors", href: "#mentors" },
      { name: "Contact", href: "#contact" },
    ],
    getStarted: "Book a free demo", menu: "Menu", close: "Close", toggleTheme: "Toggle theme",
  },
  hero: {
    location: "Mumbai · Worldwide",
    headlineLead: "Communication coaching,", headlineAccent: "led by practitioners.",
    description: "Live 1-on-1 coaching for your real pitch, interview or presentation, from people who’ve worked in boardrooms, cockpits and deal rooms.",
    primaryCta: "Book your free demo class", coursesCta: "See the courses",
  },
  leadForm: {
    top: { headlineLead: "Bring something real.", headlineAccent: "We’ll work on it live.", copy: "Leave your details and we’ll set up one live session on your actual pitch, review or interview." },
    bottom: { headlineLead: "The meeting you fear is", headlineAccent: "the one to start with.", copy: "Experience one live session before you commit to anything." },
    submit: "Get my free demo slot", whatsapp: "Chat with us on WhatsApp",
  },
  numbers: [
    { value: "100+", label: "learners coached" },
    { value: "2,400+", label: "live sessions" },
    { value: "0", label: "recorded lectures" },
  ],
  lostRooms: {
    eyebrow: "Why it matters", headlineLead: "Most rooms are lost in the", headlineAccent: "first two minutes.",
    copy: "Decision-makers decide whether they trust your thinking in the first 30 seconds.",
    stats: [
      { value: "44%", label: "of projects fail or stall because of poor communication." },
      { value: "$12,506", label: "lost per employee, every single year." },
    ],
    scene: "Picture 11:04 AM on a Tuesday. Your smartest lead just spent forty hours building the deck, and lost three VPs in ninety seconds of rushed talking.",
    promise: "We step in before that meeting happens, so you walk out proud and heard.",
    points: [
      "Solid decks get tuned out before slide three when the opening drags.",
      "Prepared speakers lose conviction the moment Q&A goes off-script.",
      "One-day workshops feel useful on Friday and disappear by Monday.",
    ],
    sources: "Sources: Economist Intelligence Unit (project delays and failures); Grammarly & The Harris Poll (annual productivity loss per employee).",
  },
  session: {
    eyebrow: "Inside one class", headlineLead: "How a single", headlineAccent: "60‑minute session works.",
    copy: "Real pushback, safely, before your investors do it for sport.",
    steps: [
      { time: "00–10 min", start: 0, title: "Decode the nerve", copy: "Baseline warm-up. A cold 90-second prompt reads your nerves, breath and pacing." },
      { time: "10–30 min", start: 10, title: "Carve the signal", copy: "We strip the filler from your real pitch or talk until one clear structure stands out." },
      { time: "30–48 min", start: 30, title: "Rehearse under real pushback", copy: "Role-play a sceptical investor, boss or panel. We push back on the “ums” and play back the “wows”." },
      { time: "48–60 min", start: 48, title: "Score the shift", copy: "Your scorecard, plus one focused rep set to practise for next time." },
    ],
  },
  mentors: {
    eyebrow: "Mentors", headlineLead: "Mentors who have led rooms,", headlineAccent: "not just taught about them.",
    copy: "You train with people who have survived deal rooms, flight decks and AI labs.",
    items: [
      { name: "Aniket Suryavanshi", field: "Strategy", background: "BCG · Godrej · Harvard Business School ALP", focus: "Executive narratives, deal rooms and strategic Q&A.", image: "/images/brochure/aniket-suryavanshi.webp" },
      { name: "Vineet Ravishankar", field: "Business", background: "Airbus · Air India · CAE · 21 Ivy League & Russell Group offers", focus: "High-pressure composure and interview precision.", image: "/images/brochure/vineet-ravishankar.webp" },
      { name: "Trishika Rokade", field: "Psychology", background: "King’s · AI & LLM Strategy · Industrial Psychologist", focus: "Speaking anxiety, cognitive framing and room awareness.", image: "/images/brochure/trishika-rokade.webp" },
    ],
    bench: { title: "Specialist bench", copy: "Mentors across strategy, aviation, psychology and tech, matched to your goals on a discovery call." },
  },
  progress: {
    eyebrow: "How we score progress", headlineLead: "Progress you can see", headlineAccent: "in numbers.",
    copy: "Confidence is slippery to invoice. Five scores aren’t.",
    // Illustrative values read off the brochure chart, not learner data.
    skills: [
      { name: "Structure", before: 38, after: 84 },
      { name: "Delivery", before: 34, after: 80 },
      { name: "Q&A", before: 22, after: 72 },
      { name: "Composure", before: 26, after: 80 },
      { name: "Presence", before: 30, after: 76 },
    ],
    stages: [
      { title: "Day 1 · Baseline", copy: "A recorded, unfiltered talk before coaching begins." },
      { title: "Every session · Scorecard", copy: "Your mentor logs a scorecard after each 60-minute session." },
      { title: "Final capstone · Before & after", copy: "A mock-room presentation with a side-by-side report." },
    ],
  },
  stories: {
    eyebrow: "Learner stories", headlineLead: "Same tough room,", headlineAccent: "seven weeks apart.",
    before: { week: "Week 1", quote: "I know my numbers cold. I just speed up the moment two VPs look sceptical." },
    after: { week: "Week 8", quote: "Same tough room, half the slides, zero rushing, and we closed the next step in the meeting." },
  },
  organisations: {
    eyebrow: "For companies and colleges", headlineLead: "Coaching for companies,", headlineAccent: "startups and institutions.",
    copy: "Your managers don’t need another personality quiz or an awkward trust fall. They need to stop losing client renewals in Q&A.",
    offers: [
      { title: "Corporate cohorts", copy: "Live coaching programmes for managers and client-facing teams." },
      { title: "Institutions", copy: "Placement, viva and speaking modules for colleges and academies." },
      { title: "Workshops", copy: "Focused half-day or multi-day sprints for offsites, launches and demo days." },
    ],
    rolloutLabel: "How the rollout works",
    rollout: ["Needs assessment", "Custom curriculum", "Live coaching", "L&D progress report"],
    cta: "Talk to us about your team",
  },
  founders: {
    eyebrow: "A note from the founders", headlineLead: "Competence sets your floor.", headlineAccent: "Communication sets your price.",
    paragraphs: [
      "We didn’t start ArticulateX out of a love for public-speaking trophies. We started it because we got tired of watching brilliant founders, engineers and analysts stay quiet while louder voices took credit for half-baked ideas.",
      "Between BCG deal rooms and Airbus cockpits, we learned one rule: competence sets your floor, communication sets your price.",
    ],
    people: [
      { name: "Aniket Suryavanshi", role: "Founder, Strategy", image: "/images/brochure/aniket-suryavanshi.webp" },
      { name: "Vineet Ravishankar", role: "Co-founder", image: "/images/brochure/vineet-ravishankar.webp" },
      { name: "Mohsin R Serkhel", role: "Co-founder", image: "/images/brochure/mohsin-serkhel.webp" },
    ],
  },
  ticker: ["Clarity", "Courage", "Connection", "Presence", "Impact"],
  focusAreas: {
    eyebrow: "Where we begin", headlineLead: "Your next big moment deserves", headlineAccent: "practice.",
    supportingText: "Prepare for the pitch, meeting or speech you need to get right.", cta: "Book a free demo class",
    items: [
      { number: "01", title: "The leadership room", copy: "Explain decisions clearly, handle questions and lead meetings with confidence." },
      { number: "02", title: "The founder story", copy: "Explain your idea, build a focused pitch and rehearse your delivery." },
      { number: "03", title: "The human moment", copy: "Prepare a speech that sounds natural and connects with your audience." },
    ],
  },
  manifesto: {
    eyebrow: "A different kind of rehearsal", headlineLead: "More than", headlineAccent: "words.", headlineEnd: "Practice. Feedback. Progress.",
    copy: "We offer speaking courses, individual coaching and team workshops. Bring a real communication challenge; work on your message, rehearse it and get feedback you can apply.",
    approachCta: "Our approach", imageLabel: "01 / LISTEN FIRST",
  },
  method: {
    eyebrow: "The practice loop", headlineLead: "A method that leaves room for", headlineAccent: "your voice.",
    supportingText: "Clear thinking gets more useful when it has a repeatable way to become clear language.",
    steps: [
      { number: "01", title: "Find the signal", copy: "We reduce the noise and name the one thing your audience should remember.", details: "We dissect your raw material—notes, ramblings, previous decks—and distill it into a singular, undeniable thesis. No jargon. No fluff. Just the core truth of what you need to say." },
      { number: "02", title: "Build the shape", copy: "We structure language, rhythm, and visuals around the way people actually listen.", details: "Great ideas die in dense paragraphs. We pace your delivery, map out the emotional arcs, and build visual anchors so your audience stays with you from the first breath to the final pause." },
      { number: "03", title: "Make it yours", copy: "We rehearse until the message feels less performed and more like you on your best day.", details: "This isn't about memorizing a script. We pressure-test your delivery in a studio setting, stripping away the speaker voice and adjusting the rhythm until the words feel completely natural." },
    ],
  },
  courses: {
    eyebrow: "Courses offered",
    headlineLead: "Practice for the",
    headlineAccent: "moments that matter.",
    copy: "Choose a course for your goal: leadership communication, pitching, clear speaking, meetings or storytelling. Ask us about the right format for you.",
    cta: "Ask about a course",
    pace: {
      title: "Pick your pace",
      copy: "Every track: flexible calendar, live feedback, Q&A sparring and weekly scorecards.",
      options: [
        { name: "Free demo class", length: "1 day" },
        { name: "The core rewire", length: "1–2 months" },
        { name: "Mastery", length: "3 months" },
        { name: "Inner circle", length: "4 months" },
      ],
    },
    items: [
      { code: "01", title: "Executive presence", audience: "Senior leaders", description: "A sharper way to hold attention when the room is looking to you.", format: "Leadership communication", accent: "signal" },
      { code: "02", title: "The founder pitch", audience: "Aspiring and funded founders", description: "Build the narrative, structure and delivery behind a credible yes.", format: "Pitch preparation", accent: "violet" },
      { code: "03", title: "Speak with clarity", audience: "Domain specialists", description: "Turn complex thinking into language people can follow and repeat.", format: "Clear speaking", accent: "ink" },
      { code: "04", title: "Leading the room", audience: "Managers and team leads", description: "Facilitate decisions, difficult conversations and high-stakes meetings with more intent.", format: "Team communication", accent: "tint" },
      { code: "05", title: "Art of Storytelling", audience: "Students and career transitions", description: "Give the experience behind your work a shape people remember.", format: "Story development", accent: "line" },
    ],
  },
  testimonials: {
    eyebrow: "What you practise",
    headlineLead: "Build skills for",
    headlineAccent: "real conversations.",
    items: [
      { quote: "Build a pitch that explains the problem, your solution and what you want your audience to do next.", name: "Founder", context: "Pitch structure and delivery" },
      { quote: "Practise explaining decisions, leading discussions and responding to questions in meetings.", name: "Team leader", context: "Meetings and questions" },
      { quote: "Explain complex work in plain language and rehearse presentations with a clear opening and close.", name: "Professional", context: "Presentations and clear explanations" },
    ],
  },
  programs: {
    eyebrow: "The studio", headlineLead: "Coaching for your", headlineAccent: "voice, story and audience.", cta: "Book a free demo class", detailCta: "Start with this program",
    items: [
      { number: "01", title: "The Voice", description: "Develop your pace, emphasis and vocal presence.", story: "For speakers who have something important to say but want more ease, range, and presence when they say it. We work on breath, pace, emphasis, and the small choices that make a voice feel alive." },
      { number: "02", title: "The Story", description: "Turn lived experience into a story people remember.", story: "For founders and leaders shaping a point of view. We find the thread in your experience, give it a clear shape, and build a story that earns attention without sounding rehearsed." },
      { number: "03", title: "The Room", description: "Make every audience feel seen and ready to listen.", story: "For the moments where the room matters as much as the words. We prepare your message, read the energy in the audience, and help you lead with clarity when the stakes are high." },
    ],
  },
  quote: { lead: "The goal isn't to sound", accent: "like everyone else.", attribution: "— It's to be unmistakably you.", cta: "Hear the difference" },
  conversationCta: { eyebrow: "A good place to start", headlineLead: "Book a free one-day demo", headlineAccent: "class.", cta: "Start" },
  footer: {
    description: "Ideas deserve a voice with gravitational pull.", conversationCta: "Book a free demo class",
    instagramUrl: "https://www.instagram.com/articulate.x/", linkedinUrl: "https://www.linkedin.com/company/articulatex",
  },
  contact: { location: "Mumbai · Worldwide" },
} as const;

export type PaletteTokens = {
  "--bg": string;
  "--surface": string;
  "--ink": string;
  "--muted": string;
  "--line": string;
  "--primary": string;
  "--violet": string;
  "--tint": string;
  "--deep-bg": string;
  "--deep-ink": string;
  "--deep-dot": string;
};

export type Palette = { id: string; name: string; light: PaletteTokens; dark: PaletteTokens };

export const PALETTES: Palette[] = [
  { id: "midnight", name: "Midnight blue", light: { "--bg": "#f7f8fc", "--surface": "#ffffff", "--ink": "#111525", "--muted": "#697084", "--line": "#e4e7ef", "--primary": "#2955d9", "--violet": "#7253e7", "--tint": "#f0f3ff", "--deep-bg": "#111525", "--deep-ink": "#f7f8fc", "--deep-dot": "#7b8bb2" }, dark: { "--bg": "#0b0f1b", "--surface": "#121828", "--ink": "#f4f6ff", "--muted": "#aab3c7", "--line": "#273044", "--primary": "#7ca0ff", "--violet": "#aa8cff", "--tint": "#181f36", "--deep-bg": "#111525", "--deep-ink": "#f7f8fc", "--deep-dot": "#7b8bb2" } },
  { id: "forest", name: "Verdant", light: { "--bg": "#f5f8f3", "--surface": "#ffffff", "--ink": "#14221c", "--muted": "#65756a", "--line": "#dde7df", "--primary": "#167b55", "--violet": "#779348", "--tint": "#eaf3eb", "--deep-bg": "#14221c", "--deep-ink": "#f5f8f3", "--deep-dot": "#819c8b" }, dark: { "--bg": "#0d1812", "--surface": "#15241b", "--ink": "#edf7ee", "--muted": "#a9bbae", "--line": "#2c4033", "--primary": "#6fc99d", "--violet": "#b0c675", "--tint": "#1d3023", "--deep-bg": "#14221c", "--deep-ink": "#f5f8f3", "--deep-dot": "#819c8b" } },
  { id: "ember", name: "Ember", light: { "--bg": "#fff8f3", "--surface": "#ffffff", "--ink": "#291711", "--muted": "#80665a", "--line": "#f0ded3", "--primary": "#c74b2e", "--violet": "#b97247", "--tint": "#fff0e8", "--deep-bg": "#291711", "--deep-ink": "#fff8f3", "--deep-dot": "#b28775" }, dark: { "--bg": "#1d110d", "--surface": "#2b1812", "--ink": "#fff3ec", "--muted": "#d4b7aa", "--line": "#4b2d24", "--primary": "#ff8a68", "--violet": "#e4ad7d", "--tint": "#3a2118", "--deep-bg": "#291711", "--deep-ink": "#fff8f3", "--deep-dot": "#b28775" } },
  { id: "plum", name: "Orchid", light: { "--bg": "#faf7fc", "--surface": "#ffffff", "--ink": "#211527", "--muted": "#75677c", "--line": "#e9deed", "--primary": "#804ab8", "--violet": "#bd65a5", "--tint": "#f5ebf8", "--deep-bg": "#211527", "--deep-ink": "#faf7fc", "--deep-dot": "#a48aae" }, dark: { "--bg": "#160f1b", "--surface": "#21152a", "--ink": "#faf0ff", "--muted": "#c4b3cb", "--line": "#3d2b47", "--primary": "#c18cff", "--violet": "#f191d1", "--tint": "#2b1c34", "--deep-bg": "#211527", "--deep-ink": "#faf7fc", "--deep-dot": "#a48aae" } },
];

function hslToHex(hue: number, saturation: number, lightness: number) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const second = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const match = lightness - chroma / 2;
  const [red, green, blue] = hue < 60 ? [chroma, second, 0] : hue < 120 ? [second, chroma, 0] : hue < 180 ? [0, chroma, second] : hue < 240 ? [0, second, chroma] : hue < 300 ? [second, 0, chroma] : [chroma, 0, second];
  return `#${[red, green, blue].map((value) => Math.round((value + match) * 255).toString(16).padStart(2, "0")).join("")}`;
}

export function createRandomPalette(): Palette {
  const hue = Math.floor(Math.random() * 360);
  const accentHue = (hue + 32) % 360;
  const color = (offset: number, saturation: number, lightness: number) => hslToHex((hue + offset) % 360, saturation, lightness);
  const accent = (offset: number, saturation: number, lightness: number) => hslToHex((accentHue + offset) % 360, saturation, lightness);

  return {
    id: `random-${Date.now()}`,
    name: "Random",
    light: { "--bg": color(0, .32, .975), "--surface": "#ffffff", "--ink": color(8, .38, .115), "--muted": color(8, .17, .42), "--line": color(0, .22, .89), "--primary": color(0, .68, .44), "--violet": accent(0, .62, .5), "--tint": color(0, .36, .94), "--deep-bg": color(8, .38, .115), "--deep-ink": color(0, .32, .975), "--deep-dot": color(0, .24, .58) },
    dark: { "--bg": color(8, .28, .1), "--surface": color(8, .27, .15), "--ink": color(0, .28, .96), "--muted": color(0, .16, .69), "--line": color(0, .22, .25), "--primary": color(0, .72, .68), "--violet": accent(0, .68, .73), "--tint": color(0, .25, .2), "--deep-bg": color(8, .38, .115), "--deep-ink": color(0, .32, .975), "--deep-dot": color(0, .24, .58) },
  };
}


export const CTA_EYEBROW = "A good place to start";
