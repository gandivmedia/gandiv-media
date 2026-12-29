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
   * OFFICIAL LOGO ASSET SLOT:
   * Drop your official uploaded logo files into /public/brand/ (never recreate or distort)
   * and set `src` to "/brand/your-logo-file.svg" (or .png / .webp) plus exact dimensions.
   * When `src` is null, BrandLogo renders an architectural wordmark with an explicit asset slot.
   */
  logo: {
    src: null as string | null,
    lightSrc: null as string | null,
    width: 180,
    height: 44,
    alt: "Gandiv Media official logo",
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
