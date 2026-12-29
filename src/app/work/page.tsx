import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Gandiv Media's portfolio showcase and clearly labeled Concept Demonstrations across web design, branding, social campaigns, video, digital ads, and UI/UX.",
};

export default function WorkPage() {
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
      <section className={styles.pageHero} aria-labelledby="work-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Portfolio &amp; Concept Demos</p>
            <h1 id="work-page-heading" className={styles.heroTitle}>
              CREATIVITY THAT BUILDS BRANDS.
            </h1>
            <p className={styles.heroLead}>
              Browse our curated studio showcases across websites, visual identity,
              social storytelling, motion graphics, performance creative, and UI/UX
              systems.
            </p>
          </div>
        </div>
      </section>

      <PortfolioSection showAllLink={false} />
      <FinalCtaSection />
    </ViewTransition>
  );
}
