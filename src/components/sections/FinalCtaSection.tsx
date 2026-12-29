import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Send } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import styles from "./FinalCtaSection.module.css";

export function FinalCtaSection() {
  return (
    <section
      className={`surface-canvas ${styles.ctaSection}`}
      aria-labelledby="final-cta-heading"
    >
      <div className="container">
        <div className={styles.ctaBanner} data-reveal="scroll">
          <div className={styles.leftCluster}>
            <span className={styles.paperPlaneIcon} aria-hidden="true">
              <Send size={26} strokeWidth={1.7} />
            </span>
            <div className={styles.copyBlock}>
              <h2 id="final-cta-heading" className={styles.headline}>
                YOUR NEXT BIG MOVE{" "}
                <span className={`text-script-accent ${styles.scriptAccent}`}>
                  Starts Here.
                </span>
              </h2>
              <p className={styles.supportingText}>
                Let&apos;s build something extraordinary. Take your business to the
                next level with Gandiv Media.
              </p>
            </div>
          </div>

          <div className={styles.centerAction}>
            <Link href="/contact" className="btn btn-white">
              <span>Start Your Project</span>
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.rightContact}>
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className={styles.directLink}
            >
              <span className={styles.directIcon}>
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.directKicker}>EMAIL US</span>
                <span className={styles.directValue}>{BRAND_CONFIG.email}</span>
              </span>
            </a>

            <a
              href={BRAND_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directLink}
            >
              <span className={styles.directIcon}>
                <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.directKicker}>CHAT ON WHATSAPP</span>
                <span className={styles.directValue}>
                  {BRAND_CONFIG.whatsappDisplay}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
