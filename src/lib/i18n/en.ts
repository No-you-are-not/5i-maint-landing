export const en = {
  // Header
  nav: {
    platform: "Platform",
    ai: "AI",
    reliability: "Reliability",
    pricing: "Pricing",
    signIn: "Sign in",
    startFreeTrial: "Start free trial",
  },

  // Hero
  hero: {
    badge: "CMMS for plants & facilities",
    headingLead: "Turn every breakdown into a",
    headingHighlight: "closed loop.",
    subheading:
      "5thIndustry takes report → triage → repair → record → learn and turns it into one structured system around your assets — with an AI assistant that knows your machines and the audit trail your ISO reviewer wants.",
    ctaPrimary: "Start 14-day free trial",
    ctaSecondary: "See the platform",
    trustChecks: {
      free: "Reporters are always free",
      noCard: "No credit card",
      live: "Live in a day",
    },
    stickerAi: {
      label: "AI assistant",
      message: "Drafted a fix from the manual",
    },
    stickerMetrics: {
      mttr: "MTTR",
      mttrValue: "2.4h",
      mttrDelta: "↓12%",
      sla: "SLA",
      slaValue: "96%",
    },
  },

  // Industry strip
  industry: {
    label: "Built for the teams that keep things running",
    tags: [
      "Discrete manufacturing",
      "Process & chemical",
      "Logistics & warehousing",
      "Energy & utilities",
      "Facility management",
      "Public infrastructure",
    ],
  },

  // Maintenance loop (5 steps)
  loop: {
    eyebrow: "The maintenance loop",
    heading: "Something broke. Now what?",
    subheading:
      "Most plants still run this on spreadsheets, paper, and WhatsApp groups — so the same pump fails twice and nobody remembers the first time. 5thIndustry makes the whole loop structured and searchable.",
    steps: [
      { stepLabel: "Step 1", title: "Report", description: "Open the asset, snap a photo, submit." },
      { stepLabel: "Step 2", title: "Triage", description: "It lands on the board, prioritised and assigned." },
      { stepLabel: "Step 3", title: "Repair", description: "Tech works the checklist, logs parts used." },
      { stepLabel: "Step 4", title: "Record", description: "Every change saved to the asset's timeline." },
      { stepLabel: "Step 5", title: "Learn", description: "AI surfaces similar past incidents so the same thing doesn't bite twice." },
    ],
  },

  // Showcase A — Triage
  showcaseTriage: {
    eyebrow: "Report & triage",
    heading: "From the floor to assigned — in one board.",
    subheading:
      "Operators report in seconds. Planners see the whole queue at a glance. No more “did anyone pick this up?”",
    bullets: [
      {
        title: "Report in under 30 seconds.",
        description: "Pick the asset, attach a photo, submit. Reporters never use a paid seat.",
      },
      {
        title: "Kanban, or your own buckets.",
        description: "“Triage”, “Waiting — parts”, “QA” — your columns, mapped onto four canonical states.",
      },
      {
        title: "Filters that stick.",
        description: "Save a board view per team, asset, or priority — it's there the next time you open the page.",
      },
    ],
  },

  // Showcase B — AI
  showcaseAi: {
    eyebrow: "AI assistant",
    heading: "Ask how to fix it. Ask what's failing.",
    subheading:
      "Not a generic chatbot bolted on. The assistant is grounded in your data — manuals, photos, documents, and the history of every machine.",
    bullets: [
      {
        title: "“How do I fix this?”",
        description: "Answers pulled from the asset's own manuals and similar past tickets — not the open internet.",
      },
      {
        title: "Ask your data anything.",
        description:
          "“Which asset failed most on Line 3 last month?” — answered against your records, with a “How I computed this” breakdown.",
      },
      {
        title: "Scoped & safe.",
        description: "Every query is org-scoped and validated server-side. The AI sees your data — nobody else's.",
      },
    ],
    insight: {
      label: "AI assistant",
      message:
        "T-2847 has 3 similar tickets in the past 90 days — likely the same root cause on the main seal.",
    },
  },

  // Reliability (metrics + reports image)
  reliability: {
    eyebrow: "Reports & reliability",
    heading: "Know your MTTR before your auditor asks.",
    subheading:
      "Fixed dashboards for the four numbers that matter, ad-hoc analytics for everything else, and a CSV export on every list view.",
    metrics: [
      { value: "2.4h", label: "Avg. MTTR", delta: "↓12%" },
      { value: "96%", label: "SLA compliance" },
      { value: "91%", label: "PM completion" },
      { value: "348", label: "Resolved / mo", delta: "+9%" },
    ],
  },

  // Feature grid (6 cards)
  features: {
    eyebrow: "One system, not five tools",
    heading: "Everything that runs your maintenance",
    items: [
      {
        title: "Asset hierarchy",
        description: "Unlimited-depth trees, lazy-loaded. Re-parent assets, inherit grouping, manage docs per node.",
      },
      {
        title: "Recurring schedulers",
        description:
          "Time-based (“every 1st Monday”) or counter-based (“every 10,000 cycles”). PM tickets create themselves.",
      },
      {
        title: "Spare parts & inventory",
        description:
          "Material masters, stock by location, min/max levels. Consumption logs against the ticket automatically.",
      },
      {
        title: "Checklists",
        description: "Step-by-step procedures on any ticket. Templated for scheduled PM so work is done the same way every time.",
      },
      {
        title: "Audit-ready activity log",
        description: "Every create, update and delete on every entity, recorded. The trail ISO reviewers and downtime reports need.",
      },
      {
        title: "Files that the AI reads",
        description: "Manuals, photos and documents are vectorised in the background, so the assistant can retrieve them later.",
        ai: true,
      },
    ],
  },

  // Use cases (3 cards)
  useCases: {
    eyebrow: "Who it's for",
    heading: "Built for your floor — or your buildings",
    items: [
      {
        title: "Production environments",
        description: "Coordinate shift handovers, cut unplanned downtime, and keep a history on every machine on the line.",
        tags: ["CNC & presses", "Conveyors", "Fillers & robots"],
      },
      {
        title: "Facility management",
        description: "Run buildings and infrastructure from one dashboard. Assign work to in-house teams or external contractors.",
        tags: ["HVAC", "Elevators", "Generators & fire systems"],
      },
      {
        title: "Multi-site & shifts",
        description: "One org, many teams and plants. Scope assets and tickets per site, with team-level visibility filters.",
        tags: ["5 roles", "Google SSO", "Per-team filters"],
      },
    ],
  },

  // How it works (3 numbered cards)
  howItWorks: {
    eyebrow: "Quick start",
    heading: "Live in a day, not a quarter",
    subheading:
      "Set up your org, register your first few assets, and watch the first ticket land. No long implementation projects.",
    steps: [
      {
        number: "01",
        title: "Set up your org",
        description: "Create your organization, set working hours and locale, and invite your team.",
      },
      {
        number: "02",
        title: "Add your assets",
        description: "Register equipment, upload manuals, and link spare parts.",
      },
      {
        number: "03",
        title: "Watch the first ticket land",
        description: "Raise a ticket and see it hit the board. That's the loop running — your team is live.",
      },
    ],
  },

  // Pricing
  pricing: {
    eyebrow: "Pricing",
    heading: "Pay for maintainers. Reporters are free.",
    subheading:
      "The more people reporting problems, the more value you get — so we never charge for it. You only pay for the people doing the fixing.",
    freePill: {
      bold: "Reporters: always free.",
      rest: "Unlimited operators raising and following tickets — €0.",
    },
    mostPopular: "Most popular",
    pricePeriod: "/ seat / month",
    note: "14-day free trial on full Advanced — every seat, no AI caps. Top up anytime with one-time AI credit add-ons.",
    plans: [
      {
        name: "Basic",
        price: "€30",
        tagline: "The core CMMS for teams getting off spreadsheets.",
        features: [
          "Tickets, kanban & list views",
          "Assets, hierarchy & QR tags",
          "Spare parts & schedulers",
          "Reports & CSV export",
        ],
        cta: "Start free trial",
        variant: "ghost",
      },
      {
        name: "Standard",
        price: "€40",
        tagline: "Everything in Basic, plus the AI assistant.",
        features: [
          { kind: "check", text: "Everything in Basic" },
          { kind: "sparkles", text: "AI troubleshooting over your manuals" },
          { kind: "sparkles", text: "Ad-hoc analytics — ask your data" },
          { kind: "check", text: "Monthly AI fair-use quota" },
        ],
        cta: "Start free trial",
        variant: "popular",
      },
      {
        name: "Advanced",
        price: "€50",
        tagline: "For teams pushing toward predictive maintenance.",
        features: [
          { kind: "check", text: "Everything in Standard" },
          { kind: "trending", text: "Early access to predictive maintenance" },
          { kind: "zap", text: "Larger AI quota" },
          { kind: "check", text: "Priority support" },
        ],
        cta: "Talk to sales",
        variant: "ghost",
      },
    ],
  },

  // Final CTA
  finalCta: {
    heading: "Stop managing maintenance in spreadsheets.",
    subheading:
      "Get the whole loop — report to repair to learn — running this week. Reporters are free, and the audit trail starts on day one.",
    ctaPrimary: "Start 14-day free trial",
    ctaSecondary: "Talk to sales",
    note: "No credit card · Cancel anytime · ISO-audit-ready trail from day one",
  },

  // Footer
  footer: {
    tagline:
      "The CMMS that turns every breakdown into a closed loop — for the teams that keep things running.",
    columns: {
      platform: {
        heading: "Platform",
        links: [
          { label: "Report & triage", href: "#platform" },
          { label: "AI assistant", href: "#ai" },
          { label: "Reports", href: "#reliability" },
          { label: "Pricing", href: "#pricing" },
        ],
      },
      company: {
        heading: "Company",
      },
      legal: {
        heading: "Legal",
        privacy: "Privacy policy",
        terms: "Terms of service",
        impressum: "Legal notice (Impressum)",
      },
    },
    contact: "Contact",
    signIn: "Sign in",
    copyright: "All rights reserved.",
    madeFor: "Made for the floor.",
  },
};

// Recursive type that widens all string literals to string
type DeepStringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DeepStringify<U>[]
    : T extends object
      ? { [K in keyof T]: DeepStringify<T[K]> }
      : T;

export type Dictionary = DeepStringify<typeof en>;
