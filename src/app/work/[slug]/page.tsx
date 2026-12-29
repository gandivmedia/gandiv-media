import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/site-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import styles from "@/app/subpages.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} (${project.badgeLabel})`,
    description: project.shortDescription,
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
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
      <section className={styles.pageHero} aria-labelledby="project-detail-heading">
        <div className="container">
          <Link
            href="/work"
            transitionTypes={["nav-back"]}
            className={styles.breadcrumbLink}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>

          <div className={styles.heroInner}>
            <p className="eyebrow">
              {project.category} · {project.badgeLabel}
            </p>
            <h1 id="project-detail-heading" className={styles.heroTitle}>
              {project.title}
            </h1>
            <p className={styles.heroLead}>{project.overview}</p>
          </div>

          <ViewTransition
            name={`work-${project.slug}`}
            share="morph"
            default="none"
          >
            <div className={styles.caseStudyHeroFrame}>
              <ResponsivePicture
                slug={project.imageSlug}
                alt={project.imageAlt}
                width={1152}
                height={864}
                sizes="(max-width: 960px) 100vw, 85vw"
                priority
                className={styles.caseStudyImg}
              />
            </div>
          </ViewTransition>
        </div>
      </section>

      <section className="section surface-white surface-light">
        <div className={`container ${styles.caseGrid}`}>
          <div className={styles.caseProse}>
            <div className={styles.caseBlock}>
              <h2 className={styles.caseBlockTitle}>Context &amp; Challenge</h2>
              <p className={styles.caseBlockText}>{project.challenge}</p>
            </div>

            <div className={styles.caseBlock}>
              <h2 className={styles.caseBlockTitle}>Creative &amp; Technical Solution</h2>
              <p className={styles.caseBlockText}>{project.solution}</p>
            </div>
          </div>

          <aside className={styles.caseSidebar} aria-label="Project specifications">
            <div>
              <p className={styles.contactCardLabel}>Project Classification</p>
              <p className={styles.contactCardValue}>{project.badgeLabel}</p>
              <p className={styles.contactCardNote}>{project.clientOrScope}</p>
            </div>

            <div>
              <h3 className={styles.deliverablesHeading}>Included Scope</h3>
              <ul className={styles.deliverablesList} role="list">
                {project.deliverables.map((item) => (
                  <li key={item} className={styles.deliverableRow}>
                    <Check
                      size={16}
                      strokeWidth={2.2}
                      className={styles.checkIcon}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/contact" className="btn btn-navy">
              <span>Request Something Similar</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <FinalCtaSection />
    </ViewTransition>
  );
}
