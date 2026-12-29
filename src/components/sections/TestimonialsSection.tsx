"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIAL_SLOTS } from "@/data/site-data";
import styles from "./TestimonialsSection.module.css";

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [liveStatus, setLiveStatus] = useState("");
  const lastAnnouncedRef = useRef(0);

  const total = TESTIMONIAL_SLOTS.length;

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const children = Array.from(track.children) as HTMLElement[];
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const normalized = ((targetIdx % total) + total) % total;
      const targetEl = track.children[normalized] as HTMLElement | undefined;
      if (!targetEl) return;

      userInteractedRef.current = true;
      setActiveSlide(normalized);

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const targetLeft =
        targetEl.offsetLeft - (track.clientWidth - targetEl.offsetWidth) / 2;

      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const handleSettled = () => {
      const idx = getNearestIndex();
      setActiveSlide(idx);
      if (userInteractedRef.current && idx !== lastAnnouncedRef.current) {
        lastAnnouncedRef.current = idx;
        setLiveStatus(`Testimonial slot ${idx + 1} of ${total}`);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setActiveSlide(getNearestIndex());
      });

      if (!("onscrollend" in window)) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettled, 140);
      }
    };

    const onPointerOrKey = () => {
      userInteractedRef.current = true;
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", onPointerOrKey, { passive: true });
    track.addEventListener("keydown", onPointerOrKey);
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", handleSettled);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onPointerOrKey);
      track.removeEventListener("keydown", onPointerOrKey);
      if ("onscrollend" in window) {
        track.removeEventListener("scrollend", handleSettled);
      }
    };
  }, [getNearestIndex, total]);

  return (
    <section
      className={`section surface-canvas ${styles.testimonialsSection}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="section-header-center">
          <p className="eyebrow">What Our Clients Say</p>
          <h2 id="testimonials-heading" className="section-heading">
            TRUST BUILT THROUGH COLLABORATION.
          </h2>
          <p className="section-lead">
            Authentic partner feedback is earned—never fabricated. These slots
            are reserved exclusively for verified client endorsements as new
            collaborations conclude.
          </p>
        </div>

        <div
          className={styles.carousel}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonial slots"
        >
          <div className={styles.controlsBar}>
            <div className={styles.arrowGroup}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Previous testimonial"
                onClick={() => scrollToSlide(activeSlide - 1)}
              >
                <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Next testimonial"
                onClick={() => scrollToSlide(activeSlide + 1)}
              >
                <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            <nav className={styles.markersNav} aria-label="Choose a testimonial">
              {TESTIMONIAL_SLOTS.map((slot, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    className={`${styles.markerBtn} ${isCurrent ? styles.markerActive : ""}`}
                    aria-label={`Go to testimonial ${idx + 1} of ${total}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => scrollToSlide(idx)}
                  />
                );
              })}
            </nav>
          </div>

          <div
            ref={trackRef}
            className={styles.track}
            tabIndex={0}
            role="group"
            aria-label="Testimonial slides"
          >
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <article
                key={slot.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}`}
                className={`card-surface ${styles.slideCard}`}
              >
                <div className={styles.cardTop}>
                  <span className={styles.quoteIcon} aria-hidden="true">
                    <Quote size={20} strokeWidth={2} />
                  </span>
                  <span className={styles.statusBadge}>{slot.statusLabel}</span>
                </div>

                <blockquote className={styles.quoteText}>
                  &ldquo;{slot.feedback}&rdquo;
                </blockquote>

                <div className={styles.clientMeta}>
                  <span className={styles.clientAvatar} aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <div className={styles.clientInfo}>
                    <p className={styles.clientName}>{slot.clientName}</p>
                    <p className={styles.businessName}>{slot.businessName}</p>
                    <p className={styles.categoryText}>{slot.projectCategory}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </p>
        </div>
      </div>
    </section>
  );
}
