import { VALUE_PROPOSITIONS } from "@/data/site-data";
import { ValuePropIcon } from "@/components/ServiceIcon";
import styles from "./TrustSection.module.css";

export function TrustSection() {
  return (
    <section
      className={styles.trustSection}
      aria-labelledby="trust-heading"
    >
      <div className="container">
        <div className={styles.bannerCard} data-reveal="scroll">
          <div className={styles.bannerHeader}>
            <p className={styles.bannerEyebrow}>Trust &amp; Value</p>
            <h2 id="trust-heading" className={styles.bannerTitle}>
              YOUR VISION. OUR DIGITAL EXPERTISE.
            </h2>
          </div>

          <ul className={styles.valueRow} role="list">
            {VALUE_PROPOSITIONS.map((item) => (
              <li key={item.id} className={styles.valueItem}>
                <span className={styles.iconCircle}>
                  <ValuePropIcon icon={item.icon} />
                </span>
                <div className={styles.itemBody}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDesc}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
