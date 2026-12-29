import type { Metadata, Viewport } from "next";
import {
  Dancing_Script,
  Inter,
  Manrope,
  Plus_Jakarta_Sans,
  Sora,
  Space_Grotesk,
} from "next/font/google";
import Script from "next/script";
import { BRAND_CONFIG } from "@/config/brand";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || BRAND_CONFIG.url;
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gandiv Media | Digital Growth, Creative & Technology Agency",
    template: "%s | Gandiv Media",
  },
  description:
    "Gandiv Media is a result-driven digital marketing, creative design, website engineering, and AI automation agency founded by Trilochan Sahis. Divine Focus. Digital Power.",
  keywords: [
    "Gandiv Media",
    "Trilochan Sahis",
    "digital marketing agency",
    "website design and development",
    "Meta ads agency",
    "Google ads agency",
    "branding and graphic design",
    "SEO and Google Business Profile",
    "AI automation assistants",
  ],
  authors: [{ name: BRAND_CONFIG.founder, url: siteUrl }],
  creator: BRAND_CONFIG.name,
  publisher: BRAND_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND_CONFIG.name,
    title: "Gandiv Media — Divine Focus. Digital Power.",
    description:
      "Strategic digital marketing, creative excellence, and modern technology helping ambitious businesses grow, connect, and stand out.",
    images: [
      {
        url: "/images/og-gandiv-media.jpg",
        width: 1200,
        height: 630,
        alt: "Gandiv Media 3D digital growth and creative solutions showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gandiv Media — Divine Focus. Digital Power.",
    description:
      "Result-driven digital marketing, creative design, web engineering, and AI automation agency founded by Trilochan Sahis.",
    images: ["/images/og-gandiv-media.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND_CONFIG.name,
    url: siteUrl,
    slogan: BRAND_CONFIG.tagline,
    description:
      "Result-driven digital marketing, creative design, web development, SEO, and AI automation agency.",
    founder: {
      "@type": "Person",
      name: BRAND_CONFIG.founder,
    },
    email: BRAND_CONFIG.email,
    telephone: BRAND_CONFIG.whatsappDisplay,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: BRAND_CONFIG.email,
      telephone: BRAND_CONFIG.whatsappDisplay,
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${sora.variable} ${plusJakartaSans.variable} ${inter.variable} ${manrope.variable} ${dancingScript.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("gm-color-scheme")||"light";var m=document.querySelector('meta[name="color-scheme"]');if(m){m.setAttribute("content",s==="dark"?"dark":"light");}document.documentElement.dataset.theme=s==="dark"?"dark":"light";}catch(e){document.documentElement.dataset.theme="light";}})();`,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <SiteFooter />
        <ScrollAnimator />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="gandiv-ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
