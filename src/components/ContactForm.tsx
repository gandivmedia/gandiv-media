"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { SERVICES } from "@/data/site-data";
import styles from "./ContactForm.module.css";

interface SubmitResult {
  message: string;
  whatsappUrl: string;
  mailtoUrl?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("service") ?? "";
  const resolvedInitialService =
    SERVICES.find((s) => s.slug === initialParam)?.title ?? initialParam;

  const formRef = useRef<HTMLFormElement>(null);
  const [selectedService, setSelectedService] = useState(resolvedInitialService);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState<SubmitResult | null>(null);

  // Synchronize aria-invalid & aria-describedby with CSS :user-invalid / validity state
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncField = (target: EventTarget | null, announce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement
        )
      ) {
        return;
      }

      if (target.type === "hidden" || target.name === "companyWebsite") return;

      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const isInvalid = supportsUserInvalid
        ? target.matches(":user-invalid")
        : target.classList.contains("user-invalid-fallback");

      if (isInvalid) {
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
        if (announce && !announced.has(target)) {
          announced.add(target);
          const errorEl = target.dataset.error
            ? document.getElementById(target.dataset.error)
            : null;
          const labelText = target.labels?.[0]?.textContent?.trim() || "Field";
          if (errorEl) {
            clearTimeout(announceTimer);
            announceTimer = setTimeout(() => {
              setStatusMessage(`${labelText}: ${errorEl.textContent?.trim()}`);
            }, 450);
          }
        }
      } else if (
        flagged.has(target) ||
        target.getAttribute("aria-invalid") !== "true"
      ) {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
      }
    };

    // Initialize every visible control with aria-invalid="false"
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (el instanceof HTMLElement && el.dataset.error) {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");

    const onBlur = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        if (!supportsUserInvalid) {
          e.target.classList.toggle("user-invalid-fallback", !e.target.validity.valid);
        } else {
          e.target.classList.remove("user-invalid-fallback");
        }
      }
      syncField(e.target, true);
    };

    const onInput = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        if (e.target.validity.valid) {
          e.target.classList.remove("user-invalid-fallback");
        }
      }
      syncField(e.target, false);
    };

    const onInvalid = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        if (!supportsUserInvalid) {
          e.target.classList.add("user-invalid-fallback");
        }
        announced.add(e.target);
        syncField(e.target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      setStatusMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      businessName: String(formData.get("businessName") ?? ""),
      service: String(formData.get("service") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    };

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setServerError(
          result.error || "Please review your details and try again."
        );
        setStatusMessage("Submission needs attention.");
        return;
      }

      setSubmitted({
        message: result.message,
        whatsappUrl: result.whatsappUrl,
        mailtoUrl: result.mailtoUrl,
      });
      setStatusMessage("Project inquiry prepared successfully.");
      form.reset();
    } catch {
      setServerError(
        "Network error while preparing your brief. You can reach us directly via WhatsApp or email."
      );
      setStatusMessage("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={styles.successBox} role="status" aria-live="polite">
        <span className={styles.successIcon}>
          <CheckCircle2 size={28} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h2 className={styles.successTitle}>Thank You — Brief Ready</h2>
        <p className={styles.successCopy}>{submitted.message}</p>
        <div className={styles.successActions}>
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Send Brief via WhatsApp</span>
          </a>
          {submitted.mailtoUrl ? (
            <a href={submitted.mailtoUrl} className="btn btn-outline-dark">
              <Mail size={18} aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
          ) : null}
          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={() => setSubmitted(null)}
          >
            Submit Another Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={styles.formCard}
      aria-labelledby="contact-form-heading"
      noValidate
    >
      <div className={styles.formHeader}>
        <h2 id="contact-form-heading" className={styles.formTitle}>
          Tell Us About Your Project
        </h2>
        <p className={styles.formSubtitle}>
          Fields marked with <span aria-hidden="true">*</span> are required. We
          respond personally to every inquiry.
        </p>
      </div>

      {/* Honeypot anti-spam field hidden from users and assistive technology */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="companyWebsite">Leave empty</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {serverError ? (
        <div className={styles.alertBanner} role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="fullName" className={styles.label}>
            Full Name <span className={styles.reqMark} aria-hidden="true">*</span>
          </label>
          <span id="fullName-hint" className={styles.hint}>
            Your name or primary point of contact
          </span>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            enterKeyHint="next"
            aria-describedby="fullName-hint"
            data-error="fullName-error"
            className={styles.input}
          />
          <div id="fullName-error" className={styles.errorMsg}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your full name (at least 2 characters).</span>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email Address <span className={styles.reqMark} aria-hidden="true">*</span>
          </label>
          <span id="email-hint" className={styles.hint}>
            Format: you@company.com
          </span>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby="email-hint"
            data-error="email-error"
            className={styles.input}
          />
          <div id="email-error" className={styles.errorMsg}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid email address in the format you@company.com.</span>
          </div>
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="phone" className={styles.label}>
            WhatsApp / Phone Number
          </label>
          <span id="phone-hint" className={styles.hint}>
            Include country code if outside India (optional)
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            pattern="[+\d\s().-]{7,24}"
            autoComplete="tel"
            enterKeyHint="next"
            aria-describedby="phone-hint"
            data-error="phone-error"
            className={styles.input}
          />
          <div id="phone-error" className={styles.errorMsg}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid phone number (digits, spaces, +, or dashes).</span>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="businessName" className={styles.label}>
            Business or Brand Name
          </label>
          <span id="businessName-hint" className={styles.hint}>
            Startup, clinic, store, or company name (optional)
          </span>
          <input
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            aria-describedby="businessName-hint"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="service" className={styles.label}>
            Primary Service Needed <span className={styles.reqMark} aria-hidden="true">*</span>
          </label>
          <span id="service-hint" className={styles.hint}>
            Choose the closest capability area
          </span>
          <select
            id="service"
            name="service"
            required
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            aria-describedby="service-hint"
            data-error="service-error"
            className={styles.select}
          >
            <option value="">Select a service...</option>
            {SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="Complete Growth Partnership">
              Complete Growth Partnership (Multi-Service)
            </option>
          </select>
          <div id="service-error" className={styles.errorMsg}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please select the service area you want to explore.</span>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="budget" className={styles.label}>
            Project Timeline / Focus
          </label>
          <span id="budget-hint" className={styles.hint}>
            Helps us recommend the right engagement structure
          </span>
          <select
            id="budget"
            name="budget"
            defaultValue=""
            aria-describedby="budget-hint"
            className={styles.select}
          >
            <option value="">Select timeline...</option>
            <option value="Immediate Launch (2–4 Weeks)">
              Immediate Launch (2–4 Weeks)
            </option>
            <option value="Quarterly Growth Campaign">
              Quarterly Growth Campaign
            </option>
            <option value="Ongoing Monthly Retainer">
              Ongoing Monthly Retainer
            </option>
            <option value="Exploratory Consultation">
              Exploratory Consultation
            </option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Project Goals &amp; Context{" "}
          <span className={styles.reqMark} aria-hidden="true">*</span>
        </label>
        <span id="message-hint" className={styles.hint}>
          Share your business, current website/social links, and what success
          looks like (at least 15 characters)
        </span>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={15}
          enterKeyHint="done"
          aria-describedby="message-hint"
          data-error="message-error"
          className={styles.textarea}
        />
        <div id="message-error" className={styles.errorMsg}>
          <AlertCircle size={15} aria-hidden="true" />
          <span>Please write at least 15 characters describing your goals.</span>
        </div>
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Send size={17} strokeWidth={2} aria-hidden="true" />
          <span>{submitting ? "Preparing Brief..." : "Submit Project Brief"}</span>
        </button>
      </div>

      <p className="visually-hidden" aria-live="polite">
        {statusMessage}
      </p>
    </form>
  );
}
