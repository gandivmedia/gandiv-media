import { BRAND_CONFIG } from "@/config/brand";
import styles from "./BrandLogo.module.css";

interface BrandLogoProps {
  variant?: "adaptive" | "dark" | "light";
  showTagline?: boolean;
  size?: "header" | "footer";
}

export function BrandLogo({
  variant = "adaptive",
  showTagline = false,
  size = "header",
}: BrandLogoProps) {
  const logoSrc =
    variant === "light" && BRAND_CONFIG.logo.lightSrc
      ? BRAND_CONFIG.logo.lightSrc
      : BRAND_CONFIG.logo.src;

  if (logoSrc) {
    const imgSrc = BRAND_CONFIG.logo.fallbackSrc ?? logoSrc;
    return (
      <span
        className={`${styles.logoWrapper} ${styles[variant]} ${styles[size]}`}
        data-logo-slot="official-gandiv-logo"
      >
        <picture className={styles.officialPicture}>
          {logoSrc.endsWith(".webp") ? (
            <source srcSet={logoSrc} type="image/webp" />
          ) : null}
          <img
            src={imgSrc}
            alt={BRAND_CONFIG.logo.alt}
            width={BRAND_CONFIG.logo.width}
            height={BRAND_CONFIG.logo.height}
            decoding="sync"
            loading="eager"
            fetchPriority="high"
            className={styles.officialImg}
          />
        </picture>
      </span>
    );
  }

  return (
    <span
      className={`${styles.logoLockup} ${styles[variant]} ${styles[size]}`}
      data-logo-slot="official-gandiv-logo-pending"
    >
      <span className={styles.assetSlot} aria-hidden="true">
        <span className={styles.slotCorner} />
        <span className={styles.slotLabel}>GM</span>
      </span>
      <span className={styles.wordmarkGroup}>
        <span className={styles.wordmarkMain}>
          <span className={styles.wordmarkPrimary}>GANDIV</span>{" "}
          <span className={styles.wordmarkSecondary}>MEDIA</span>
        </span>
        {showTagline ? (
          <span className={styles.wordmarkTagline}>{BRAND_CONFIG.tagline}</span>
        ) : null}
      </span>
    </span>
  );
}
