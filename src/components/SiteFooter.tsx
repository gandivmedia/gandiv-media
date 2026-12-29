import Link from "next/link";
import { Mail, MessageCircle, Globe, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { NAV_ITEMS, SERVICES } from "@/data/site-data";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={`surface-midnight ${styles.footer}`}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logoAnchor} aria-label="Gandiv Media Home">
            <BrandLogo variant="dark" showTagline size="footer" />
          </Link>
          <p className={styles.brandBio}>
            A result-driven digital marketing and creative agency founded by{" "}
            <strong>{BRAND_CONFIG.founder}</strong>—helping local businesses,
            startups, entrepreneurs, and growing brands build authoritative digital
            identities and measurable commercial growth.
          </p>
          <div className={styles.socialRow} aria-label="Social media channels">
            {BRAND_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialPill}
                aria-label={`${social.label} (${social.handle})`}
              >
                <span>{social.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Column */}
        <div className={styles.linkCol}>
          <h2 className={styles.colHeading}>Navigation</h2>
          <ul className={styles.linkList} role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div className={styles.linkCol}>
          <h2 className={styles.colHeading}>Capabilities</h2>
          <ul className={styles.linkList} role="list">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className={styles.footerLink}
                >
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className={styles.footerLinkGold}>
                View all 10 services →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className={styles.contactCol}>
          <h2 className={styles.colHeading}>Direct Contact</h2>
          <ul className={styles.contactList} role="list">
            <li>
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className={styles.contactItem}
              >
                <Mail size={16} aria-hidden="true" className={styles.contactIcon} />
                <span>{BRAND_CONFIG.email}</span>
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <MessageCircle
                  size={16}
                  aria-hidden="true"
                  className={styles.contactIcon}
                />
                <span>WhatsApp: {BRAND_CONFIG.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <Globe size={16} aria-hidden="true" className={styles.contactIcon} />
                <span>{BRAND_CONFIG.domain}</span>
              </a>
            </li>
          </ul>
          <p className={styles.locationNote}>{BRAND_CONFIG.location}</p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className={styles.legalBar}>
        <div className={`container ${styles.legalInner}`}>
          <p className={styles.copyright}>
            © 2026 {BRAND_CONFIG.name}. Founded by {BRAND_CONFIG.founder}. All
            rights reserved.
          </p>
          <nav className={styles.legalLinks} aria-label="Legal">
            <Link href="/privacy-policy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.legalLink}>
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
