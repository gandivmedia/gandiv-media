import Link from "next/link";
import { ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section
      className={`section surface-canvas ${styles.aboutSection}`}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.aboutGrid}`}>
        <div className={styles.visualCol} data-reveal="scroll">
          <div className={styles.mediaShowcase}>
            {/* Official Founder Portrait Card */}
            <figure className={styles.founderPortraitCard}>
              <div className={styles.portraitFrame}>
                <ResponsivePicture
                  slug="founder-trilochan-sahis"
                  alt="Trilochan Sahis, Founder of Gandiv Media"
                  width={1200}
                  height={1500}
                  sizes="(max-width: 768px) 100vw, 28vw"
                  eager
                  className={styles.portraitImg}
                />
              </div>
              <figcaption className={styles.portraitCaption}>
                <p className={styles.founderRole}>Founder &amp; Lead Strategist</p>
                <h3 className={styles.founderName}>{BRAND_CONFIG.founder}</h3>
              </figcaption>
            </figure>

            {/* Studio Workspace & Founder Bio Stack */}
            <div className={styles.studioStack}>
              <div className={styles.workspaceFrame}>
                <ResponsivePicture
                  slug="studio-workspace"
                  alt="Gandiv Media studio workspace featuring architectural walnut desk, design system monitor, navy brand book, and warm brass studio lighting"
                  width={1152}
                  height={864}
                  sizes="(max-width: 768px) 100vw, 26vw"
                  eager
                  className={styles.workspaceImg}
                />
              </div>

              <aside className={styles.founderBioCard} aria-label="About the founder">
                <p className={styles.bioEyebrow}>About Founder</p>
                <p className={styles.founderNote}>
                  {BRAND_CONFIG.founder} founded {BRAND_CONFIG.name} to give
                  ambitious local businesses, startups, and growing brands direct
                  strategic alignment—uniting high-craft creative execution with
                  performance marketing and practical technology.
                </p>
              </aside>
            </div>
          </div>
        </div>

        <div className={styles.copyCol} data-reveal="scroll">
          <p className="eyebrow">About Gandiv Media</p>
          <h2 id="about-heading" className={`section-heading ${styles.heading}`}>
            MORE THAN AN AGENCY. YOUR GROWTH PARTNER.
          </h2>
          <p className={styles.lead}>
            Gandiv Media is a result-driven digital marketing and creative agency
            focused on helping businesses build powerful digital identities,
            connect with their audiences and achieve sustainable growth.
          </p>

          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyItem}>
              <Compass size={20} strokeWidth={1.7} className={styles.itemIcon} aria-hidden="true" />
              <div>
                <h3 className={styles.itemTitle}>Divine Focus</h3>
                <p className={styles.itemText}>
                  Inspired by clarity of aim—eliminating scattered marketing
                  noise so brand messaging, creative assets, and ad spend point
                  toward real commercial outcomes.
                </p>
              </div>
            </div>

            <div className={styles.philosophyItem}>
              <ShieldCheck size={20} strokeWidth={1.7} className={styles.itemIcon} aria-hidden="true" />
              <div>
                <h3 className={styles.itemTitle}>Digital Power</h3>
                <p className={styles.itemText}>
                  Combining international design craftsmanship with conversion
                  engineering, SEO foundations, and AI-enabled responsiveness for
                  modern markets.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.ctaWrap}>
            <Link href="/about" className="btn btn-primary">
              <span>Discover Our Story</span>
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
