export const BRAND_CONFIG = {
  name: "Gandiv Media",
  shortName: "GANDIV",
  tagline: "DIVINE FOCUS. DIGITAL POWER.",
  founder: "Trilochan Sahis",
  domain: "gandivmedia.com",
  url: "https://gandivmedia.com",
  email: "gandivmedia@gmail.com",
  whatsappDisplay: "+91 9064781961",
  whatsappNumber: "919064781961",
  whatsappHref:
    "https://wa.me/919064781961?text=Hello%20Gandiv%20Media%2C%20I%20would%20like%20to%20discuss%20a%20digital%20growth%20project.",
  location: "India · Serving Global & Local Brands",
  /**
   * OFFICIAL LOGO ASSET:
   * Official uploaded Gandiv Media logo resized cleanly in /public/brand/
   * preserving exact artwork geometry and aspect ratio (600x205).
   */
  logo: {
    src: "/brand/gandiv-logo.webp" as string | null,
    fallbackSrc: "/brand/gandiv-logo.png" as string | null,
    lightSrc: null as string | null,
    width: 600,
    height: 205,
    alt: "Gandiv Media — Divine Focus. Divine Power. official logo",
  },
  /**
   * SOCIAL MEDIA LINKS:
   * Update with verified official handles when ready.
   */
  socials: [
    {
      label: "Instagram",
      href: "https://instagram.com/gandivmedia",
      handle: "@gandivmedia",
      configured: false,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/company/gandivmedia",
      handle: "Gandiv Media",
      configured: false,
    },
    {
      label: "Facebook",
      href: "https://facebook.com/gandivmedia",
      handle: "Gandiv Media",
      configured: false,
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@gandivmedia",
      handle: "@gandivmedia",
      configured: false,
    },
  ],
} as const;
