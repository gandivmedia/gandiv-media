import { NextResponse } from "next/server";
import { BRAND_CONFIG } from "@/config/brand";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  businessName?: unknown;
  service?: unknown;
  budget?: unknown;
  message?: unknown;
  companyWebsite?: unknown; // honeypot
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent honeypot filter for automated spam bots
  if (sanitizeText(body.companyWebsite, 120)) {
    return NextResponse.json({
      ok: true,
      message: "Inquiry received.",
      whatsappUrl: BRAND_CONFIG.whatsappHref,
    });
  }

  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160);
  const phone = sanitizeText(body.phone, 40);
  const businessName = sanitizeText(body.businessName, 140);
  const service = sanitizeText(body.service, 120);
  const budget = sanitizeText(body.budget, 80);
  const message = sanitizeText(body.message, 2500);

  const errors: Record<string, string> = {};
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address such as you@example.com.";
  }
  if (phone && !/^[+\d\s().-]{7,24}$/.test(phone)) {
    errors.phone = "Enter a valid phone or WhatsApp number.";
  }
  if (message.length < 15) {
    errors.message =
      "Please share at least a brief note about your project goals (minimum 15 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const summaryLines = [
    `Hello Gandiv Media, I am ${fullName}${businessName ? ` (${businessName})` : ""}.`,
    service ? `Interested in: ${service}` : "",
    budget ? `Estimated scope: ${budget}` : "",
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : "",
    `Brief: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    summaryLines
  )}`;

  const mailtoUrl = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${service || "Digital Growth"} (${fullName})`
  )}&body=${encodeURIComponent(summaryLines)}`;

  return NextResponse.json({
    ok: true,
    message:
      "Your project brief has been validated and prepared. You can continue immediately via WhatsApp or email while our team reviews your details.",
    whatsappUrl,
    mailtoUrl,
  });
}
