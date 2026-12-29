"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/data/site-data";
import styles from "./ProcessSection.module.css";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      className={`section surface-white ${styles.processSection}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Our Creative Process</p>
            <h2 id="process-heading" className="section-heading">
              FROM IDEAS TO IMPACT.
            </h2>
          </div>
          <p className="section-lead">
            A disciplined four-stage operating rhythm connecting business
            diagnosis, creative precision, and compounding execution.
          </p>
        </div>

        {/* Animated Progress Track */}
        <div className={styles.progressTrackWrap} aria-hidden="true">
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ inlineSize: `${progressPercent}%` }}
            />
          </div>
        </div>

        <ol className={styles.stepsGrid}>
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li
                key={step.number}
                className={`${styles.stepItem} ${isActive ? styles.stepActive : ""}`}
                data-reveal="scroll"
              >
                <button
                  type="button"
                  className={styles.stepButton}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className={styles.stepTop}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <span className={styles.stepNode} aria-hidden="true" />
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepSummary}>{step.summary}</p>
                  <p className={styles.stepDetail}>{step.detail}</p>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
