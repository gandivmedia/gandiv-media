"use client";

import { useRef, useState } from "react";
import { FAQ_ITEMS } from "@/data/site-data";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const toggleAll = () => {
    const next = !allExpanded;
    const container = listRef.current;
    if (container) {
      container.querySelectorAll("details").forEach((el) => {
        el.open = next;
      });
    }
    setAllExpanded(next);
  };

  const syncToggleState = () => {
    const container = listRef.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll("details"));
    const everyOpen = items.length > 0 && items.every((el) => el.open);
    setAllExpanded(everyOpen);
  };

  return (
    <section
      className={`section surface-white surface-light ${styles.faqSection}`}
      aria-labelledby="faq-heading"
    >
      <div className={`container ${styles.faqLayout}`}>
        <div className={styles.leftCol}>
          <p className="eyebrow">Frequently Asked Questions</p>
          <h2 id="faq-heading" className={`section-heading ${styles.heading}`}>
            CLARITY BEFORE WE BEGIN.
          </h2>
          <p className={`section-lead ${styles.lead}`}>
            Straightforward answers about how Gandiv Media scopes engagements,
            builds digital infrastructure, and measures commercial results.
          </p>
          <button
            type="button"
            className="btn btn-outline-dark"
            aria-expanded={allExpanded}
            onClick={toggleAll}
          >
            {allExpanded ? "Collapse all answers" : "Expand all answers"}
          </button>
        </div>

        <div ref={listRef} className={styles.accordionList}>
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.id}
              className={styles.faqItem}
              open={idx === 0}
              onToggle={syncToggleState}
            >
              <summary className={styles.faqSummary}>
                <span className={styles.questionText}>{item.question}</span>
              </summary>
              <div className={styles.faqContent}>
                <p className={styles.answerText}>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
