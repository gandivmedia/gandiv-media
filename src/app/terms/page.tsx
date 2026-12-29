import type { Metadata } from "next";
import { ViewTransition } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of gandivmedia.com and creative/marketing service engagements with Gandiv Media.",
};

export default function TermsPage() {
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
      <section className={styles.pageHero} aria-labelledby="terms-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Legal Documentation</p>
            <h1 id="terms-heading" className={styles.heroTitle}>
              TERMS &amp; CONDITIONS
            </h1>
            <p className={styles.heroLead}>
              Effective Date: December 29, 2026 · {BRAND_CONFIG.name} (
              {BRAND_CONFIG.domain})
            </p>
          </div>
        </div>
      </section>

      <section className="section surface-white surface-light">
        <div className="container">
          <div className={styles.legalArticle}>
            <div className={styles.legalBlock}>
              <h2>1. Website Scope &amp; Showcase Materials</h2>
              <p>
                Materials presented on {BRAND_CONFIG.domain} are provided for
                agency information and consultation purposes. Showcase items
                explicitly marked &ldquo;Concept Demo&rdquo; illustrate creative,
                branding, and technical capabilities rather than historical client
                claims.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2>2. Client Engagements &amp; Deliverables</h2>
              <p>
                All marketing campaigns, website builds, branding packages, and
                automation integrations are governed by mutually agreed project
                proposals detailing scope, timelines, fees, and intellectual
                property ownership.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2>3. Intellectual Property</h2>
              <p>
                All original brand marks, copy, architectural visuals, and source
                code on this site belong to {BRAND_CONFIG.name} unless otherwise
                credited.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2>4. Questions</h2>
              <p>
                For contractual or legal inquiries, please contact{" "}
                <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ViewTransition>
  );
}
