import type { Metadata } from "next";
import { ViewTransition } from "react";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { BRAND_CONFIG } from "@/config/brand";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover Gandiv Media, founded by Trilochan Sahis. Divine Focus. Digital Power — uniting creative strategy, visual craftsmanship, and modern technology.",
};

export default function AboutPage() {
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
      <section className={styles.pageHero} aria-labelledby="about-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">{BRAND_CONFIG.tagline}</p>
            <h1 id="about-page-heading" className={styles.heroTitle}>
              BUILT TO HELP AMBITIOUS BRANDS COMMAND DIGITAL TRUST.
            </h1>
            <p className={styles.heroLead}>
              Founded by {BRAND_CONFIG.founder}, Gandiv Media exists to replace
              fragmented freelance handoffs and generic marketing templates with
              cohesive strategy, standout creative craft, and reliable engineering.
            </p>
          </div>
        </div>
      </section>

      <AboutSection />
      <WhyChooseSection />
      <ProcessSection />
      <FinalCtaSection />
    </ViewTransition>
  );
}
