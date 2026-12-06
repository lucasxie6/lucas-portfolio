// What each project page (/work/[slug]) shows. Text in [brackets] is a placeholder waiting for real copy.
export interface CaseStudy {
  slug: string;
  name: string;
  kind: string;
  year: string;
  line: string;
  /** The big line under the product shot; defaults to `line`. **Double asterisks** fade words out. */
  headline?: string;
  /** One plain-language line under the headline. */
  subline?: string;
  /** useno only: the 4-step "How it works" story (what, signals, GTM, results) after the hero. */
  engineStory?: boolean;
  /** The live product, linked under the headline. */
  liveUrl?: string;
  /** The project's colour, used for its big name. */
  accent: string;
  /** Colour for the small section labels; defaults to the accent. */
  tint?: string;
  /** The neutral behind the product shot and screen rows; defaults to a cool grey. */
  panel?: string;
  /** The soft gradient behind phone screens in rows and sequences; defaults to sponty's pastel. */
  wash?: string;
  /** Rename sections for this project, e.g. outcome → "Final concept" when nothing was measured. */
  labels?: Partial<Record<string, string>>;
  /** Headlines above the solution and key-decision lists. **Double asterisks** tint words. */
  solutionLead?: string;
  /** Draw the solution as illustrated cards made for this study. */
  solutionArt?: "alvarez" | "spark";
  /** Show the role as one large sentence. */
  roleStatement?: boolean;
  /** Draw the outcome as a panel made for this study. */
  outcomeArt?: "alvarez";
  decisionsLead?: string;
  meta: { role: string; timeline: string; platform: string };
  /** Phone screens shown side by side in the hero panel; leave out for a placeholder. */
  heroScreens?: { src: string; alt: string }[];
  /** A single wide image for the hero panel. */
  heroImage?: { src: string; alt: string };
  /** A drawn hero built in code, shown in the hero panel at 16:9. */
  heroArt?: "sponty-map" | "grove-dots" | "alvarez-hoodie" | "spark-phone";
  /** A self-contained animated page (in /public) shown in the hero panel, framed at 16:9. */
  heroEmbed?: { src: string; title: string };
  /** Hide the row of GTM motion pills under the hero stats. */
  hideMotions?: boolean;
  /** A big clickable screen-by-screen tour, shown right under the hero. */
  walkthrough?: { lead?: string; note?: string; locked?: boolean; slides: { src: string; title: string; caption: string; where: string; tab?: string }[] };
  /** An optional headline shown above the overview paragraph; **double asterisks** pick words out in the tint. */
  overviewLead?: string;
  /** Optional "GTM motion" section shown first: each channel, what I did, and what it produced (real numbers only). */
  gtm?: { lead: string; plays: { phase?: string; channel: string; did: string; result: string; unit: string; href?: string; output?: string[] }[] };
  /** Optional "The system" section: the engine behind the GTM, as a few numbered steps and the tools used. */
  system?: { lead: string; steps: { n: string; label: string; layer?: string; tools?: string[]; points?: [string, string][] }[]; tools: string[] };
  /** Optional big numbers under the hero headline. */
  heroStats?: { value: string; label: string }[];
  /** Skip the Outcome section (when the hero numbers and GTM section already carry the results). */
  hideOutcome?: boolean;
  /** One paragraph, or a pair of short labelled cards (the problem, then what was built). */
  overview: string | string[] | { label: string; text: string }[];
  /** Show a drawn before/after in place of the overview text (the text stays as its description for screen readers). */
  overviewVisual?: "before-after" | "chat" | "receipt" | "brief" | "spark-compare";
  /** For the "chat" context: a short line under the headline, and the group chat shown beside it. */
  overviewSub?: string;
  chat?: { from?: string; text: string; mine?: boolean; faded?: boolean }[];
  /** For the "receipt" context: a receipt's items with their footprint, the heaviest flagged, and one swap. */
  receipt?: { label: string; items: { name: string; value: number; heavy?: boolean }[]; swap: string; action: string };
  /** The question the project answers, shown in a callout at the end of the context. Wrap words in **double
   *  asterisks** to pick them out; the overview paragraph supports the same. */
  problem: string;
  /** Optional research section between the problem and the solution. */
  research?: {
    lead: string;
    paragraphs: string[];
    /** The annotated comparison of real searches; leave `src` out until there's a real screenshot. */
    evidence?: { src?: string; alt: string; caption: string };
    /** A count of how many first-page listings on each board say who can apply; shown instead of `evidence`. */
    chart?: {
      title: string;
      note: string;
      rows: { name: string; logo: "linkedin" | "simplify"; hits: number; total: number }[];
    };
    insight: string;
  };
  /** Optional design-exploration section between the research and the solution. */
  exploration?: { lead: string; paragraphs: string[]; closing: string };
  /** `src` puts a phone screen above the point. */
  /** `icon` draws a small illustration above the point; the points then show as a row of cards. */
  solution: {
    title: string;
    line: string;
    short?: string;
    src?: string;
    alt?: string;
    icon?: "receipt" | "number" | "sprout" | "dots";
  }[];
  /** The interface choices that were made and why; shown as "Key Design Decisions" in place of `solution`. */
  /** `embed` is a self-contained animation in /public, played in the card's 4:3 frame; `src` a still image. */
  /** `phone` marks `src` as a phone screen: the decisions then show as alternating rows, like sponty's solution. */
  decisions?: { title: string; line: string; visual?: string; src?: string; embed?: string; phone?: boolean }[];
  /** A drawn moodboard above text-only decisions, which then show as a swipeable row. */
  decisionsArt?: "sponty-mood";
  role: string | string[];
  /** A fuller role section: each hat worn with what it covered, then one closing line. Shown instead of `role`. */
  roleDetail?: { parts: { title: string; line: string }[]; closing?: string };
  /** A role told as one line and the steps owned, drawn as a row of shapes. Shown instead of `role`. */
  roleProcess?: { statement: string; steps: string[] };
  outcome: string;
  /** A fuller outcome section: a headline, big numbers, then paragraphs and what's next. Shown instead of `outcome`. */
  outcomeDetail?: {
    lead: string;
    stats?: { value: string; label: string }[];
    paragraphs: string[];
    /** A before/after: the chat that stalls, and the plan that happens instead. */
    compare?: { before: string[]; after: { title: string; sub: string; cta: string } };
    /** A quiet last line. */
    closing?: string;
    /** With stats and highlights: the words leading into the first number, shown on a bento of cards instead of the headline. */
    intro?: string;
    /** A sequence of phone screens, side by side, each with a short caption. */
    screens?: { src: string; alt: string; caption: string }[];
    /** Three phones on one panel: left, a larger raised centre, right. */
    trio?: { src: string; alt: string }[];
    /** Short wins shown under "Beyond the numbers". */
    highlights?: { title: string; line: string }[];
    next?: string;
  };
  /** `phone` shows the image as a phone screen instead of cropping it to 4:3. */
  gallery: { src: string; alt: string; phone?: boolean }[];
  /** A drawn bento of screens and cards, shown instead of the plain gallery. */
  galleryArt?: "sponty-bento" | "alvarez-reel" | "spark-screens";
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "useno",
    name: "useno",
    accent: "#1B2D58",
    tint: "#5A6E9F",
    kind: "startup",
    year: "2026",
    line: "A student internship product and the go-to-market behind it: Reddit, a public GitHub list, daily alerts and B2B outbound.",
    headline: "useno turns ~300,000 open roles **into buying signals.**",
    subline: "Every day it reads company job boards. When a company suddenly starts hiring, recruiting agencies get it on a ranked list with a ready-to-send message.",
    engineStory: true,
    liveUrl: "https://useno.app",
    meta: { role: "Founder: go-to-market, growth and product", timeline: "June 2026 – present", platform: "Reddit, GitHub list, email alerts, Clay, Apollo, Instantly, HeyReach" },
    heroEmbed: { src: "/useno-spotlight/index.html", title: "Animated walkthrough of the useno.app homepage" },
    heroStats: [
      { value: "~300,000", label: "open roles read every run" },
      { value: "~300", label: "agencies reached out to" },
      { value: "75+", label: "agencies reached on LinkedIn" },
    ],
    labels: { overview: "The bet", decisions: "The product", role: "Role and what's next" },
    hideOutcome: true,
    system: {
      lead: "Clean data, then research, **then action.**",
      steps: [
        { layer: "Clean data", n: "~300,000", label: "open roles pulled from nearly 20,000 company career pages across 6 job systems", tools: ["Greenhouse", "Lever", "Ashby", "SmartRecruiters", "Supabase"] },
        { layer: "Research and enrichment", n: "3", label: "buying signals per company (hiring velocity, new teams, roles open 30–90 days), scored into ranked accounts", tools: ["Clay", "Apollo", "Grok"] },
        { layer: "Action", n: "330+", label: "outbound targets: ~300 recruiting agencies and 30+ Canadian universities, plus daily alerts to 750+ students", tools: ["Instantly", "HeyReach", "email alerts"] },
      ],
      tools: [],
    },
    gtm: {
      lead: "The go-to-market, **in the order it happened.**",
      plays: [
        { phase: "Launch", channel: "Reddit + a public GitHub list", did: "Posted in student communities and launched a free public internship list on GitHub. No ad spend.", result: "500–600", unit: "sign-ups in 2–4 weeks" },
        { phase: "Retention", channel: "Daily job alerts", did: "Opt-in emails with new roles the day they open, from the job pipeline: 3,000+ alert emails to about 300 students in 30 days.", result: "750+", unit: "students opted in" },
        { phase: "Distribution", channel: "Student growth program", did: "A growth intern posting useno roles on LinkedIn, tracked by cost per post, per 1,000 views and per activation.", result: "", unit: "" },
        { phase: "Partnerships", channel: "Canadian universities", did: "Reached out to 30+ universities across Canada, with mass outreach run through Apollo and Instantly.", result: "30+", unit: "universities reached" },
        { phase: "Monetisation", channel: "B2B hiring-signal engine", did: "Built a hiring-signal engine that pulls ~300,000 open roles from nearly 20,000 company career pages across 6 job systems, detects buying signals (hiring velocity, new teams, roles open 30–90 days), scores accounts and feeds personalized lists into Clay and HeyReach outbound, so recruiting agencies reach companies the week they start hiring. $200 in first revenue.", result: "75+", unit: "agencies reached" },
      ],
    },
    overviewLead: "Students miss internships because **the right ones are buried.**",
    overviewVisual: "before-after",
    overview: "Job boards show hundreds of listings, but finding the ones you qualify for, before they close, is the hard part. The bet: pull roles straight from company career pages, tell students the day they open, and grow through communities instead of ads.",
    problem: "How might students find internships they **qualify for**, before they **close**?",
    solution: [],
    decisions: [
      { title: "Search in plain words", line: "Type what you want the way you'd say it.", visual: "The useno search", src: "/useno-product/search.jpg" },
      { title: "Listings straight from career pages", line: "Grouped by company, dated, one click to apply.", visual: "Internships grouped by company", src: "/useno-product/listings.jpg" },
      { title: "Eligibility before everything", line: "Filter by student fit, start term and deadline.", visual: "The useno filters", src: "/useno-product/filters.jpg" },
      { title: "Follow the companies you want", line: "Pick employers and see how many roles each has open.", visual: "Pick companies to follow", src: "/useno-product/employers.jpg" },
    ],
    role: "Founder: go-to-market, product and engineering.",
    roleDetail: {
      parts: [
        { title: "Go-to-market", line: "Reddit, alerts and B2B outbound" },
        { title: "Founder", line: "Idea to 1,100+ users" },
        { title: "Builder", line: "Pipeline, product and UI" },
      ],
      closing: "Next: turning the agency hiring-signal lists into a paid product, and growing alerts past 750 students.",
    },
    outcome: "From an idea to 1,100+ users.",
    outcomeDetail: {
      lead: "From an idea to **1,100+ users.**",
      intro: "From an idea to",
      stats: [
        { value: "1,100+", label: "Users" },
        { value: "~100", label: "Weekly active users" },
        { value: "2,000", label: "Job applications" },
      ],
      paragraphs: [],
      highlights: [
        { title: "Community-led launch", line: "About 500–600 sign-ups in two to four weeks from Reddit outreach and a free public GitHub internship list, with no ad spend." },
        { title: "Lifecycle alerts", line: "750+ students opted in to daily job alerts; 3,000+ alert emails to about 300 students in 30 days." },
        { title: "B2B outbound", line: "A hiring-signal engine scores companies on hiring velocity, new teams and roles open 30–90 days, and feeds personalized lists into Clay and HeyReach outbound to ~300 recruiting agencies. $200 in first revenue." },
        { title: "Growth program", line: "A student growth intern posting useno roles on LinkedIn, tracked by cost per post, per 1,000 views and per activation." },
        { title: "Automated sourcing", line: "~300,000 open roles pulled from nearly 20,000 company career pages across 6 job systems." },
      ],
      next: "Improving relevance, refining the search experience, and learning which opportunities students actually find valuable.",
    },
    gallery: [],
  },
  {
    slug: "yoke",
    name: "yoke",
    accent: "#121815",
    // A deep olive, the readable cousin of the cover's lime node.
    tint: "#5C7A2A",
    panel: "#F1F3EF",
    kind: "gtm engineering",
    year: "2026",
    line: "The content and data systems behind a startup's pipeline.",
    headline: "SEO and GEO: getting Yoke **found in Google and cited by ChatGPT.**",
    meta: { role: "GTM engineering intern", timeline: "October 2026 – present", platform: "SEO and GEO pipeline, AI search, HubSpot, LinkedIn" },
    heroStats: [
      { value: "~$100", label: "per lead on the best days, from ~$150" },
      { value: "84", label: "pages drafted" },
      { value: "10", label: "buyer questions tracked in AI search" },
    ],
    labels: { overview: "The bet", role: "Role and what's next" },
    hideOutcome: true,
    gtm: {
      lead: "The go-to-market, **in the order it happened.**",
      plays: [
        { phase: "Measure", channel: "Paid vs non-paid demand", did: "Split Meta Ads, HubSpot and GA4 data into paid and non-paid leads, so the team counts real new demand.", result: "13%", unit: "non-paid at baseline" },
        { phase: "Content", channel: "SEO and GEO page pipeline", did: "Competitor research, sourced claims, drafting and review in one flow, turning out comparison and alternatives pages.", result: "84", unit: "pages drafted" },
        { phase: "Trust", channel: "Fact-checking agent", did: "Researches each competitor into a sourced fact ledger and checks every claim on a page before it goes live.", result: "", unit: "" },
        { phase: "AI search", channel: "ChatGPT and Perplexity tracking", did: "A baseline of buyer questions, re-run to see how often Yoke gets named in AI answers.", result: "10", unit: "buyer questions tracked" },
        { phase: "New channels", channel: "Founder LinkedIn and affiliates", did: "Founder-led LinkedIn posts and an affiliate program, tracked end to end with UTMs.", result: "", unit: "" },
      ],
    },
    system: {
      lead: "Clean data, then sourced research, **then pages at scale.**",
      steps: [
        { layer: "Clean data", n: "13%", label: "of leads were non-paid. I split Meta Ads, HubSpot and GA4 into paid and non-paid, so organic growth shows up as its own number.", tools: ["Meta Ads", "HubSpot", "GA4"], points: [["35%", "non-paid target, up from 13%"], ["100%", "of LinkedIn, affiliate and Reddit links carry UTMs"], ["1", "shared rule for what counts as a non-paid MQL"]] },
        { layer: "Sourced research", n: "36", label: "competitor records. Every claim is stored with its source link, the exact quote and the date, so pages are built from facts, not opinions.", tools: ["Claude", "ChatGPT", "Perplexity"], points: [["31", "battlecards built from those records"], ["56", "stale facts caught by the Fact Gate agent before review"], ["10", "buyer questions re-run in ChatGPT and Perplexity to see if Yoke gets named"]] },
        { layer: "Pages at scale", n: "84", label: "pages generated in Blog Creator, the internal tool I built: one template plus the competitor records, so one fact fix updates every page.", tools: ["SEO pages", "UTMs"], points: [["55", "alternatives pages"], ["23", "X vs Yoke pages and the hub"], ["5", "launch pages built into the new site"], ["1", "blog article"]] },
      ],
      tools: [],
    },
    heroEmbed: { src: "/yoke-pipeline/index.html", title: "Animated diagram of the content pipeline built at Yoke" },
    overviewLead: "Leads were costing **about $150 each.**",
    overview: "Yoke, an AI LinkedIn outreach platform, got 87% of its leads from paid ads, at about $150 each. The GTM bet: build an organic SEO and GEO pipeline instead. Research each competitor, have an agent check every claim, ship comparison and alternatives pages that rank in Google and get named in ChatGPT and Perplexity answers, then count those leads as non-paid in HubSpot and GA4.",
    problem: "How might a small team **halve its cost per lead** without spending more on ads?",
    solution: [],
    role: "GTM engineering intern.",
    roleDetail: {
      parts: [
        { title: "Builder", line: "Pipelines, agents and pages" },
        { title: "Analyst", line: "Lead data across HubSpot, GA4 and Meta" },
        { title: "Marketer", line: "Founder LinkedIn and affiliates" },
      ],
      closing: "Next: pushing cost per lead to the $75 target, and non-paid leads to 35% of pipeline.",
    },
    outcome: "Cost per lead heading toward $75.",
    outcomeDetail: {
      lead: "Cost per lead **heading toward $75.**",
      intro: "Blended cost per lead is still around $150, dipping as low as",
      stats: [
        { value: "~$100", label: "Per lead, best days" },
        { value: "84", label: "Pages drafted" },
        { value: "$75", label: "Target per lead" },
      ],
      paragraphs: [],
      highlights: [
        { title: "Built to scale", line: "One pipeline turns competitor research into publish-ready pages, with every claim sourced." },
        { title: "New channels", line: "Founder-led LinkedIn posts and an affiliate program, tracked end to end with UTMs." },
        { title: "Fact-checked at the source", line: "Every comparison claim links back to a dated source before a page ships." },
      ],
      next: "Pushing cost per lead to the $75 target, and non-paid leads to 35% of pipeline.",
    },
    gallery: [],
  },
  {
    slug: "lucas-os",
    name: "lucas os",
    accent: "#111827",
    tint: "#4A5D9E",
    panel: "#F1F3F8",
    kind: "ai agents",
    year: "2026",
    line: "The AI agents that run my week.",
    headline: "Running my own week **like a GTM pipeline.**",
    meta: { role: "Builder and only user", timeline: "October 2026 – present", platform: "Claude Code, Gmail, Slack, Granola, Notion, HeyReach" },
    heroStats: [
      { value: "15+", label: "agents running" },
      { value: "210", label: "SF roles scored" },
      { value: "54", label: "people mapped" },
    ],
    labels: { overview: "The bet", gtm: "The plays", role: "Role and what's next" },
    hideOutcome: true,
    overviewLead: "Five inboxes, **one of me.**",
    overview: "Between Yoke, useno, school and an SF job search, my work came in through email, Slack, meeting notes, Notion and Confluence. The bet: run my own week like a GTM pipeline. Pull the data in, score what matters, and let agents do the first draft of every action, all reading from one shared notes folder so they work from the same context.",
    gtm: {
      lead: "The plays, **each one a GTM motion.**",
      plays: [
        { phase: "Outbound", channel: "My SF job search", did: "210 roles at 111 companies, scored A, B or C on fit and level, plus 54 people grouped by warm connection, each with a drafted opener.", result: "210", unit: "roles scored, 30 rated A" },
        { phase: "Signals", channel: "Hiring signal scanner", did: "An open-source version of the scoring behind useno's hiring-signal engine: reads Greenhouse, Lever and Ashby job boards and ranks companies by new roles, open GTM roles and the tools named in their job posts. Python standard library only.", result: "405", unit: "GTM roles found at 110 companies", href: "https://github.com/lucasxie6/hiring-signal-scanner", output: ["257  OpenAI     189 new  21 matching", "209  Samsara    110 new  28 matching", "176  Anthropic   91 new  25 matching", "165  Zscaler     47 new  36 matching", "147  Clera       88 new  13 matching"] },
        { phase: "Triage", channel: "Scout, the inbox sweep", did: "Reads Yoke email, Slack and Confluence five times every weekday, puts meetings on my calendar and files urgent asks as tasks.", result: "5×", unit: "sweeps every weekday" },
        { phase: "Drafts", channel: "Lindy and Xavi", did: "Draft LinkedIn and X posts every day and save them for me to edit. They never post on their own.", result: "", unit: "" },
        { phase: "Follow-ups", channel: "Hector", did: "Adds new HeyReach follow-up leads to my list, so replies get answered.", result: "", unit: "" },
        { phase: "Data checks", channel: "Beacon, Sage, Atlas and Drip", did: "Check useno's job data: company career pages against job boards, the curated seed list, dated guides and the hourly drain.", result: "4", unit: "checks on useno's data" },
      ],
    },
    system: {
      lead: "Clean data, then research, **then action.**",
      steps: [
        { layer: "Clean data", n: "5", label: "sources read: email, Slack, meeting notes, Notion and Confluence, plus one shared notes folder every agent reads first", tools: ["Gmail", "Slack", "Granola", "Notion", "Confluence"] },
        { layer: "Research and scoring", n: "264", label: "roles and people scored and grouped for my SF search, plus a daily task proposal from Mason", tools: ["Claude", "Notion"] },
        { layer: "Action", n: "15+", label: "agents drafting posts, filing tasks, adding follow-ups and checking data, each logging one line to a shared agent log", tools: ["LinkedIn", "HeyReach", "tasks"] },
      ],
      tools: [],
    },
    problem: "How might one person run the operations **of a small team?**",
    solution: [],
    role: "Builder and only user.",
    roleDetail: {
      parts: [
        { title: "Builder", line: "Agents, schedules and shared context" },
        { title: "Operator", line: "Yoke, useno and my job search run through it" },
        { title: "Designer", line: "Lucas's Life, the app it all lands in" },
      ],
      closing: "Next: turning the job search into a daily loop, with new SF roles pulled in, scored and given a drafted opener every morning.",
    },
    outcome: "15+ agents running.",
    gallery: [],
  },
  {
    slug: "sponty",
    name: "sponty",
    accent: "#4A3F6B",
    // Sponty's counterpart to useno's dusty blue: a dusty pink for labels and highlighted words.
    tint: "#B4608E",
    // A pale lavender-grey: still neutral, but in the same family as the map's lilac.
    panel: "#F3F1F7",
    kind: "case study",
    year: "2026",
    line: "Spontaneous hangouts in three taps.",
    headline: "Spontaneous hangouts **in three taps.**",
    meta: { role: "Product designer", timeline: "2026", platform: "Mobile app" },
    heroArt: "sponty-map",
    overviewLead: "When did hanging out become so **complicated?**",
    overviewVisual: "chat",
    overviewSub: "Sponty makes hanging out spontaneous again.",
    chat: [
      { from: "Maya", text: "we should hang soon!!" },
      { from: "Jordan", text: "yesss when r u free" },
      { from: "Maya", text: "maybe next week? \ud83d\ude05", faded: true },
      { text: "or\u2026 right now?", mine: true },
    ],
    overview: [
      "Somewhere between endless group chats, conflicting schedules and \"we should hang soon,\" making plans became more work than actually seeing your friends.",
      "Sponty is a mobile app designed to bring back spontaneous hangouts. Share what you're doing, see who's nearby, and turn an ordinary afternoon into something worth remembering.",
    ],
    problem: "Making plans takes so much back-and-forth that most people just stay home.",
    solution: [
      {
        title: "Spontaneity over scheduling",
        short: "Post what you\u2019re up to. Friends nearby join.",
        line: "Forget planning days ahead. Post what you're doing right now and let friends join.",
        src: "/sponty/welcome.jpg",
        alt: "A friend's invite on the map: Coffee and stroll at 2pm, three people going, with a Let's go button",
      },
      {
        title: "Three taps, zero friction",
        short: "Pick it, share it, go.",
        line: "Choose an activity, share your location, and you're live. No group chats or lengthy invitations.",
        src: "/sponty/create.jpg",
        alt: "The What's the vibe screen: a plan, a time limit, party size and who's invited",
      },
      {
        title: "Here now, gone later",
        short: "Plans expire on their own. No endless feed.",
        line: "Posts expire automatically. Sponty is built around what's happening now, not another endless feed.",
        src: "/sponty/memories.jpg",
        alt: "Your Memories: past hangouts collected by month",
      },
      {
        title: "Your friends, on a map",
        short: "See who\u2019s around at a glance.",
        line: "See what's happening around you at a glance. Less scrolling, more showing up.",
        src: "/sponty/map.jpg",
        alt: "The home map with friends shown as characters around you",
      },
    ],
    decisionsArt: "sponty-mood",
    decisions: [
      { title: "A 2016 kind of spontaneous", line: "Pastels, script and cartoons, when apps felt playful." },
      { title: "Characters, not profile photos", line: "Animal avatars make showing up low pressure." },
      { title: "Tap, don\u2019t type", line: "Time, party size and invites are one tap each." },
      { title: "Plans with a timer", line: "15, 30 or 45 minutes to join. It\u2019s about now." },
    ],
    role: [
      "I developed Sponty's product concept and designed the core experience, from the interaction model and user flows to the interface and visual identity.",
      "I focused on making spontaneous plans feel as effortless as the idea itself.",
    ],
    roleProcess: {
      statement: "I shaped Sponty end to end, so spontaneous plans feel as effortless as the idea.",
      steps: ["Concept", "Interaction model", "User flows", "Interface", "Visual identity"],
    },
    outcome: "Less planning. More living.",
    outcomeDetail: {
      lead: "Less planning. **More living.**",
      paragraphs: [],
      compare: {
        before: ["when r u free?", "idk maybe sat", "let me check", "\u2026"],
        after: { title: "Coffee and stroll @ 2pm", sub: "3 people going", cta: "Let\u2019s go!" },
      },
      closing: "Sometimes the best plans are the ones you never really made.",
    },
    galleryArt: "sponty-bento",
    gallery: [
      { src: "/sponty/add-friends.jpg", alt: "Add Friends: a QR code to scan, and a link to copy", phone: true },
      { src: "/sponty/character.jpg", alt: "Customize your character: pick an animal avatar and name", phone: true },
    ],
  },
  {
    slug: "spark",
    name: "spark",
    accent: "#3B2F6B",
    tint: "#4B4FA0",
    labels: { outcome: "Final concept" },
    kind: "case study",
    year: "2026",
    line: "Earn the answer. Build the thinking.",
    headline: "Earn the answer. **Build the thinking.**",
    meta: { role: "Product designer", timeline: "2026", platform: "Mobile app concept" },
    heroArt: "spark-phone",
    overviewLead: "When answers become instant, what happens to **learning?**",
    overviewVisual: "spark-compare",
    solutionArt: "spark",
    overview: [
      "AI can finish an assignment in seconds. But getting the answer isn\u2019t the same as understanding it.",
      "Spark explores a different relationship with AI: one that encourages students to think for themselves, ask better questions, and develop confidence in their own abilities.",
    ],
    problem: "When AI can answer anything instantly, students stop working things out for themselves.",
    solution: [
      { title: "Guidance over answers", line: "Instead of immediately giving students a solution, Spark encourages them to work through problems with questions and hints." },
      { title: "Help on your terms", line: "Students choose how much support they need, from a small hint to a guided outline, rather than receiving a complete answer by default." },
      { title: "Rewarding independent thinking", line: "A points system encourages students to rely less on AI, making the process of learning as rewarding as reaching an answer." },
      { title: "Making progress visible", line: "Progress through four stages, from Assisted to Thinker, gives students a tangible sense of their growing independence." },
    ],
    role: [
      "Designed Spark\u2019s core mobile experience, exploring how guided assistance, gamification, and progressive learning could encourage students to think independently.",
      "Focused on the interaction model, user flows, visual interface, and progression system.",
    ],
    outcome: "Less dependence. More confidence.",
    outcomeDetail: {
      lead: "Less dependence. **More confidence.**",
      paragraphs: [
        "Spark reimagines AI as a learning companion rather than an answer machine, using guided support and visible progress to make independent thinking the goal.",
      ],
    },
    galleryArt: "spark-screens",
    gallery: [],
  },
  {
    slug: "grove",
    name: "grove",
    accent: "#3E2419",
    tint: "#6B8A57",
    panel: "#F2F0E9",
    wash: "linear-gradient(160deg, #F6F1E7 0%, #EEF1E4 55%, #E6EEDF 100%)",
    labels: { outcome: "Final concept" },
    kind: "case study",
    year: "2026",
    line: "Turning everyday receipts into small, doable steps toward less waste.",
    headline: "Turning receipts into **small, doable steps.**",
    meta: { role: "Product designer", timeline: "2026", platform: "Mobile app" },
    heroArt: "grove-dots",
    overviewLead: "Sustainability shouldn\u2019t feel **overwhelming.**",
    overviewVisual: "receipt",
    overviewSub: "Grove turns receipts into clear impact and small challenges.",
    receipt: {
      label: "Receipt \u00b7 kg CO\u2082",
      items: [
        { name: "Ground beef", value: 3.1, heavy: true },
        { name: "Cheese", value: 1.0 },
        { name: "Oat milk", value: 0.4 },
        { name: "Lentils", value: 0.2 },
        { name: "Tortillas", value: 0.3 },
      ],
      swap: "Swap the beef, cut this by half.",
      action: "Plant it",
    },
    overview: [
      "Everyday purchases have an environmental impact, but understanding that impact, and knowing what to do about it, can feel difficult.",
      "Grove is a mobile app concept that turns shopping receipts into understandable environmental insights and small, achievable challenges.",
    ],
    problem: "People want to buy more sustainably, but nothing connects everyday spending to its footprint.",
    solutionLead: "Small actions. **Something to show for them.**",
    solution: [
      { title: "Scan", line: "Snap the receipt.", icon: "receipt" },
      { title: "Understand", line: "Impact you can picture.", icon: "number" },
      { title: "Grow", line: "Small challenges, real seeds.", icon: "sprout" },
      { title: "See it", line: "Your grove fills up.", icon: "dots" },
    ],
    decisionsLead: "Making the invisible feel **tangible.**",
    decisions: [
      {
        title: "Receipts as the entry point",
        line: "Start with something people already have. Line the receipt up, and Grove reads the rest.",
        src: "/grove/scan.png",
        visual: "Plant a receipt: a grocery receipt lined up inside the camera frame",
        phone: true,
      },
      {
        title: "Challenges over guilt",
        line: "One approachable swap, accept or not now, instead of a wall of statistics.",
        src: "/grove/see.png",
        visual: "A receipt's footprint, 5.4 kg of carbon and 20k litres of water, with one suggested swap: beef for lentils once a week",
        phone: true,
      },
      {
        title: "Seeds as progress",
        line: "Each swap becomes a seed that visibly fills up, so change has something to show for it.",
        src: "/grove/grow.png",
        visual: "Your seeds: public transit 8 of 10, lentil beans 1 of 4, thrifting done",
        phone: true,
      },
    ],
    role: "I owned Grove end to end: the product concept, UX and UI, visual design and the Figma prototype.",
    outcome: "A little less waste. A little more growth.",
    outcomeDetail: {
      lead: "A little less waste. **A little more growth.**",
      paragraphs: [],
      trio: [
        { src: "/grove/see.png", alt: "The receipt's footprint in carbon and water, with one suggested swap" },
        { src: "/grove/celebrate.png", alt: "Congratulations: a seed completed and some garbage cleared" },
        { src: "/grove/grow.png", alt: "Your seeds and how far along each one is" },
      ],
      closing: "Grove set out to make sustainability feel approachable and rewarding: one receipt, one small swap, one seed at a time.",
    },
    gallery: [],
  },
  {
    slug: "alvarez",
    name: "alvarez",
    accent: "#2A2722",
    tint: "#9A7A3A",
    kind: "brand",
    year: "2024",
    line: "Brand and storefront direction for an apparel label.",
    headline: "Giving an apparel idea **its identity.**",
    meta: { role: "Brand strategy, creative direction, ecommerce", timeline: "2024", platform: "Shopify (planned)" },
    heroArt: "alvarez-hoodie",
    overviewLead: "A clothing brand needs more than {hoodie} clothes.",
    overviewVisual: "brief",
    overview:
      "Alvarez started as an apparel concept without a defined identity. The challenge was figuring out where it belonged in a crowded fashion market, what would make it distinct, and how that identity could translate into an online store.",
    problem: "A broad apparel idea needed a clear identity, a place in the market and an online home.",
    solutionArt: "alvarez",
    roleStatement: true,
    outcomeArt: "alvarez",
    solution: [
      { title: "Finding a place in the market", line: "Studied competing apparel brands, pricing, product positioning, and the visual language shaping their identities." },
      { title: "Two directions, two personalities", line: "Explored contrasting identities: a darker, streetwear-inspired aesthetic and a cleaner, more contemporary retail direction." },
      { title: "Designing the shopping experience", line: "Planned a Shopify storefront around product discovery, clear navigation, and a cohesive brand experience." },
      { title: "Bringing the brand onto the product", line: "Developed apparel mockups to explore color, graphics, placement, and how each identity translated onto physical garments." },
    ],
    role:
      "Led brand research, creative direction, and ecommerce planning, from competitor analysis and visual exploration to product mockups and Shopify storefront structure.",
    outcome: "From an idea to two distinct brand identities.",
    outcomeDetail: {
      lead: "From an idea to **two distinct brand identities.**",
      paragraphs: [
        "Developed two visual directions, apparel concepts, and a proposed Shopify storefront structure, establishing a tangible foundation for Alvarez\u2019s next stage of development.",
      ],
    },
    galleryArt: "alvarez-reel",
    gallery: [],
  },
];

// /web links here: the same Yoke work, told SEO and GEO first instead of cost per lead (Lucas, 3 Dec).
const yoke = caseStudies.find((c) => c.slug === "yoke")!;
const play = (phase: string) => yoke.gtm!.plays.find((p) => p.phase === phase)!;
// Dec 5: rebuilt for developer-marketing applications (TraceRoot): the real pages, the pipeline's own screens and honest
// counts from Blog Creator (84 drafted, 5 built into the new site, 0 live yet), not "50+ shipped".
caseStudies.push({
  ...yoke,
  slug: "yoke-seo",
  line: "The SEO and GEO pipeline behind Yoke's comparison pages.",
  // Hero maps to the developer-marketing job: SEO and GEO first, then attribution and shipping my own product.
  headline: "SEO and GEO: getting Yoke **found in Google and cited by ChatGPT.**",
  heroStats: [
    { value: "84", label: "comparison pages drafted" },
    { value: "10", label: "buyer questions tracked in AI answers" },
    { value: "1,100+", label: "users on useno, which I built" },
  ],
  hideMotions: true,
  meta: { role: "GTM engineering intern", timeline: "October 2026 – present", platform: "SEO, GEO, PostHog, HubSpot, Meta Ads, Reddit, LinkedIn" },
  labels: { ...yoke.labels, walkthrough: "See the pages" },
  overviewLead: "87% of leads **came from paid ads.**",
  overview: "Yoke, an AI LinkedIn outreach platform, got 87% of its leads from paid ads. The bet: organic pages that rank in Google and get named in ChatGPT and Perplexity answers. I built the pipeline that researches each competitor, checks every claim against a source, drafts the page and sends it for approval, and I designed the comparison page template the pages ship in. 84 pages are drafted, and the first 5 go live with Yoke's site redesign.",
  problem: "How might a small team **get found in Google and AI answers** without spending more on ads?",
  // Dec 5: one big clickable tour instead of small decision squares, behind a password (LockedWalkthrough): the pages
  // are unreleased. Names, internal labels and unreleased pricing are also blurred in the screens themselves.
  walkthrough: {
    locked: true,
    lead: "The real pages, **scroll them yourself.**",
    note: "Locked preview: the pages go live with Yoke's site redesign. Yoke's product, its column in each table and its unreleased pricing are blurred.",
    slides: [
      { src: "/yoke-seo/site-apollo.jpg", tab: "vs Apollo", where: "yokegtm.com/compare/yoke-vs-apollo · preview", title: "Apollo vs Yoke", caption: "Answer first: the verdict, who each tool fits and a contents list sit above the fold. Then one honest table, Apollo's real prices with sources, and when to choose Apollo instead." },
      { src: "/yoke-seo/site-clay.jpg", tab: "vs Clay", where: "yokegtm.com/compare/yoke-vs-clay · preview", title: "Clay vs Yoke", caption: "Same template, its own matchup: Clay's credit math and a sourced cost breakdown ($204 a month before extra credits), with 6 sources checked." },
      { src: "/yoke-seo/site-heyreach.jpg", tab: "vs HeyReach", where: "yokegtm.com/compare/yoke-vs-heyreach · preview", title: "HeyReach vs Yoke", caption: "HeyReach is about many sender accounts and one inbox, so that's what this page answers." },
      { src: "/yoke-seo/site-expandi.jpg", tab: "vs Expandi", where: "yokegtm.com/compare/yoke-vs-expandi · preview", title: "Expandi vs Yoke", caption: "Expandi is about running many LinkedIn campaigns in one place, so that's what this page answers." },
      { src: "/yoke-seo/creator-pages.jpg", tab: "Blog Creator", where: "Blog Creator · internal tool I built", title: "The pipeline: every page", caption: "Blog Creator, the internal tool behind the pages: 84 drafted pages grouped by family (55 alternatives pages, 23 X vs Yoke pages), each with a Fact Gate status and an approval step." },
      { src: "/yoke-seo/creator-factgate.jpg", tab: "Fact Gate", where: "Blog Creator · Fact Gate agent", title: "The pipeline: Fact Gate", caption: "An agent re-checks every competitor fact at the competitor's own page and proposes fixes with the quote and the date: 56 so far. Nothing reaches review on a stale claim." },
    ],
  },
  decisions: undefined,
  decisionsLead: undefined,
  gallery: [],
  gtm: {
    lead: "The SEO and GEO work, **step by step.**",
    plays: [
      { phase: "Content", channel: "SEO and GEO page pipeline", did: "Research, sourced claims, drafting and review in one internal tool, Blog Creator, turning 36 competitor records into pages.", result: "84", unit: "pages drafted" },
      { phase: "Design", channel: "Comparison page template", did: "Designed the vs and alternatives pages in Yoke's new site: answer first, one sourced table, an honest when-to-choose-them.", result: "5", unit: "launch pages built" },
      { phase: "Trust", channel: "Fact Gate agent", did: "Re-checks every competitor fact at the source before a page reaches review, and proposes the fix with the quote and date.", result: "56", unit: "fact fixes proposed" },
      play("AI search"),
      { phase: "Measure", channel: "Attribution: Meta Ads, HubSpot, GA4", did: "Split paid from non-paid leads, defined how the team counts non-paid MQLs, and put UTMs on every LinkedIn, affiliate and Reddit link.", result: "13%", unit: "non-paid at baseline, target 35%" },
      { phase: "New channels", channel: "Founder LinkedIn, affiliates and Reddit", did: "Founder-led LinkedIn posts, an affiliate program and Reddit, each tracked end to end.", result: "", unit: "" },
      { phase: "Sales", channel: "Discovery calls", did: "Ran discovery calls with Yoke sign-ups to hear what they need before they buy, and fed it back into the pages.", result: "", unit: "" },
      { phase: "Builder", channel: "useno, built end to end", did: "Designed and coded useno myself (Supabase, Vercel, an AI search on Claude and OpenAI), with PostHog tracking which Reddit posts drove sign-ups.", result: "1,100+", unit: "users" },
    ],
  },
  system: {
    lead: "Clean data, then sourced research, **then pages at scale.**",
    steps: [
      { layer: "Clean data", n: "13%", label: "of leads were non-paid. I split Meta Ads, HubSpot and GA4 into paid and non-paid, so organic growth shows up as its own number.", tools: ["Meta Ads", "HubSpot", "GA4"], points: [["35%", "non-paid target, up from 13%"], ["100%", "of LinkedIn, affiliate and Reddit links carry UTMs"], ["1", "shared rule for what counts as a non-paid MQL"]] },
      { layer: "Sourced research", n: "36", label: "competitor records. Every claim is stored with its source link, the exact quote and the date, so pages are built from facts, not opinions.", tools: ["Claude", "ChatGPT", "Perplexity"], points: [["31", "battlecards built from those records"], ["56", "stale facts caught by the Fact Gate agent before review"], ["10", "buyer questions re-run in ChatGPT and Perplexity to see if Yoke gets named"]] },
      { layer: "Pages at scale", n: "84", label: "pages generated in Blog Creator, the internal tool I built: one template plus the competitor records, so one fact fix updates every page.", tools: ["SEO pages", "UTMs"], points: [["55", "alternatives pages"], ["23", "X vs Yoke pages and the hub"], ["5", "launch pages built into the new site"], ["1", "blog article"]] },
    ],
    tools: [],
  },
  roleDetail: { ...yoke.roleDetail!, closing: "Next: the first 5 pages go live with the redesign, the rest follow through review, and non-paid leads grow to 35% of pipeline." },
});

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
