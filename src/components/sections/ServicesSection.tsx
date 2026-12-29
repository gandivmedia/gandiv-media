import Link from "next/link";
import { ArrowRight, Check, Globe, Megaphone, Palette, TrendingUp } from "lucide-react";
import { SERVICES } from "@/data/site-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { ServiceIcon } from "@/components/ServiceIcon";
import styles from "./ServicesSection.module.css";

const FEATURED_PILLARS = [
  {
    id: "pillar-web",
    title: "WEB DEVELOPMENT",
    icon: Globe,
    theme: "blue",
    summary:
      "We build fast, conversion-focused websites and digital experiences tailored to your business.",
    bullets: [
      "Business Flagship Websites",
      "E-commerce & Landing Funnels",
      "UI/UX Design Systems",
      "SEO & Core Web Vitals",
      "Clean Scalable Architecture",
    ],
    visualType: "laptop" as const,
  },
  {
    id: "pillar-marketing",
    title: "DIGITAL MARKETING",
    icon: Megaphone,
    theme: "gold",
    summary:
      "Strategic multi-channel marketing that attracts qualified demand and builds lasting trust.",
    bullets: [
      "Digital Marketing Strategy",
      "Meta Ads & Lead Generation",
      "Google Search & Display Ads",
      "Social Media Management",
      "SEO & Google Business Profile",
    ],
    visualType: "phone" as const,
  },
  {
    id: "pillar-branding",
    title: "BRANDING & MEDIA",
    icon: Palette,
    theme: "navy",
    summary:
      "Distinctive visual identities, packaging, and motion storytelling that stand out instantly.",
    bullets: [
      "Brand Identity Systems",
      "Graphic & Print Design",
      "Video Editing & Reels",
      "Motion Graphics & Explainers",
      "Campaign Key Visuals",
    ],
    visualType: "brand" as const,
  },
  {
    id: "pillar-growth",
    title: "GROWTH & AI SYSTEMS",
    icon: TrendingUp,
    theme: "electric",
    summary:
      "Modern AI assistants and founder advisory engineered to scale inquiries and operations.",
    bullets: [
      "AI Automation Workflows",
      "Custom AI Chat Assistants",
      "WhatsApp & CRM Lead Routing",
      "Business & Offer Consulting",
      "Analytics & Conversion Audits",
    ],
    visualType: "bars" as const,
  },
];

export function ServicesSection() {
  return (
    <section
      className={`section surface-canvas ${styles.servicesSection}`}
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-header-center">
          <p className="eyebrow">What We Do</p>
          <h2 id="services-heading" className="section-heading">
            EVERYTHING YOUR BRAND NEEDS TO GROW.
          </h2>
          <p className="section-lead">
            Four integrated pillars spanning 10 specialized digital services—built
            to work together seamlessly.
          </p>
        </div>

        {/* 4 Illustrated SaaS Pillar Cards Matching Reference UI/UX */}
        <ul className={styles.pillarGrid} role="list">
          {FEATURED_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <li
                key={pillar.id}
                className={`card-surface ${styles.pillarCard}`}
                data-reveal="scroll"
              >
                <div className={styles.pillarTop}>
                  <span className={`${styles.pillarBadge} ${styles[`badge_${pillar.theme}`]}`}>
                    <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                </div>

                <p className={styles.pillarDesc}>{pillar.summary}</p>

                <ul className={styles.checkList} role="list">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className={styles.checkItem}>
                      <Check size={14} strokeWidth={2.4} className={styles.checkGlyph} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Anchored Mini Studio Visual per Pillar */}
                <div className={styles.pillarVisual}>
                  {pillar.visualType === "laptop" ? (
                    <div className={styles.miniShowcaseFrame}>
                      <ResponsivePicture
                        slug="work-web-platform"
                        alt="Website design and development showcase preview"
                        width={640}
                        height={480}
                        sizes="(max-width: 768px) 90vw, 280px"
                        eager
                        className={styles.miniImg}
                      />
                    </div>
                  ) : null}

                  {pillar.visualType === "phone" ? (
                    <div className={styles.miniShowcaseFrame}>
                      <ResponsivePicture
                        slug="work-performance-ads"
                        alt="Digital marketing and paid advertising showcase preview"
                        width={640}
                        height={480}
                        sizes="(max-width: 768px) 90vw, 280px"
                        eager
                        className={styles.miniImg}
                      />
                    </div>
                  ) : null}

                  {pillar.visualType === "brand" ? (
                    <div className={styles.miniShowcaseFrame}>
                      <ResponsivePicture
                        slug="work-brand-identity"
                        alt="Branding and identity stationery showcase preview"
                        width={640}
                        height={480}
                        sizes="(max-width: 768px) 90vw, 280px"
                        eager
                        className={styles.miniImg}
                      />
                    </div>
                  ) : null}

                  {pillar.visualType === "bars" ? (
                    <div className={styles.barsIllustration} aria-hidden="true">
                      <svg viewBox="0 0 260 150" fill="none" className={styles.barsSvg}>
                        <defs>
                          <linearGradient id="gmBar1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#4263EB" />
                            <stop offset="100%" stopColor="#101B3D" />
                          </linearGradient>
                          <linearGradient id="gmBarGold" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F5DE9B" />
                            <stop offset="100%" stopColor="#D4AF37" />
                          </linearGradient>
                        </defs>
                        <rect x="26" y="102" width="26" height="36" rx="5" fill="url(#gmBar1)" opacity="0.65" />
                        <rect x="64" y="84" width="26" height="54" rx="5" fill="url(#gmBar1)" opacity="0.78" />
                        <rect x="102" y="66" width="26" height="72" rx="5" fill="url(#gmBar1)" opacity="0.9" />
                        <rect x="140" y="48" width="26" height="90" rx="5" fill="url(#gmBar1)" />
                        <rect x="178" y="24" width="30" height="114" rx="6" fill="url(#gmBarGold)" />
                        <path
                          d="M24 96 L80 72 L134 50 L216 14"
                          stroke="#D4AF37"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M202 12 L219 13 L212 28"
                          stroke="#D4AF37"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>

        {/* Complete 10-Service Catalog Strip */}
        <div className={styles.catalogWrap}>
          <div className={styles.catalogHeader}>
            <h3 className={styles.catalogTitle}>All 10 Specialized Capabilities</h3>
            <Link href="/services" className="action-link">
              <span>Explore Detailed Deliverables</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <ul className={styles.catalogGrid} role="list">
            {SERVICES.map((service) => (
              <li key={service.slug} className={styles.catalogItem} data-reveal="scroll">
                <div className={styles.catalogTop}>
                  <span className={styles.catalogIcon}>
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className={styles.catalogNum}>{service.index}</span>
                </div>
                <h4 className={styles.catalogName}>{service.title}</h4>
                <p className={styles.catalogDesc}>{service.shortDescription}</p>
                <Link
                  href={`/services#${service.slug}`}
                  className={`action-link ${styles.catalogLink}`}
                >
                  <span>Learn More</span>
                  <ArrowRight size={14} strokeWidth={2.1} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
