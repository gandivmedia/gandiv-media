import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/site-data";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Strategic notes, digital growth playbooks, SEO blueprints, and modern AI workflow insights from Gandiv Media.",
};

export default function InsightsPage() {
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
      <section className={styles.pageHero} aria-labelledby="insights-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <p className="eyebrow">Agency Insights</p>
            <h1 id="insights-page-heading" className={styles.heroTitle}>
              PERSPECTIVES ON BRAND, GROWTH &amp; DIGITAL CRAFT.
            </h1>
            <p className={styles.heroLead}>
              Practical thinking on positioning, conversion-focused web design,
              local search, paid media discipline, and practical AI systems.
            </p>
          </div>
        </div>
      </section>

      <section className="section surface-alabaster surface-light">
        <div className="container">
          <ul className={styles.insightsGrid} role="list">
            {INSIGHT_ARTICLES.map((article) => (
              <li key={article.slug} className={styles.insightCard}>
                <div className={styles.insightMeta}>
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                  <span>{article.publishedLabel}</span>
                </div>
                <h2 className={styles.insightTitle}>{article.title}</h2>
                <p className={styles.insightExcerpt}>{article.excerpt}</p>
                <Link
                  href={`/insights/${article.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="action-link"
                >
                  <span>Read Article</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCtaSection />
    </ViewTransition>
  );
}
