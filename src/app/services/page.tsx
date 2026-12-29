import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/site-data";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Gandiv Media's 10 integrated services: Digital Marketing Strategy, Social Media, Meta & Google Ads, Website Design, Branding, Video, SEO, AI Automation, and Business Consulting.",
};

export default function ServicesPage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <section className={styles.pageHero} aria-labelledby="services-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Full-Stack Capabilities</p>
            <h1 id="services-page-heading" className={styles.heroTitle}>
              EVERYTHING YOUR BRAND NEEDS TO GROW.
            </h1>
            <p className={styles.heroLead}>
              Each capability works individually or as part of a connected digital
              growth system tailored to your business stage.
            </p>
          </div>
        </div>
      </section>

      <section className="section surface-alabaster surface-light">
        <div className="container">
          <ol className={styles.servicesDetailList}>
            {SERVICES.map((service) => (
              <li
                key={service.slug}
                id={service.slug}
                className={styles.serviceDetailCard}
              >
                <div className={styles.serviceMetaCol}>
                  <div className={styles.serviceTopBadgeRow}>
                    <span className={styles.serviceIconDark}>
                      <ServiceIcon icon={service.icon} />
                    </span>
                    <span className={styles.serviceIndex}>{service.index}</span>
                  </div>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                  <p className={styles.serviceCopy}>{service.fullDescription}</p>
                  <p className={styles.outcomeNote}>{service.outcome}</p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.slug)}`}
                    className="btn btn-navy"
                  >
                    <span>Start With {service.title}</span>
                    <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>

                <div className={styles.deliverablesBox}>
                  <h3 className={styles.deliverablesHeading}>Key Deliverables</h3>
                  <ul className={styles.deliverablesList} role="list">
                    {service.deliverables.map((item) => (
                      <li key={item} className={styles.deliverableRow}>
                        <Check
                          size={17}
                          strokeWidth={2.2}
                          className={styles.checkIcon}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCtaSection />
    </ViewTransition>
  );
}
