import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import { Globe, Mail, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { ContactForm } from "@/components/ContactForm";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a digital marketing, website development, branding, or AI automation project with Gandiv Media. Email gandivmedia@gmail.com or connect on WhatsApp.",
};

export default function ContactPage() {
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
      <section className={styles.pageHero} aria-labelledby="contact-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Start Your Project</p>
            <h1 id="contact-page-heading" className={styles.heroTitle}>
              LET&apos;S BUILD SOMETHING EXTRAORDINARY.
            </h1>
            <p className={styles.heroLead}>
              Share your business goals below or start a direct WhatsApp
              conversation with {BRAND_CONFIG.founder} and the Gandiv Media team.
            </p>
          </div>
        </div>
      </section>

      <section className="section surface-white surface-light">
        <div className={`container ${styles.contactLayout}`}>
          <aside className={styles.contactInfoCol} aria-label="Direct contact channels">
            <div className={styles.contactCard}>
              <p className={styles.contactCardLabel}>
                <MessageCircle
                  size={14}
                  aria-hidden="true"
                  style={{ display: "inline", verticalAlign: "-2px", marginInlineEnd: "6px" }}
                />
                WhatsApp Direct
              </p>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactCardValue}
              >
                {BRAND_CONFIG.whatsappDisplay}
              </a>
              <p className={styles.contactCardNote}>
                Fastest channel for project discovery calls and quick scope questions.
              </p>
            </div>

            <div className={styles.contactCard}>
              <p className={styles.contactCardLabel}>
                <Mail
                  size={14}
                  aria-hidden="true"
                  style={{ display: "inline", verticalAlign: "-2px", marginInlineEnd: "6px" }}
                />
                Email
              </p>
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className={styles.contactCardValue}
              >
                {BRAND_CONFIG.email}
              </a>
              <p className={styles.contactCardNote}>
                Ideal for RFPs, brand briefs, and partnership proposals.
              </p>
            </div>

            <div className={styles.contactCard}>
              <p className={styles.contactCardLabel}>
                <Globe
                  size={14}
                  aria-hidden="true"
                  style={{ display: "inline", verticalAlign: "-2px", marginInlineEnd: "6px" }}
                />
                Official Domain
              </p>
              <a
                href={BRAND_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactCardValue}
              >
                {BRAND_CONFIG.domain}
              </a>
              <p className={styles.contactCardNote}>
                {BRAND_CONFIG.tagline} — Founded by {BRAND_CONFIG.founder}.
              </p>
            </div>
          </aside>

          <Suspense
            fallback={
              <div className={styles.contactCard}>
                <p>Loading project inquiry form...</p>
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </ViewTransition>
  );
}
