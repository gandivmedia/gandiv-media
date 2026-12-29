import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/site-data";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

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
      <section className={styles.pageHero} aria-labelledby="article-heading">
        <div className="container">
          <Link
            href="/insights"
            transitionTypes={["nav-back"]}
            className={styles.breadcrumbLink}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className={styles.heroInner}>
            <p className="eyebrow">
              {article.category} · {article.readTime}
            </p>
            <h1 id="article-heading" className={styles.heroTitle}>
              {article.title}
            </h1>
            <p className={styles.heroLead}>
              By {article.author} · {article.publishedLabel}
            </p>
          </div>
        </div>
      </section>

      <section className="section surface-white surface-light">
        <div className="container">
          <article className={styles.articleBody}>
            <p className="section-lead">{article.excerpt}</p>
            {article.sections.map((sec) => (
              <div key={sec.heading} className={styles.articleSection}>
                <h2 className={styles.articleHeading}>{sec.heading}</h2>
                {sec.body.map((para, idx) => (
                  <p key={idx} className={styles.articlePara}>
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>

      <FinalCtaSection />
    </ViewTransition>
  );
}
