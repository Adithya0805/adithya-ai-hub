import heroSculptureImg from "@/assets/images/hero_obsidian_sculpture_1797698473886.jpg";
import mediguardImg from "@/assets/images/project_mediguard_visual_1797698475371.jpg";
import urimaiImg from "@/assets/images/project_urimai_visual_1797698474886.jpg";
import townriseImg from "@/assets/images/project_townrise_visual_1797698476174.jpg";
import aranyaImg from "@/assets/images/project_aranya_visual_1797698475981.jpg";
import dinoImg from "@/assets/images/project_dino_leathers_1797698476446.jpg";
import meeiImg from "@/assets/images/client_meeifinsol_studio_1797699614527.jpg";
import focusFeedImg from "@/assets/images/client_focusfeed_studio_1797699614004.jpg";
import beBlushImg from "@/assets/images/client_beblush_studio_1797699614972.jpg";

export const STUDIO_HERO_IMAGE = heroSculptureImg;

export type ProjectFilterGroup = "All" | "AI Products" | "Client Platforms" | "Automation";
export type ProjectStatus = "Completed" | "In Progress";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture?: string[];
  stack: string[];
  github?: string;
  demo?: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, "All">;
  status?: ProjectStatus;
  year: string;
  metric?: string;
  impact?: string;
  learned?: string;
  flagship?: boolean;
  clientWork?: boolean;
  recentClient?: boolean;
  image?: string;
  imageAlt?: string;
  labTab?: "mediguard" | "skillspeak" | "prompts";
}

export const projects: Project[] = [
  {
    slug: "meei-finsol",
    title: "Meei Financial Solution Services",
    tagline: "Corporate finance, structured capital mandates, and advisory web platform.",
    problem:
      "Business owners, CFOs, and institutional promoters needed an authoritative digital presence organizing loan advisory, investment services, and franchise offerings without cluttered brochure templates.",
    solution:
      "Designed and launched a responsive corporate advisory platform featuring structured product navigation, a keyboard-driven Ctrl+K command palette, consultation request workflows, and a direct WhatsApp Bridge.",
    architecture: [
      "Keyboard-accessible Ctrl+K quick navigation across loan, investment, and franchise desks",
      "Structured consultation intake funnel paired with instant WhatsApp Bridge routing",
      "High-contrast editorial hierarchy tailored for institutional CFO and promoter trust",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    demo: "https://www.meeifinsol.com/",
    category: "Corporate Advisory",
    filterGroup: "Client Platforms",
    status: "Completed",
    year: "2026",
    metric: "Live",
    impact: "Delivered live on custom domain with consultation workflows and fast mobile performance.",
    learned: "Institutional financial positioning, command-palette UX, and high-trust B2B lead routing.",
    flagship: true,
    clientWork: true,
    recentClient: true,
    image: meeiImg,
    imageAlt: "Precision stacked matte black aluminum and brushed titanium ledger bars with electric cobalt rim light representing Meei Financial Solution Services",
  },
  {
    slug: "focus-feed-media",
    title: "Focus Feed Media",
    tagline: "Cinema shoot, commercial production, and 4K editing studio showcase in progress.",
    problem:
      "A Tamil Nadu cinema production and video editing studio needed a kinetic, film-grade portfolio to convert commercial brands, short-form reel clients, and studio bookings.",
    solution:
      "Currently crafting a high-motion editorial site featuring bold typographic reels, interactive service breakdowns, studio location metadata, testimonials, and streamlined Book a Call intake.",
    architecture: [
      "Cinematic intro cadence paired with instant ESC skip accessibility for repeat visitors",
      "Showcase architecture built for 4K commercial reels, studio work, and editorial journal entries",
      "Mobile-first booking flow connecting Ambur studio leads directly to call scheduling",
    ],
    stack: ["React", "TypeScript", "Framer Motion", "Tailwind CSS", "Vercel"],
    demo: "https://focusfeed-site.vercel.app/",
    category: "Production Studio",
    filterGroup: "Client Platforms",
    status: "In Progress",
    year: "2026",
    metric: "In Progress",
    impact: "Active client build deployed on preview URL ahead of final media reel integration.",
    clientWork: true,
    recentClient: true,
    image: focusFeedImg,
    imageAlt: "Matte black anamorphic cinema camera lens with electric cobalt glass coating and carbon matte box on charcoal stone representing Focus Feed Media",
  },
  {
    slug: "be-blush-ambur",
    title: "BE BLUSH — Salon & Academy",
    tagline: "Bridal artistry, personalised salon services, and beauty academy platform in progress.",
    problem:
      "A boutique salon and beauty academy in Krishnapuram, Ambur needed one cohesive digital home presenting South Indian bridal packages alongside professional academy course enrollment.",
    solution:
      "Currently designing and engineering an elevated responsive experience uniting salon service menus, bridal consultation galleries, and academy course inquiry paths tailored for mobile visitors.",
    architecture: [
      "Dual-audience architecture separating salon bookings from academy student inquiries",
      "Editorial visual system spotlighting South Indian bridal artistry and course outcomes",
      "Touch-optimized mobile service discovery designed for Instagram and WhatsApp traffic",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI", "Vercel"],
    demo: "https://be-blush-ambur.vercel.app/",
    category: "Salon & Academy",
    filterGroup: "Client Platforms",
    status: "In Progress",
    year: "2026",
    metric: "In Progress",
    impact: "Active client build in staging preview refining galleries and mobile booking flows.",
    clientWork: true,
    recentClient: true,
    image: beBlushImg,
    imageAlt: "Frosted smoked glass cosmetic bottle with muted blush core and silver applicator on dark obsidian stone representing BE BLUSH Salon and Academy",
  },
  {
    slug: "mediaguard",
    title: "MediGuard V2",
    tagline: "Five-agent clinical decision support engine built on LangGraph and AWS Bedrock.",
    problem:
      "Clinicians need fast, traceable decision support spanning intake triage, red-flag escalation, differential diagnosis across medical literature, and allergy-to-drug safety checks inside a single workflow.",
    solution:
      "Engineered a stateful supervisor graph orchestrating five specialized agents — Intake, Symptom Triage, RAG Diagnosis over 50k+ indexed papers, Drug Safety Specialist, and Transcription — exporting clean clinical PDFs and HL7 FHIR R4 bundles.",
    architecture: [
      "Vercel edge reverse-proxy bypassing ISP DNS overrides and CORS restrictions",
      "Supervisor StateGraph routing across Intake, Triage, RAG, Pharmacology, and Report nodes",
      "Dynamic vitals parser eliminating empty N/A clutter from exported medical PDFs",
      "Synchronous JWT handshake preventing aborted pipeline triggers on SPA navigation",
    ],
    stack: ["LangGraph", "FastAPI", "Next.js 14", "AWS Bedrock", "Pinecone", "Supabase"],
    github: "https://github.com/adithya-kuppusamy/mediguard-v2",
    demo: "https://mediguard-v2.vercel.app",
    category: "Multi-Agent CDSS",
    filterGroup: "AI Products",
    status: "Completed",
    year: "2026",
    metric: "<8s end-to-end",
    impact: "Processes complete patient records through 5 coordinated agents in under 8 seconds with full trace telemetry.",
    learned: "LangGraph StateGraph choreography, edge rewrite proxy routing, synchronous auth stores, and HL7 FHIR R4 composition.",
    flagship: true,
    image: mediguardImg,
    imageAlt: "Layered obsidian optical glass diagnostic housing representing MediGuard V2 multi-agent architecture",
    labTab: "mediguard",
  },
  {
    slug: "urimai-ai",
    title: "Urimai AI",
    tagline: "Bilingual Tamil and English civic eligibility engine encoding 64 government schemes.",
    problem:
      "Millions of Tamil Nadu residents struggle to interpret fragmented welfare PDFs, legal phrasing, and hidden income or age thresholds when checking scheme eligibility.",
    solution:
      "Built a Tamil-first conversational assistant pairing Whisper voice intake, a 42-term glossary-aligned NLP pipeline, and a deterministic rules evaluator covering 199 codified eligibility clauses across 64 state and central programs.",
    architecture: [
      "Deterministic 199-rule eligibility graph preventing hallucinated qualification claims",
      "Tamil + English glossary normalization layer bridging spoken queries to policy terms",
      "Whisper transcription & voice response flow designed for low-friction mobile intake",
    ],
    stack: ["Tamil NLP", "Whisper", "LangGraph", "Gemini API", "FastAPI", "Next.js"],
    demo: "https://urimai-ai.vercel.app",
    category: "Voice & Civic AI",
    filterGroup: "AI Products",
    status: "Completed",
    year: "2026",
    metric: "64 schemes · 199 rules",
    impact: "Makes complex government eligibility discoverable in plain spoken Tamil with traceable rule citations.",
    learned: "Deterministic neuro-symbolic verification, low-resource Tamil glossary mapping, and accessible voice UX.",
    flagship: true,
    image: urimaiImg,
    imageAlt: "Five ascending frosted glass architectural slabs refracting cobalt light representing Urimai AI policy layers",
  },
  {
    slug: "aranya-organic-dairy",
    title: "Aranya Organic Dairy Farm",
    tagline: "Production e-commerce platform and Ask Farm AI concierge for a 9-year Vedic A2 farm.",
    problem:
      "An established Shoolagiri dairy brand needed to move beyond manual WhatsApp photo sharing with structured mobile ordering, stock tracking, local SEO, and round-the-clock answers on A2 milk purity.",
    solution:
      "Shipped a mobile-first commerce platform featuring a 32-product catalog, automated inventory alerts, structured WhatsApp cart serialization, and a catalog-grounded RAG assistant handling bilingual inquiries.",
    architecture: [
      "Grounded catalog RAG assistant answering purity, storage, and route questions without fabricating prices",
      "Zero-friction WhatsApp order serialization paired with automated stock decrements",
      "Localized Tamil/English structured JSON-LD schema driving organic search discovery",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "RAG", "Edge CDN", "WhatsApp API"],
    demo: "https://aranyaorganicdairyfarm.com/",
    category: "Client Platform",
    filterGroup: "Client Platforms",
    status: "Completed",
    year: "2025",
    metric: "<1.1s LCP · 32 SKUs",
    impact: "Live on custom domain with instant mobile ordering, zero dropped late-night leads, and autonomous customer support.",
    learned: "Full-lifecycle product delivery, edge CDN caching, grounded retail RAG, and high-trust Indian D2C checkout flows.",
    flagship: true,
    clientWork: true,
    image: aranyaImg,
    imageAlt: "Minimal frosted glass milk bottle and amber ghee jar on charcoal obsidian slate",
  },
  {
    slug: "townrise-intelligence",
    title: "TownRise Intelligence",
    tagline: "Geospatial and commercial corridor scoring engine for tier-2/3 growth markets.",
    problem:
      "SMEs and investors expanding outside metro hubs lack consolidated spatial signals, infrastructure velocity metrics, and repeatable market viability scoring.",
    solution:
      "Architecting a geospatial intelligence engine combining OpenStreetMap vectors, spatial indexing, nightly GitHub Actions refresh pipelines, and structured Gemini reasoning across 50+ Tamil Nadu town corridors.",
    architecture: [
      "Automated nightly OpenStreetMap vector ingestion and normalization pipeline",
      "Multi-factor commercial infrastructure scoring graph per regional corridor",
      "Structured JSON Gemini outputs powering comparative neighborhood briefings",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Gemini API", "OpenStreetMap"],
    github: "https://github.com/Adithya0805/townrise-intelligence",
    category: "Geospatial AI",
    filterGroup: "AI Products",
    status: "In Progress",
    year: "2026",
    metric: "50+ town corridors",
    impact: "Active R&D sprint delivering automated corridor indexing and reproducible regional growth signals.",
    learned: "Spatial vector indexing, automated demographic pipelines, and structured LLM reporting.",
    flagship: true,
    image: townriseImg,
    imageAlt: "Isometric matte black aluminum and silver topographic city model with electric cobalt arterial corridors",
  },
  {
    slug: "dino-leathers",
    title: "Dino Leathers",
    tagline: "Mobile-first artisanal D2C catalog with custom monogramming and 1-tap checkout.",
    problem:
      "An Ambur leather workshop had products buried across scattered chat histories and phone galleries with no unified brand showcase or order intake.",
    solution:
      "Delivered a progressive web storefront with studio product presentation, AI-assisted imagery cleanup, monogram embossing selection, and direct workshop-to-consumer WhatsApp order capture.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "Vercel", "WhatsApp API"],
    demo: "https://leather-hub-chi.vercel.app",
    category: "Client Platform",
    filterGroup: "Client Platforms",
    status: "Completed",
    year: "2025",
    metric: "1-click order flow",
    impact: "Centralized catalog sharing and structured intake for an Ambur artisanal leather brand.",
    clientWork: true,
    flagship: true,
    image: dinoImg,
    imageAlt: "Macro studio photograph of dark espresso full-grain leather bifold wallet on matte black basalt stone",
  },
  {
    slug: "sr-travels",
    title: "SR Travels",
    tagline: "Intercity car dispatch platform with dynamic fuel-indexed fare estimation.",
    problem:
      "Manual phone quotes for outstation trips took too long and leaked margin whenever fuel rates or driver allowances shifted.",
    solution:
      "Built a live booking web app calculating transparent Sedan and SUV route fares from real-time fuel pricing, automated driver bata rules, and instant WhatsApp booking handoff backed by a mobile admin panel.",
    stack: ["Next.js", "React", "Supabase", "Fare Engine", "WhatsApp API", "Vercel"],
    demo: "https://sr-travels-tau.vercel.app",
    category: "Client Platform",
    filterGroup: "Client Platforms",
    status: "Completed",
    year: "2025",
    metric: "Instant fare quotes",
    impact: "Live dispatch platform eliminating quote delays and unorganized call-log drop-offs.",
    clientWork: true,
  },
  {
    slug: "skillsspeak",
    title: "SkillSpeak",
    tagline: "Conversational interview coaching and Tanglish-to-executive English NLP platform.",
    problem:
      "Regional engineering candidates often hold strong technical depth but struggle to articulate project ownership cleanly in corporate interviews.",
    solution:
      "Created a role-specific mock interview assistant pairing conversational evaluation rubrics, JD compatibility scoring, and Tanglish-to-corporate English translation.",
    stack: ["React", "Python", "Firebase", "Conversational AI", "Speech API"],
    github: "https://github.com/Adithya0805",
    demo: "https://skillsspeak-1a3ac.web.app/",
    category: "Applied NLP",
    filterGroup: "AI Products",
    status: "Completed",
    year: "2025",
    metric: "Live NLP sandbox",
    labTab: "skillspeak",
  },
  {
    slug: "health-sense-nexus",
    title: "Health Sense Nexus",
    tagline: "Real-time LSTM vitals anomaly detection API deployed on AWS EC2.",
    problem:
      "Monitoring continuous heart-rate, SpO2, and temperature streams manually delays early risk escalation.",
    solution:
      "Trained an LSTM time-series model in TensorFlow/Keras served via Flask on AWS EC2 with MQTT simulated IoT telemetry and live Power BI visual reporting.",
    stack: ["Python", "TensorFlow", "Flask", "AWS EC2", "MQTT", "Power BI"],
    github: "https://github.com/Adithya0805",
    category: "Time-Series ML",
    filterGroup: "AI Products",
    status: "Completed",
    year: "2024",
    metric: "~94% accuracy · <200ms",
    impact: "Sustained ~500 predictions/hour with under 200ms response latency.",
  },
  {
    slug: "job-mail-ai-agent",
    title: "Job Mail AI Agent",
    tagline: "Automated recruiter outreach workflow drafting and scheduling targeted dispatches.",
    problem:
      "Crafting personalized recruiter emails tailored to every role description consumes hours each day.",
    solution:
      "Engineered a Node.js automation pipeline combining OpenAI drafting, Resend/Brevo transactional mail APIs, and GitHub Actions scheduling.",
    stack: ["Node.js", "OpenAI API", "Resend API", "Brevo API", "GitHub Actions"],
    github: "https://github.com/Adithya0805/Job_Mail_AI_Agent",
    demo: "https://job-mail-ai.web.app/",
    category: "Automation",
    filterGroup: "Automation",
    status: "Completed",
    year: "2025",
    metric: "Automated outreach",
  },
  {
    slug: "trading-bot",
    title: "Binance Futures Trading Bot",
    tagline: "Momentum and RSI algorithmic execution engine tested on Binance Futures Testnet.",
    problem:
      "Manual execution suffers from latency and emotional position sizing across volatile 24/7 markets.",
    solution:
      "Built an asynchronous Python trading engine with automated stop-loss/take-profit rules, position sizing math, and SQLite PnL telemetry.",
    stack: ["Python", "Binance API", "asyncio", "Pandas", "TA-Lib", "SQLite"],
    github: "https://github.com/Adithya0805/trading-bot",
    category: "Automation",
    filterGroup: "Automation",
    status: "Completed",
    year: "2024",
    metric: "63% testnet win rate",
    impact: "Evaluated over 3 months on BTC/USDT Futures Testnet.",
  },
  {
    slug: "linkedin-automation",
    title: "LinkedIn Job Automation",
    tagline: "Python discovery pipeline scoring job descriptions against candidate profiles.",
    problem:
      "Unfiltered daily job searching wastes hours on low-fit roles without structured matching.",
    solution:
      "Developed an NLP similarity matcher and automated application pipeline reducing manual triage from 5 hours to 30 minutes daily.",
    stack: ["Python", "Selenium", "OpenAI API", "NLTK", "Pandas"],
    github: "https://github.com/Adithya0805/LinkedIn-Automation",
    category: "Automation",
    filterGroup: "Automation",
    status: "Completed",
    year: "2024",
    metric: "300+ roles triaged",
  },
];
