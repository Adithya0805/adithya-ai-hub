export interface Project {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  stack: string[];
  github?: string;
  demo?: string;
  category: string;
  impact?: string;
  learned?: string;
  flagship?: boolean;
  clientWork?: boolean; // true = delivered for a paying client; false/absent = personal/research
}

export const projects: Project[] = [
  {
    slug: "aranya-organic-dairy",
    title: "Aranya Organic Dairy Farm",
    tagline: "Live e-commerce & AI-assisted platform for a 9-year Vedic A2 dairy farm.",
    problem:
      "A 9-year established Vedic dairy farm in Shoolagiri, Tamil Nadu needed a high-performance, live digital platform with direct customer ordering, local SEO, instant WhatsApp commerce, and an intelligent bilingual AI assistant to handle queries on A2 milk purity, delivery routes, and Vedic Bilona ghee.",
    solution:
      "Engineered and deployed a production Next.js App Router platform featuring mobile-first commerce, instant WhatsApp cart serialization, zero-overhead Gmail inquiry routing, localized Tamil/English SEO with JSON-LD schema, and an embedded RAG-powered 'Ask Farm AI' assistant for real-time customer support.",
    impact:
      "Live in production at https://aranyaorganicdairyfarm.com/ with <1.1s LCP, 100/100 SEO health score, instant mobile WhatsApp checkout, and 24/7 autonomous AI inquiry handling.",
    learned:
      "Full-lifecycle AI engineering from domain modeling to live deployment, edge CDN caching strategies, bilingual conversational RAG pipelines, zero-cost omnichannel commerce integrations, and high-conversion mobile UI architectures.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "RAG", "LLMs", "Edge CDN", "Vercel", "WhatsApp API"],
    demo: "https://aranyaorganicdairyfarm.com/",
    category: "Full-Stack AI",
    flagship: true,
    clientWork: true,
  },
  {
    slug: "sr-travels",
    title: "SR Travels",
    tagline: "Intercity travel & car booking platform with dynamic fare calculation.",
    problem:
      "A Tamil Nadu intercity travels & car rental business was losing booking leads in unorganized phone calls and lacked an automated fare calculation system taking into account fuel rates, vehicle types, and driver bata.",
    solution:
      "Engineered a high-performance web platform featuring map-based pickup/drop selection, dynamic petrol/diesel price fare calculator, automated driver bata rules, fleet comparison, and instant WhatsApp booking confirmation with an admin dispatch dashboard.",
    impact:
      "Live at https://sr-travels-tau.vercel.app with instant route calculations, zero dropped bookings, and seamless mobile booking flow.",
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Fare Calculator", "WhatsApp API", "Vercel"],
    demo: "https://sr-travels-tau.vercel.app",
    category: "Full-Stack AI",
    flagship: true,
    clientWork: true,
  },
  {
    slug: "dino-leathers",
    title: "Dino Leathers",
    tagline: "Mobile-first D2C leather catalog with zero-cost WhatsApp checkout.",
    problem:
      "A leather-goods brand in Tamil Nadu had products scattered across WhatsApp photos and chats with no central showcase or structured order capture.",
    solution:
      "Built a mobile-first D2C e-commerce progressive web app with high-resolution cataloging, AI image enhancement pipeline, monogram embossing option, and a zero-friction 1-click WhatsApp order checkout backed by Supabase inventory.",
    impact:
      "Live at https://leather-hub-chi.vercel.app with instant product sharing, structured order intake, and premium brand aesthetics.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "Vercel", "WhatsApp API"],
    demo: "https://leather-hub-chi.vercel.app",
    category: "Full-Stack AI",
    flagship: true,
    clientWork: true,
  },
  {
    slug: "mediaguard",
    title: "MediGuard V2",
    tagline: "Enterprise Multi-Agent Clinical Decision Support System (CDSS).",
    problem:
      "Clinicians need real-time, multi-disciplinary decision support—spanning patient triage, symptom severity tracking, RAG-driven differential diagnosis, and allergy-to-drug safety cross-referencing—all within a unified, secure flow.",
    solution:
      "An enterprise-grade stateful Multi-Agent clinical helper designed via LangGraph. Under a clinical supervisor orchestrator, five dedicated agents (Intake, Symptom/Red-Flag, RAG Diagnosis over 50k+ papers, Drug Specialist, and Transcription Report) process patient records, compiling high-fidelity medical PDFs and HL7 FHIR R4 standard composition bundles.",
    impact:
      "Processes full patient records end-to-end in <8s. Operates live with complete Vercel edge reverse-proxies bypassing regional CORS blocks and JioFiber DNS limits.",
    learned:
      "LangGraph StateGraph patterns, production-ready JWT authorization mapping over HTTP edge rewrites, Zustand store localStorage synchronization, and dynamic PDF filtering to eliminate physiological vitals N/A clutter.",
    stack: ["LangGraph", "FastAPI", "Next.js 14", "AWS Bedrock", "Pinecone", "Supabase", "Vercel", "Railway"],
    github: "https://github.com/adithya-kuppusamy/mediguard-v2",
    demo: "https://mediguard-v2.vercel.app",
    category: "AI Systems",
    flagship: true,
  },
  {
    slug: "townrise-intelligence",
    title: "TownRise Intelligence",
    tagline: "Autonomous geospatial & economic growth intelligence engine. (Under Work Process · Active R&D)",
    problem:
      "SMEs, commercial investors, and regional businesses expanding across tier-2/tier-3 towns lack consolidated real-time analytics, geospatial indexing, and automated AI scoring to assess location viability and market velocity.",
    solution:
      "Engineering a production geospatial intelligence platform combining OpenStreetMap data, vector spatial indexing, and Gemini/LLM reasoning models. Computes dynamic growth scores, price projections, and commercial infrastructure ratings across 50+ regional towns.",
    impact:
      "Under Active Engineering Sprint & Work Process. Core spatial data pipeline, regional index scoring, and predictive analysis models actively being built and tested on GitHub.",
    learned:
      "High-density spatial vector indexing, automated demographic scoring graphs, Gemini API structured outputs, and real-time visualization architectures for regional decision-makers.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Gemini API", "OpenStreetMap", "Geospatial Vectors", "Tailwind CSS"],
    github: "https://github.com/Adithya0805/townrise-intelligence",
    category: "AI Systems",
    flagship: true,
  },
  {
    slug: "job-mail-ai-agent",
    title: "Job Mail AI Agent",
    tagline: "Autonomous email agent drafts and schedules recruiter outreach.",
    problem:
      "Writing personalized follow-up emails and application letters to recruiters takes hours of manual work every day.",
    solution:
      "Built an autonomous Node.js/JavaScript email workflow that generates custom, highly targeted recruiter emails matching the job description using OpenAI API, integrating Resend and Brevo APIs for automated delivery.",
    impact:
      "Automates email generation, scheduling welcome sequences, and tracking responses for outreach campaigns.",
    learned:
      "Integrating third-party transactional mail services (Resend/Brevo), configuring async worker queues, and designing system prompts for context-rich cover letters.",
    stack: ["JavaScript", "Node.js", "Resend API", "Brevo API", "OpenAI API", "GitHub Actions"],
    github: "https://github.com/Adithya0805/Job_Mail_AI_Agent",
    demo: "https://job-mail-ai.web.app/",
    category: "Automation",
  },
  {
    slug: "health-sense-nexus",
    title: "Health Sense Nexus",
    tagline: "AI-Based Real-Time Health Monitoring System.",
    problem:
      "Patients and clinicians need a unified system to detect early-stage health risks from multimodal vitals data in real time.",
    solution:
      "Real-time health monitoring solution using LSTM neural networks (TensorFlow/Keras) for anomaly prediction on simulated IoT vitals (heart rate, SpO2, temperature). Flask API deployed on AWS EC2, Power BI dashboard for live visualization.",
    impact:
      "~94% anomaly detection accuracy. API handles ~500 predictions/hour with <200ms response time. Dashboard reduced manual review time by 60%.",
    learned:
      "LSTM architecture for time-series anomaly detection, Flask API production deployment on EC2, MQTT protocol for IoT simulation, and Power BI integration with live Python data feeds.",
    stack: ["Python", "TensorFlow", "Flask", "AWS EC2", "AWS S3", "MQTT", "Power BI", "NumPy"],
    github: "https://github.com/Adithya0805",
    category: "AI Systems",
  },
  {
    slug: "trading-bot",
    title: "Binance Futures Trading Bot",
    tagline: "Automated Python trading bot for Binance Futures Testnet.",
    problem:
      "Manual crypto trading requires 24/7 attention and emotional decision-making — both are losing strategies.",
    solution:
      "Python trading bot implementing momentum + RSI strategy on Binance Futures Testnet. Features automated order execution, stop-loss/take-profit management, position sizing, and a performance dashboard with PnL tracking.",
    impact:
      "Tested over 3 months on Binance Futures Testnet with a 63% win rate on BTC/USDT scalping strategy.",
    learned:
      "Binance API authentication and rate limiting, asyncio for concurrent order monitoring, risk management math (position sizing, Kelly criterion), and the importance of backtesting before live deployment.",
    stack: ["Python", "Binance API", "asyncio", "Pandas", "TA-Lib", "SQLite"],
    github: "https://github.com/Adithya0805/trading-bot",
    category: "Automation",
  },
  {
    slug: "skillsspeak",
    title: "SkillsSpeak",
    tagline: "AI-driven mock interview platform with role-specific evaluation.",
    problem:
      "Candidates struggle to find realistic, role-specific mock interviews with actionable, instant feedback.",
    solution:
      "Real-time conversational AI platform that conducts mock technical and behavioral interviews, scores competency across multiple dimensions, and delivers structured feedback with improvement tips.",
    learned:
      "Firebase real-time database for live conversation state, conversational AI design (turn management, context retention), and building evaluation rubrics that give meaningful signal rather than generic feedback.",
    stack: ["React", "Python", "Firebase", "Conversational AI", "Speech API"],
    github: "https://github.com/Adithya0805",
    demo: "https://skillsspeak-1a3ac.web.app/",
    category: "AI Applications",
    flagship: true,
  },
  {
    slug: "linkedin-automation",
    title: "LinkedIn Job Automation",
    tagline: "Python pipeline automating job applications and profile scoring.",
    problem:
      "Manual job search consumes 4-5 hours daily with low conversion rates and no personalization at scale.",
    solution:
      "Python automation pipeline using Selenium for job discovery, NLP-based profile-to-JD matching score, and automated application with personalized cover letter generation via OpenAI API.",
    impact:
      "Cut manual job search from 5 hours/day to 30 minutes. Applied to 300+ roles in 2 weeks. Landed 2 job offers.",
    learned:
      "Selenium anti-detection techniques (human-like delays, randomized patterns), NLP text similarity for JD matching, and the ethics of automation — staying within platform ToS boundaries.",
    stack: ["Python", "Selenium", "OpenAI API", "NLTK", "Pandas"],
    github: "https://github.com/Adithya0805/LinkedIn-Automation",
    category: "Automation",
  },
  {
    slug: "bone-health-planner",
    title: "Bone Health Planner",
    tagline: "AI meal recommendation engine for bone health with Tamil language support.",
    problem:
      "No personalized, regionalized health planners exist for Tamil-speaking populations with dietary and cultural considerations.",
    solution:
      "AI meal recommendation engine for bone health using a knowledge graph of regional Tamil foods + nutritional data. Full Tamil language UI support for accessibility to non-English speakers.",
    learned:
      "Knowledge graph construction for nutritional data, multilingual NLP for Tamil text, and designing for accessibility-first user experiences in regional language contexts.",
    stack: ["Python", "AI", "NLP", "Tamil NLP", "Firebase"],
    github: "https://github.com/Adithya0805",
    demo: "https://health-planner-cc8a8.web.app/",
    category: "AI Applications",
  },
];
