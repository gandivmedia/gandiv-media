import Image from "next/image";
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
    return (
      <span
        className={`${styles.logoWrapper} ${styles[size]}`}
        data-logo-slot="official-gandiv-logo"
      >
        <Image
          src={logoSrc}
          alt={BRAND_CONFIG.logo.alt}
          width={BRAND_CONFIG.logo.width}
          height={BRAND_CONFIG.logo.height}
          unoptimized
          priority
          className={styles.officialImg}
        />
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
