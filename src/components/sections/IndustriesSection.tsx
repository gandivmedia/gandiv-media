import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/site-data";
import { IndustryIcon } from "@/components/ServiceIcon";
import styles from "./IndustriesSection.module.css";

export function IndustriesSection() {
  return (
    <section
      className={`section surface-canvas ${styles.industriesSection}`}
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Industries We Serve</p>
            <h2 id="industries-heading" className="section-heading">
              WE UNDERSTAND YOUR INDUSTRY.
            </h2>
          </div>
          <div className={styles.headerAction}>
            <p className="section-lead">
              Different business models face different acquisition friction. We
              tailor brand clarity, ad channels, and conversion systems to fit
              how your customers actually evaluate and buy.
            </p>
            <Link href="/industries" className="btn btn-outline-dark">
              <span>Explore Industry Playbooks</span>
              <ArrowRight size={17} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul className={styles.industriesGrid} role="list">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.id}
              className={`card-surface ${styles.industryCard}`}
              data-reveal="scroll"
            >
              <div className={styles.cardHeader}>
                <span className={styles.iconCircle}>
                  <IndustryIcon icon={industry.icon} />
                </span>
                <h3 className={styles.industryTitle}>{industry.title}</h3>
              </div>

              <div className={styles.detailBlock}>
                <p className={styles.blockLabel}>Challenge</p>
                <p className={styles.blockCopy}>{industry.challenge}</p>
              </div>

              <div className={styles.detailBlock}>
                <p className={styles.blockLabelGold}>Gandiv Media Solution</p>
                <p className={styles.blockCopy}>{industry.solution}</p>
              </div>

              <ul className={styles.focusList} role="list" aria-label={`${industry.title} focus areas`}>
                {industry.focusAreas.map((area) => (
                  <li key={area} className={styles.focusChip}>
                    {area}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
