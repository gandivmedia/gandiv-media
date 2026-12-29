import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/site-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import styles from "./WhyChooseSection.module.css";

export function WhyChooseSection() {
  return (
    <section
      className={`section surface-white surface-light ${styles.whySection}`}
      aria-labelledby="why-heading"
    >
      <div className={`container ${styles.splitLayout}`}>
        <div className={styles.leftCol}>
          <p className="eyebrow">Why Choose Gandiv Media</p>
          <h2 id="why-heading" className={`section-heading ${styles.heading}`}>
            BUILT AROUND YOUR BUSINESS GOALS.
          </h2>
          <p className={`section-lead ${styles.lead}`}>
            We pair boutique creative rigor with transparent commercial
            accountability—structured for sustainable growth rather than short-lived
            vanity spikes.
          </p>

          <ol className={styles.pillarList}>
            {WHY_CHOOSE_ITEMS.map((item) => (
              <li key={item.index} className={styles.pillarItem} data-reveal="scroll">
                <span className={styles.pillarNum}>{item.index}</span>
                <div className={styles.pillarBody}>
                  <h3 className={styles.pillarTitle}>{item.title}</h3>
                  <p className={styles.pillarDesc}>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.actionWrap}>
            <Link href="/contact" className="btn btn-primary">
              <span>Discuss Your Roadmap</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.stickyPlinth} data-reveal="scroll">
            <div className={styles.sculptureFrame}>
              <ResponsivePicture
                slug="strategy-sculpture"
                alt="Abstract 3D architectural sculpture of interlocking royal navy glass monoliths and brushed metallic gold rings"
                width={1152}
                height={864}
                sizes="(max-width: 960px) 100vw, 44vw"
                eager
                className={styles.sculptureImg}
              />
            </div>
            <div className={styles.plinthCaption}>
              <p className={styles.captionKicker}>Operating Ethos</p>
              <p className={styles.captionBody}>
                Strategic focus, refined design craft, and modern engineering—aligned
                to one clear mandate: turning attention into lasting business value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
