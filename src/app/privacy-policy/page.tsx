import type { Metadata } from "next";
import { ViewTransition } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Gandiv Media (gandivmedia.com) covering inquiry data collection, analytics readiness, and contact rights.",
};

export default function PrivacyPolicyPage() {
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
      <section className={styles.pageHero} aria-labelledby="privacy-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Legal Documentation</p>
            <h1 id="privacy-heading" className={styles.heroTitle}>
              PRIVACY POLICY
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
              <h2>1. Information We Collect</h2>
              <p>
                When you submit an inquiry form, email{" "}
                <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>,
                or message us on WhatsApp ({BRAND_CONFIG.whatsappDisplay}), we
                collect only the contact and project details you voluntarily
                provide—such as your name, email address, phone number, business
                name, and project brief.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2>2. How We Use Information</h2>
              <ul>
                <li>To respond to project consultations and service inquiries.</li>
                <li>
                  To prepare customized digital marketing, design, or development
                  proposals.
                </li>
                <li>
                  To improve website usability and diagnose technical performance
                  when analytics is enabled.
                </li>
              </ul>
            </div>

            <div className={styles.legalBlock}>
              <h2>3. Third-Party Services &amp; Analytics</h2>
              <p>
                {BRAND_CONFIG.name} does not sell or rent visitor contact
                information. External links such as WhatsApp direct messaging are
                governed by their respective platform privacy terms once opened.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2>4. Data Requests &amp; Contact</h2>
              <p>
                To request correction or deletion of inquiry records, email{" "}
                <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ViewTransition>
  );
}
