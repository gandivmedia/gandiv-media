"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Bot,
  Compass,
  Eye,
  Globe,
  Palette,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import styles from "./HeroSection.module.css";

const HERO_PILLARS = [
  { label: "Website & UI/UX", icon: Globe },
  { label: "Digital Marketing", icon: TrendingUp },
  { label: "Branding & Video", icon: Palette },
  { label: "AI & Growth Strategy", icon: Bot },
];

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const allowMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover)"
    ).matches;
    if (!allowMotion) return;

    const handleMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty("--shift-x", `${(nx * 12).toFixed(1)}px`);
      stage.style.setProperty("--shift-y", `${(ny * 12).toFixed(1)}px`);
    };

    const reset = () => {
      stage.style.setProperty("--shift-x", "0px");
      stage.style.setProperty("--shift-y", "0px");
    };

    stage.addEventListener("pointermove", handleMove);
    stage.addEventListener("pointerleave", reset);
    return () => {
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <section
      className={`surface-canvas ${styles.hero}`}
      aria-labelledby="hero-heading"
    >
      <div className={styles.ambientLeft} aria-hidden="true" />
      <div className={styles.ambientRight} aria-hidden="true" />

      <div className={`container ${styles.heroGrid}`}>
        {/* Left Copy Column */}
        <div className={styles.copyCol}>
          <p className="eyebrow-pill">DIGITAL GROWTH &amp; CREATIVE SOLUTIONS</p>

          <h1 id="hero-heading" className={styles.headline}>
            <span className={styles.lineSolid}>WE TURN</span>
            <span className={`text-hero-gradient ${styles.lineGradient}`}>
              BUSINESS VISIONS
            </span>
            <span className={`text-script-accent ${styles.lineScript}`}>
              Into Digital Success.
            </span>
          </h1>

          <p className={styles.supportingText}>
            We combine strategic digital marketing, creative design and
            innovative technology to help ambitious businesses grow, connect and
            stand out.
          </p>

          {/* 4 Mini Capability Badges Matching Reference */}
          <ul className={styles.capabilityRow} role="list" aria-label="Core focus areas">
            {HERO_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className={styles.capabilityChip}>
                  <span className={styles.chipIcon}>
                    <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className={styles.chipText}>{item.label}</span>
                </li>
              );
            })}
          </ul>

          <div className={styles.ctaRow}>
            <Link href="/contact" className="btn btn-primary">
              <span>Start Your Project</span>
              <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
            </Link>
            <Link href="/work" className="btn btn-outline-dark">
              <span>Explore Our Work</span>
              <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <p className={styles.metaLine}>
            <span>{BRAND_CONFIG.tagline}</span>
            <span className={styles.metaFounder}>
              Founded by {BRAND_CONFIG.founder}
            </span>
          </p>
        </div>

        {/* Right Dual-Device Showcase Column */}
        <div className={styles.visualCol}>
          <div ref={stageRef} className={styles.deviceStage}>
            {/* Signature Glowing Blue-Navy-Gold Gradient Orb */}
            <div className={styles.gradientOrb} aria-hidden="true" />

            {/* Laptop Device Mockup */}
            <div className={styles.laptopWrap}>
              <div className={styles.laptopLid}>
                <div className={styles.laptopCamera} aria-hidden="true" />
                <div className={styles.laptopScreen}>
                  <div className={styles.screenHeader}>
                    <span className={styles.screenBrand}>
                      <span className={styles.brandDot} />
                      GANDIV MEDIA
                    </span>
                    <span className={styles.screenNavDots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>

                  <div className={styles.screenBody}>
                    <div className={styles.screenCopy}>
                      <p className={styles.screenKicker}>DIGITAL AGENCY</p>
                      <p className={styles.screenHeading}>
                        We Create Digital Experiences That Make an Impact
                      </p>
                      <p className={styles.screenSub}>
                        Strategic marketing, bespoke web engineering &amp; luxury
                        brand storytelling.
                      </p>
                      <span className={styles.screenFakeBtn}>
                        EXPLORE OUR WORK
                      </span>
                    </div>

                    <div className={styles.screenMosaic}>
                      <div className={styles.mosaicTileTall}>
                        <ResponsivePicture
                          slug="work-brand-identity"
                          alt="Luxury brand identity showcase inside laptop preview"
                          width={640}
                          height={480}
                          sizes="220px"
                          priority
                          className={styles.tileImg}
                        />
                      </div>
                      <div className={styles.mosaicTile}>
                        <ResponsivePicture
                          slug="work-motion-video"
                          alt="Cinema motion graphics preview inside laptop preview"
                          width={640}
                          height={480}
                          sizes="160px"
                          eager
                          className={styles.tileImg}
                        />
                      </div>
                      <div className={styles.mosaicTile}>
                        <ResponsivePicture
                          slug="studio-workspace"
                          alt="Gandiv Media architectural workspace preview"
                          width={640}
                          height={480}
                          sizes="160px"
                          eager
                          className={styles.tileImg}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.laptopBase} aria-hidden="true">
                <div className={styles.laptopNotch} />
              </div>
            </div>

            {/* Overlapping Smartphone Device Mockup */}
            <div className={styles.phoneWrap}>
              <div className={styles.phoneChassis}>
                <div className={styles.phoneIsland} aria-hidden="true" />
                <div className={styles.phoneScreen}>
                  <div className={styles.phoneProfile}>
                    <span className={styles.phoneAvatar} aria-hidden="true">
                      GM
                    </span>
                    <div>
                      <p className={styles.phoneBrand}>Gandiv Media</p>
                      <p className={styles.phoneHandle}>
                        Divine Focus. Digital Power.
                      </p>
                    </div>
                  </div>

                  <div className={styles.phonePillBar}>
                    <span>Creative &amp; Growth Studio</span>
                  </div>

                  <div className={styles.phoneMiniIcons} aria-hidden="true">
                    <span>
                      <Globe size={11} />
                    </span>
                    <span>
                      <Compass size={11} />
                    </span>
                    <span>
                      <Sparkles size={11} />
                    </span>
                    <span>
                      <TrendingUp size={11} />
                    </span>
                  </div>

                  <div className={styles.phoneGrid}>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="work-social-campaign"
                        alt="Social campaign concept preview"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="work-web-platform"
                        alt="Architectural web flagship preview"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="work-performance-ads"
                        alt="Multi-format digital ad creative preview"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="work-uiux-system"
                        alt="UI/UX component system preview"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="hero-ecosystem"
                        alt="3D brand ecosystem render"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                    <div className={styles.phoneThumb}>
                      <ResponsivePicture
                        slug="strategy-sculpture"
                        alt="3D architectural monolith render"
                        width={640}
                        height={480}
                        sizes="120px"
                        eager
                        className={styles.tileImg}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
