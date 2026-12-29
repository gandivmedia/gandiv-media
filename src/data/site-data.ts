export interface NavItem {
  label: string;
  href: string;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "sparkles" | "cpu" | "trending";
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  outcome: string;
  icon:
    | "strategy"
    | "social"
    | "meta"
    | "google"
    | "web"
    | "branding"
    | "video"
    | "seo"
    | "ai"
    | "consulting";
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  clientOrScope: string;
  category:
    | "Website Design"
    | "Branding & Identity"
    | "Social Media"
    | "Promotional Video"
    | "Digital Ads"
    | "UI/UX Design";
  isDemo: boolean;
  badgeLabel: string;
  imageSlug: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export interface IndustryItem {
  id: string;
  title: string;
  challenge: string;
  solution: string;
  focusAreas: string[];
  icon:
    | "stethoscope"
    | "utensils"
    | "dumbbell"
    | "shopping"
    | "graduation"
    | "building"
    | "rocket"
    | "store";
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialSlot {
  id: string;
  clientName: string;
  businessName: string;
  projectCategory: string;
  feedback: string;
  statusLabel: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  author: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const VALUE_PROPOSITIONS: ValueProp[] = [
  {
    id: "strategy",
    title: "Strategy-Driven Growth",
    description:
      "Every campaign, website, and brand asset starts with audience clarity, competitive positioning, and measurable commercial objectives.",
    icon: "compass",
  },
  {
    id: "creative",
    title: "Creative Excellence",
    description:
      "Editorial visual systems, high-retention video storytelling, and distinct brand craftsmanship that elevates perception above generic templates.",
    icon: "sparkles",
  },
  {
    id: "technology",
    title: "Technology-Powered Solutions",
    description:
      "Modern web engineering, fast Core Web Vitals architecture, CRM tracking, and practical AI automation built to streamline customer journeys.",
    icon: "cpu",
  },
  {
    id: "performance",
    title: "Performance-Focused Marketing",
    description:
      "Structured testing across Meta Ads, Google Search, and conversion funnels so every marketing rupee is tied to real inquiries and pipeline quality.",
    icon: "trending",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "digital-marketing-strategy",
    index: "01",
    title: "Digital Marketing Strategy",
    shortDescription:
      "Full-funnel market positioning, audience mapping, and channel roadmaps engineered for consistent customer acquisition.",
    fullDescription:
      "We audit your market landscape, competitor positioning, and current conversion bottlenecks to build an actionable multi-channel roadmap aligned to revenue goals rather than vanity impressions.",
    deliverables: [
      "Audience persona & buyer-journey architecture",
      "Channel allocation across organic, paid, and search",
      "Offer positioning & landing-page conversion audit",
      "90-day execution milestones & KPI measurement plan",
    ],
    outcome: "Clear direction and unified brand execution across every touchpoint.",
    icon: "strategy",
  },
  {
    slug: "social-media-management",
    index: "02",
    title: "Social Media Management",
    shortDescription:
      "Consistent editorial calendars, brand-aligned visuals, and platform-native storytelling that earn lasting audience trust.",
    fullDescription:
      "From content pillars and creative direction to scheduling and community momentum, we turn fragmented profiles into cohesive brand channels on Instagram, LinkedIn, and Facebook.",
    deliverables: [
      "Monthly content strategy & editorial calendar",
      "Carousel systems, reels concepts, and copywriting",
      "Visual grid consistency & profile optimization",
      "Engagement tracking & monthly content refinements",
    ],
    outcome: "A recognizable social presence that strengthens credibility daily.",
    icon: "social",
  },
  {
    slug: "meta-ads-lead-generation",
    index: "03",
    title: "Meta Ads & Lead Generation",
    shortDescription:
      "Precision Facebook and Instagram campaigns combining scroll-stopping creative with structured lead qualification funnels.",
    fullDescription:
      "We architect full-funnel Meta campaigns from creative hooks and audience segmentation to pixel/CAPI tracking and WhatsApp or landing-page lead capture.",
    deliverables: [
      "Campaign structure (prospecting & retargeting)",
      "Ad creative angles, copy variations, and visual formats",
      "Lead form, landing page & WhatsApp routing setup",
      "Ongoing cost-per-lead & creative fatigue optimization",
    ],
    outcome: "Consistent, qualified buyer inquiries built on disciplined creative testing.",
    icon: "meta",
  },
  {
    slug: "google-ads",
    index: "04",
    title: "Google Ads",
    shortDescription:
      "High-intent Search, Display, and Local campaigns that capture customers actively searching for your products or services.",
    fullDescription:
      "Capture bottom-of-funnel demand across Google Search and Performance Max with tight keyword architecture, negative keyword hygiene, and conversion-focused landing alignment.",
    deliverables: [
      "High-intent keyword research & match-type structure",
      "Compelling responsive search ad copy & extensions",
      "Conversion tracking & Google Tag setup",
      "Bid discipline & search-term wasted-spend elimination",
    ],
    outcome: "Intent-driven visibility right at the moment prospects are ready to act.",
    icon: "google",
  },
  {
    slug: "website-design-development",
    index: "05",
    title: "Website Design & Development",
    shortDescription:
      "Custom, fast, conversion-focused websites built with clean modern architecture, mobile-first responsiveness, and SEO structure.",
    fullDescription:
      "We design and engineer bespoke digital flagships—no bloated page builders. Every interface balances luxury visual storytelling with crisp accessibility, fast load speeds, and clear conversion paths.",
    deliverables: [
      "Custom UI/UX architecture & responsive design",
      "Modern semantic frontend & clean URL structure",
      "Technical SEO, Open Graph, Sitemap & Robots readiness",
      "Form validation, WhatsApp integration & analytics hooks",
    ],
    outcome: "A trustworthy digital flagship built to turn visitors into inquiries.",
    icon: "web",
  },
  {
    slug: "branding-graphic-design",
    index: "06",
    title: "Branding & Graphic Design",
    shortDescription:
      "Distinctive visual identities, typography systems, packaging concepts, and marketing collateral built to command premium recall.",
    fullDescription:
      "We help new ventures and growing businesses articulate an unmistakable visual identity—spanning brand guidelines, color systems, campaign key visuals, and print/digital collateral.",
    deliverables: [
      "Brand identity guidelines & visual language",
      "Typography & color palette architecture",
      "Sales decks, brochures & social design templates",
      "Digital campaign & packaging creative assets",
    ],
    outcome: "Cohesive visual authority that sets your brand apart in crowded markets.",
    icon: "branding",
  },
  {
    slug: "video-editing-motion-graphics",
    index: "07",
    title: "Video Editing & Motion Graphics",
    shortDescription:
      "Dynamic reels, brand explainers, product showcases, and crisp motion typography designed to hold attention from second one.",
    fullDescription:
      "Short-form reels, promotional brand films, and kinetic UI explainers crafted with disciplined pacing, clean sound design, and platform-tailored framing.",
    deliverables: [
      "High-retention short-form Reels & Shorts editing",
      "Promotional brand & product launch edits",
      "Motion graphics, lower thirds & kinetic typography",
      "Multi-aspect exports for feeds, stories, and web",
    ],
    outcome: "Higher watch retention and memorable storytelling across social and ad channels.",
    icon: "video",
  },
  {
    slug: "seo-google-business-profile",
    index: "08",
    title: "SEO & Google Business Profile Optimization",
    shortDescription:
      "Technical search foundations, local map-pack visibility, and structured content that attract sustainable organic demand.",
    fullDescription:
      "We optimize your Google Business Profile, on-page semantic hierarchy, local citation consistency, and Core Web Vitals so high-intent local and organic searches find you first.",
    deliverables: [
      "Google Business Profile audit, categories & post cadence",
      "On-page semantic structure, headings & schema markup",
      "Local keyword targeting & service-page architecture",
      "Search Console readiness & organic visibility tracking",
    ],
    outcome: "Compounding organic discovery and stronger local map presence.",
    icon: "seo",
  },
  {
    slug: "ai-automation-assistants",
    index: "09",
    title: "AI Automation & AI Assistants",
    shortDescription:
      "Smart inquiry routing, conversational AI assistants, and workflow automations that eliminate manual follow-up bottlenecks.",
    fullDescription:
      "We integrate practical AI assistants and automated lead workflows connecting your website forms, WhatsApp inquiries, and CRM pipelines—ensuring prospects get fast, helpful responses.",
    deliverables: [
      "Custom website & lead-triage AI assistant workflows",
      "Automated inquiry notifications & CRM synchronization",
      "Appointment scheduling & FAQ response pipelines",
      "Internal content & reporting workflow automation",
    ],
    outcome: "Faster response times and leaner operations without losing human warmth.",
    icon: "ai",
  },
  {
    slug: "business-consulting",
    index: "10",
    title: "Business Consulting",
    shortDescription:
      "Executive guidance on digital positioning, pricing clarity, offer packaging, and scalable go-to-market systems.",
    fullDescription:
      "Working directly with founders and business owners, we align digital initiatives with real unit economics, customer retention loops, and operational capacity before scaling spend.",
    deliverables: [
      "Offer & service-tier structuring advisory",
      "Go-to-market launch planning for new offerings",
      "Sales funnel & customer follow-up audit",
      "Executive strategy reviews with Trilochan Sahis",
    ],
    outcome: "Grounded commercial decisions backed by structured digital thinking.",
    icon: "consulting",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand business goals and challenges.",
    detail:
      "We begin by examining your business model, ideal customer profile, competitive landscape, and current bottlenecks so every decision is rooted in reality.",
  },
  {
    number: "02",
    title: "Strategize",
    summary: "Build a customized growth strategy.",
    detail:
      "We map out the exact creative direction, channel mix, messaging hierarchy, and technical stack needed to capture attention and convert qualified demand.",
  },
  {
    number: "03",
    title: "Create",
    summary: "Execute creative and marketing solutions.",
    detail:
      "Our creative and engineering execution brings websites, brand systems, ad creatives, videos, and automation workflows together into one unified launch.",
  },
  {
    number: "04",
    title: "Grow",
    summary: "Optimize performance and scale results.",
    detail:
      "Using analytics, conversion tracking, and disciplined iteration, we refine campaigns, sharpen messaging, and expand what drives measurable business return.",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "aurelia-residences-web-platform",
    title: "Aurelia Residences — Architectural Web Flagship",
    clientOrScope: "Real Estate & Luxury Living Concept",
    category: "Website Design",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-web-platform",
    imageAlt:
      "Concept demo laptop showcase presenting the Aurelia Residences architectural split-screen web platform",
    shortDescription:
      "A bespoke split-screen web showcase crafted to elevate private residence discovery and direct buyer inquiries.",
    overview:
      "Designed as a studio concept demonstration for luxury architectural real estate brands seeking editorial authority and frictionless consultation booking.",
    challenge:
      "High-ticket property buyers often abandon generic real-estate listing templates that fail to convey craftsmanship, neighborhood calm, and trust.",
    solution:
      "We structured an architectural editorial layout balancing sunlit spatial imagery, disciplined serif-sans typography pairings, and a zero-friction private viewing request flow.",
    deliverables: [
      "Editorial Web Architecture",
      "Responsive Mobile Experience",
      "Interactive Residence Filtering",
      "Direct Inquiry Conversion Flow",
    ],
  },
  {
    slug: "vespera-atelier-brand-identity",
    title: "Vespera Atelier — Luxury Visual Identity & Packaging",
    clientOrScope: "Boutique Lifestyle & Retail Concept",
    category: "Branding & Identity",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-brand-identity",
    imageAlt:
      "Concept demo flatlay of dark navy stationery, gold foil monogram cards, and embossed packaging box",
    shortDescription:
      "Tactile monogram architecture, foil-embossed stationery, and comprehensive brand guidelines built for enduring recall.",
    overview:
      "A concept identity demonstration showing how cohesive typography, tactile packaging surfaces, and disciplined brand rules turn emerging brands into memorable category leaders.",
    challenge:
      "Boutique brands often launch with disconnected visuals across packaging, social posts, and client collateral—diluting perceived value.",
    solution:
      "Built a unified monogram system pairing deep navy linen textures, brushed metallic gold foil accents, and repeatable layout grids for both print and digital.",
    deliverables: [
      "Brand Identity System",
      "Foil Print & Stationery Suite",
      "Packaging Direction",
      "Comprehensive Brand Book",
    ],
  },
  {
    slug: "solstice-living-social-campaign",
    title: "Solstice Living — Editorial Social Campaign",
    clientOrScope: "Interior Design & Lifestyle Concept",
    category: "Social Media",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-social-campaign",
    imageAlt:
      "Concept demo smartphone screens displaying a cohesive editorial social media carousel campaign",
    shortDescription:
      "Cohesive multi-slide Instagram carousel storytelling and visual grid curation tailored for design-forward audiences.",
    overview:
      "A concept social campaign demonstration showcasing editorial pacing, consistent grid framing, and story-to-DM conversion hooks for design and lifestyle brands.",
    challenge:
      "Sporadic promotional posts blend into crowded feeds and struggle to establish brand voice or prompt qualified profile visits.",
    solution:
      "Developed a modular three-pillar carousel format combining architectural photography, restrained typography, and clear visual pacing across feed and stories.",
    deliverables: [
      "Content Pillar System",
      "Carousel & Story Templates",
      "Editorial Copywriting",
      "Grid Art Direction",
    ],
  },
  {
    slug: "kinetix-studio-motion-film",
    title: "Kinetix Studio — 3D Brand Film & Motion Language",
    clientOrScope: "Technology & Creative Studio Concept",
    category: "Promotional Video",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-motion-video",
    imageAlt:
      "Concept demo dark color-grading suite displaying an abstract metallic gold and royal blue 3D motion frame",
    shortDescription:
      "Cinema-grade motion direction and kinetic product storytelling built to command attention in launch reels and hero banners.",
    overview:
      "A concept motion-design demonstration highlighting crisp 3D transitions, color-graded visual polish, and adaptable vertical/widescreen cutdowns.",
    challenge:
      "Static product slides underperform in modern video-first feeds where the opening three seconds determine audience retention.",
    solution:
      "Created an atmospheric 3D metallic-and-glass visual language synchronized with tight rhythmic pacing for social ads, landing hero reels, and launch keynotes.",
    deliverables: [
      "Motion Art Direction",
      "Color Grading & Sound Pacing",
      "16:9 Flagship & 9:16 Reel Cuts",
      "Kinetic Typography System",
    ],
  },
  {
    slug: "aura-acoustics-performance-ads",
    title: "Aura Acoustics — Multi-Format Performance Ad Suite",
    clientOrScope: "Consumer Audio & E-commerce Concept",
    category: "Digital Ads",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-performance-ads",
    imageAlt:
      "Concept demo multi-format Meta and Google display advertising creative frames for wireless studio audio",
    shortDescription:
      "Conversion-focused Meta and Display ad creatives engineered across Story, Square, and Banner placements.",
    overview:
      "A concept paid-creative demonstration illustrating how strong visual hierarchy, disciplined messaging, and format-native framing lift click quality.",
    challenge:
      "Resizing one generic banner across placements leads to awkward cropping, weak visual focus, and rapid creative fatigue.",
    solution:
      "Engineered dedicated vertical, square, and horizontal creative compositions featuring crisp product lighting, clear value hooks, and unmistakable action cues.",
    deliverables: [
      "Story, Feed & Display Layouts",
      "Direct-Response Ad Copy Angles",
      "Creative Testing Matrix",
      "Platform-Native Export Suite",
    ],
  },
  {
    slug: "meridian-modular-ui-system",
    title: "Meridian Suite — Cross-Device UI/UX Design System",
    clientOrScope: "SaaS & Client Portal Concept",
    category: "UI/UX Design",
    isDemo: true,
    badgeLabel: "Concept Demo",
    imageSlug: "work-uiux-system",
    imageAlt:
      "Concept demo tablet and smartphone presenting a light and dark UI/UX design token and component system",
    shortDescription:
      "Scalable light-and-dark design tokens, interactive states, and mobile-first component architecture for web & app teams.",
    overview:
      "A concept UI/UX system demonstration built to eliminate visual drift between marketing sites, dashboards, and mobile experiences.",
    challenge:
      "Growing digital products often suffer from inconsistent button states, unclear visual hierarchy, and slow frontend handoffs.",
    solution:
      "Structured a documented component system with calibrated contrast tokens, accessible focus and interactive states, and seamless desktop-to-mobile adaptability.",
    deliverables: [
      "Design Tokens & Theme System",
      "Accessible Component States",
      "Responsive Tablet & Mobile Views",
      "Developer-Ready UI Specifications",
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare",
    title: "Healthcare & Dental Clinics",
    challenge:
      "Patients choose clinics based on local search visibility, clinical credibility, and effortless appointment booking.",
    solution:
      "We combine Local SEO, Google Business Profile optimization, trust-first clinic websites, and WhatsApp booking workflows to turn searches into booked consultations.",
    focusAreas: ["Google Business Profile", "Patient Booking UX", "Local Search Ads"],
    icon: "stethoscope",
  },
  {
    id: "restaurants",
    title: "Restaurants & Cafés",
    challenge:
      "Standing out in crowded neighborhoods requires irresistible visual storytelling, local discovery, and repeat foot-traffic campaigns.",
    solution:
      "High-retention food reels, hyper-local Meta campaigns, menu-friendly mobile sites, and Google Maps visibility drive consistent table visits and direct orders.",
    focusAreas: ["Reels & Food Motion", "Geo-Targeted Meta Ads", "Maps Optimization"],
    icon: "utensils",
  },
  {
    id: "fitness",
    title: "Fitness & Wellness",
    challenge:
      "Studios and wellness coaches need predictable trial bookings and strong community identity rather than seasonal spikes.",
    solution:
      "Transformation-centered video storytelling, lead-generation ad funnels, and automated WhatsApp trial reminders keep membership pipelines steady year-round.",
    focusAreas: ["Lead Gen Funnels", "Video Production", "WhatsApp Automation"],
    icon: "dumbbell",
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    challenge:
      "Rising acquisition costs demand distinctive branding, fast storefronts, and thumb-stopping creatives that convert cold traffic.",
    solution:
      "Elevated brand packaging, speed-optimized storefronts, and structured Meta + Google Shopping creative testing turn browsers into repeat buyers.",
    focusAreas: ["Storefront UI/UX", "Performance Creatives", "Google & Meta Ads"],
    icon: "shopping",
  },
  {
    id: "education",
    title: "Education & Coaching",
    challenge:
      "Institutes and educators must establish clear authority and guide prospective students smoothly from inquiry to enrollment.",
    solution:
      "Authority-building content ecosystems, webinar/counseling funnels, search visibility, and AI inquiry assistants help qualify and nurture student leads.",
    focusAreas: ["Enrollment Funnels", "Search & Social Ads", "AI Lead Assistants"],
    icon: "graduation",
  },
  {
    id: "real-estate",
    title: "Real Estate & Interior Design",
    challenge:
      "High-value projects require elevated presentation, architectural storytelling, and filtered buyer/homeowner inquiries.",
    solution:
      "Editorial showcase websites, curated portfolio photography/video direction, and intent-targeted lead forms attract serious clients ready for site visits.",
    focusAreas: ["Luxury Web Portals", "Qualified Lead Forms", "Visual Direction"],
    icon: "building",
  },
  {
    id: "startups",
    title: "Startups & Entrepreneurs",
    challenge:
      "Early-stage founders need credible market positioning, a polished flagship presence, and lean go-to-market validation fast.",
    solution:
      "From brand identity and launch websites to consulting and early acquisition experiments, we provide an agile, founder-friendly growth engine.",
    focusAreas: ["Brand Launch Systems", "MVP Web & UI/UX", "GTM Strategy"],
    icon: "rocket",
  },
  {
    id: "local-business",
    title: "Local Businesses",
    challenge:
      "Dependence on word-of-mouth alone leaves high-intent nearby customers finding competitors on Google and Instagram first.",
    solution:
      "Practical digital ecosystems combining Google Business dominance, clear service websites, and local social advertising build predictable neighborhood demand.",
    focusAreas: ["Local SEO & Maps", "Service Websites", "Lead Capture"],
    icon: "store",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: "01",
    title: "Customized Strategies",
    description:
      "No cookie-cutter retainers. Every engagement is structured around your industry dynamics, ticket size, and stage of growth.",
  },
  {
    index: "02",
    title: "Creative-First Approach",
    description:
      "In an era of automated sameness, refined visual craft, sharp copy, and editorial polish make your brand immediately trustworthy.",
  },
  {
    index: "03",
    title: "Transparent Communication",
    description:
      "Direct founder-level clarity, honest recommendations, and regular reporting tied to real pipeline metrics—not vanity jargon.",
  },
  {
    index: "04",
    title: "Affordable Business Solutions",
    description:
      "International-grade digital craft structured thoughtfully for ambitious local businesses, startups, and growing brands.",
  },
  {
    index: "05",
    title: "Modern Technology",
    description:
      "Performance-tuned Next.js web engineering, clean analytics instrumentation, and practical AI workflow integrations built for today.",
  },
  {
    index: "06",
    title: "Long-Term Growth Partnership",
    description:
      "We invest in compounding brand equity—systems, assets, and insights that continue creating value month after month.",
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "slot-1",
    clientName: "Client Name — Placeholder",
    businessName: "Local Business / Healthcare Partner",
    projectCategory: "Website Design & Local SEO",
    feedback:
      "Verified client feedback slot reserved for upcoming published reviews. Gandiv Media never fabricates endorsements—authentic partner testimonials will appear here as approved.",
    statusLabel: "Verified Testimonial Slot · Pending Publication",
    isPlaceholder: true,
  },
  {
    id: "slot-2",
    clientName: "Client Name — Placeholder",
    businessName: "Growing D2C & Retail Brand",
    projectCategory: "Meta Ads & Creative Direction",
    feedback:
      "Verified client feedback slot reserved for upcoming published reviews. Reach out directly via email or WhatsApp to request relevant work samples and live consultation insights.",
    statusLabel: "Verified Testimonial Slot · Pending Publication",
    isPlaceholder: true,
  },
  {
    id: "slot-3",
    clientName: "Client Name — Placeholder",
    businessName: "Startup & Founder Advisory",
    projectCategory: "Branding, Strategy & AI Automation",
    feedback:
      "Verified client feedback slot reserved for upcoming published reviews. Every project is backed by transparent milestones, direct founder alignment, and clear deliverables.",
    statusLabel: "Verified Testimonial Slot · Pending Publication",
    isPlaceholder: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "services",
    question: "What services does Gandiv Media provide?",
    answer:
      "Gandiv Media provides an integrated ecosystem of 10 core capabilities: Digital Marketing Strategy, Social Media Management, Meta Ads & Lead Generation, Google Ads, Website Design & Development, Branding & Graphic Design, Video Editing & Motion Graphics, SEO & Google Business Profile Optimization, AI Automation & AI Assistants, and Business Consulting.",
  },
  {
    id: "who-can-work",
    question: "Who can work with Gandiv Media?",
    answer:
      "We partner with ambitious local businesses, startups, entrepreneurs, service clinics, retail brands, educators, hospitality venues, and growing enterprises across India and internationally—anyone committed to building a stronger, measurable digital presence.",
  },
  {
    id: "custom-packages",
    question: "Do you offer customized marketing packages?",
    answer:
      "Yes. Rather than forcing businesses into rigid one-size-fits-all plans, we scope tailored combinations of web architecture, creative production, paid acquisition, SEO, and automation based on your current stage, priorities, and budget.",
  },
  {
    id: "business-websites",
    question: "Can you design and develop business websites?",
    answer:
      "Absolutely. We design and engineer custom, mobile-first websites with semantic HTML, fast Core Web Vitals, clean URL structures, responsive AVIF/WebP imagery, validated lead capture forms, WhatsApp integration, and search engine readiness.",
  },
  {
    id: "meta-google-ads",
    question: "Do you manage Meta and Google advertising?",
    answer:
      "Yes. We handle end-to-end Meta (Facebook & Instagram) and Google Ads management—including campaign architecture, ad creative production, landing-page alignment, conversion tracking, and continuous cost-per-lead optimization.",
  },
  {
    id: "how-to-start",
    question: "How can I start a project?",
    answer:
      "You can start immediately by submitting the project brief on our Contact page or messaging us directly on WhatsApp (+91 9064781961) or email (gandivmedia@gmail.com). We begin with a focused discovery conversation to understand your goals and recommend the clearest roadmap.",
  },
  {
    id: "measure-performance",
    question: "How do you measure marketing performance?",
    answer:
      "We focus on real business indicators rather than vanity clicks: qualified inquiry volume, cost per lead, conversion rates across landing pages, search visibility trends, and pipeline progression—supported by clean Google Analytics and ad-platform conversion tracking.",
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "why-brand-clarity-beats-random-ad-spend",
    title: "Why Brand Clarity Beats Random Ad Spend for Growing Businesses",
    category: "Digital Strategy",
    readTime: "4 min read",
    publishedLabel: "Agency Playbook",
    excerpt:
      "Before launching paid campaigns, aligning your positioning, landing experience, and visual trust signals dramatically improves inquiry quality.",
    author: "Trilochan Sahis",
    sections: [
      {
        heading: "The Hidden Leak in Most Ad Campaigns",
        body: [
          "Many growing businesses assume customer acquisition fails because of targeting settings alone. In practice, paid ads amplify whatever foundation already exists—if your website feels generic or your offer lacks clarity, higher traffic simply accelerates wasted budget.",
          "At Gandiv Media, we treat creative identity, landing architecture, and paid distribution as one connected system rather than isolated tasks.",
        ],
      },
      {
        heading: "Three Foundations to Lock In First",
        body: [
          "First, sharpen your core value proposition so a first-time visitor understands who you serve and what outcome you deliver within five seconds. Second, ensure mobile speed and clear visual hierarchy on your destination page. Third, pair social proof and direct action channels—like WhatsApp or concise consultation forms—right where buyer intent peaks.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-and-google-business-blueprint",
    title: "Local Visibility Blueprint: Winning High-Intent Searches with SEO & GBP",
    category: "SEO & Local Growth",
    readTime: "5 min read",
    publishedLabel: "Growth Guide",
    excerpt:
      "How clinics, restaurants, and regional service brands capture nearby buyers actively searching for trusted solutions.",
    author: "Gandiv Media Strategy Desk",
    sections: [
      {
        heading: "Capture Intent at the Moment of Need",
        body: [
          "Unlike interruptive social feeds, local search captures buyers who already recognize their problem and want an immediate, trustworthy provider nearby.",
          "Optimizing your Google Business Profile categories, consistent service descriptions, genuine customer review velocity, and dedicated local service web pages creates compounding visibility over time.",
        ],
      },
      {
        heading: "Technical Cleanliness Still Matters",
        body: [
          "Search engines reward clarity. Clean semantic headings, descriptive metadata, structured sitemaps, and fast-loading mobile pages ensure both users and crawlers navigate your digital flagship effortlessly.",
        ],
      },
    ],
  },
  {
    slug: "conversion-architecture-for-service-websites",
    title: "Designing Service Websites That Convert Like Flagship Studios",
    category: "Web & UI/UX",
    readTime: "4 min read",
    publishedLabel: "Design Engineering",
    excerpt:
      "Balancing editorial whitespace, persuasive copy hierarchy, and low-friction inquiry pathways across desktop and mobile.",
    author: "Trilochan Sahis",
    sections: [
      {
        heading: "Trust Is Visual Before It Is Verbal",
        body: [
          "Visitors evaluate credibility visually in milliseconds. Controlled typography, balanced contrast, purposeful imagery, and clutter-free navigation communicate competence before a prospect reads your first case study.",
        ],
      },
      {
        heading: "Frictionless Next Steps",
        body: [
          "Every key section should make the next step unmistakable—whether booking a discovery consultation through a clean, accessible form or starting a direct WhatsApp thread without digging through complex menus.",
        ],
      },
    ],
  },
  {
    slug: "practical-ai-assistants-for-lean-teams",
    title: "Practical AI Automation: Faster Lead Response Without Losing Human Touch",
    category: "AI & Technology",
    readTime: "4 min read",
    publishedLabel: "Modern Systems",
    excerpt:
      "Where intelligent workflows and conversational assistants genuinely save founder time and protect inquiry conversion.",
    author: "Gandiv Media Technology Lab",
    sections: [
      {
        heading: "Speed to Lead Without Robotic Spam",
        body: [
          "When prospects inquire outside business hours, delays often mean lost deals. Thoughtfully configured AI assistants can answer common service questions, collect essential project context, and route urgent leads neatly to your team.",
        ],
      },
      {
        heading: "Keep Humans on High-Value Conversations",
        body: [
          "The goal of automation isn't replacing relationships—it's removing repetitive scheduling and intake friction so founders and sales leads focus on strategic conversations.",
        ],
      },
    ],
  },
];
