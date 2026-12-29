import type { Metadata } from "next";
import { ViewTransition } from "react";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Digital marketing and technology solutions for Healthcare & Dental Clinics, Restaurants & Cafés, Fitness, Retail & E-commerce, Education, Real Estate, Startups, and Local Businesses.",
};

export default function IndustriesPage() {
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
      <section className={styles.pageHero} aria-labelledby="industries-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Sector Expertise</p>
            <h1 id="industries-page-heading" className={styles.heroTitle}>
              WE UNDERSTAND YOUR INDUSTRY.
            </h1>
            <p className={styles.heroLead}>
              From clinical appointment booking to retail conversion funnels, we
              adapt strategy, creative production, and automation to the realities
              of your sector.
            </p>
          </div>
        </div>
      </section>

      <IndustriesSection />
      <ProcessSection />
      <FinalCtaSection />
    </ViewTransition>
  );
}
