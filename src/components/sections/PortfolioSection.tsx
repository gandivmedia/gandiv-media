"use client";

import Link from "next/link";
import { ViewTransition, useState } from "react";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/site-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import styles from "./PortfolioSection.module.css";

const CATEGORIES = [
  "All",
  "Website Design",
  "Branding & Identity",
  "Social Media",
  "Promotional Video",
  "Digital Ads",
  "UI/UX Design",
] as const;

export function PortfolioSection({ showAllLink = true }: { showAllLink?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleProjects =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="our-work"
      className={`section surface-white ${styles.portfolioSection}`}
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        {/* Reference Header: Title on Left + Filter Pills on Right */}
        <div className={styles.headerRow}>
          <div>
            <p className="eyebrow">Our Work</p>
            <h2 id="portfolio-heading" className="section-heading">
              CREATIVITY THAT BUILDS BRANDS.
            </h2>
          </div>

          <div className={styles.filterBar} role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`${styles.filterBtn} ${active ? styles.filterActive : ""}`}
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Demo Labeling Notice */}
        <div className={styles.demoNotice} role="note">
          <Info size={17} strokeWidth={1.9} className={styles.noticeIcon} aria-hidden="true" />
          <p>
            <strong>Studio Showcase Transparency:</strong> Projects marked{" "}
            <span className={styles.inlineBadge}>Concept Demo</span> demonstrate
            Gandiv Media&apos;s capabilities across web design, identity, social,
            video, ads, and UI/UX until verified client launches are published.
          </p>
        </div>

        <ul className={styles.projectGrid} role="list">
          {visibleProjects.map((project) => (
            <li key={project.slug} className={styles.projectItem} data-reveal="scroll">
              <article className={`card-surface ${styles.projectCard}`}>
                <Link
                  href={`/work/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  className={styles.thumbLink}
                >
                  <ViewTransition
                    name={`work-${project.slug}`}
                    share="morph"
                    default="none"
                  >
                    <div className={styles.thumbFrame}>
                      <ResponsivePicture
                        slug={project.imageSlug}
                        alt={project.imageAlt}
                        width={1152}
                        height={864}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        eager
                        className={styles.thumbImg}
                      />
                      {project.isDemo ? (
                        <span className={styles.demoBadge}>{project.badgeLabel}</span>
                      ) : null}
                    </div>
                  </ViewTransition>
                </Link>

                <div className={styles.cardBody}>
                  <p className={styles.clientScope}>{project.clientOrScope}</p>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.shortDescription}</p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.categoryTag}>{project.category}</span>
                  <Link
                    href={`/work/${project.slug}`}
                    transitionTypes={["nav-forward"]}
                    className={`action-link ${styles.viewProjectLink}`}
                  >
                    <span>View Project</span>
                    <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {showAllLink ? (
          <div className={styles.footerAction}>
            <Link href="/work" className="btn btn-outline-dark">
              <span>Explore Complete Portfolio Showcase</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
