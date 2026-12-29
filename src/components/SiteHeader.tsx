"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { NAV_ITEMS } from "@/data/site-data";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

function SocialGlyph({ name }: { name: string }) {
  if (name === "Instagram") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuListRef = useRef<HTMLUListElement>(null);

  const [isStuck, setIsStuck] = useState(false);
  const [isWide, setIsWide] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Sync theme state from storage & cross-tab updates
  useEffect(() => {
    const syncStoredTheme = () => {
      try {
        const saved = localStorage.getItem("gm-color-scheme");
        const nextTheme = saved === "dark" ? "dark" : "light";
        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
        document
          .querySelector('meta[name="color-scheme"]')
          ?.setAttribute("content", nextTheme);
      } catch {
        // Ignore storage errors
      }
    };
    syncStoredTheme();
    window.addEventListener("storage", syncStoredTheme);
    return () => window.removeEventListener("storage", syncStoredTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", nextTheme);
    try {
      localStorage.setItem("gm-color-scheme", nextTheme);
    } catch {
      // Ignore storage errors
    }
  };

  // Conditionally load Popover API polyfill only if unsupported
  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      import("@oddbird/popover-polyfill");
    }
  }, []);

  // Sticky scroll sentinel
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: [1] }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Measure inline header fit dynamically
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menuList = menuListRef.current;
    if (!header || !inner || !menuList) return;

    let rafId = 0;

    const syncLayout = () => {
      const wasOpen = menuList.matches(":popover-open");
      header.classList.add(styles.isMeasuring);
      header.classList.add(styles.isWide);
      menuList.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      setIsWide(fits);

      if (fits) {
        header.classList.add(styles.isWide);
        menuList.removeAttribute("popover");
        setMenuOpen(false);
      } else {
        header.classList.remove(styles.isWide);
        menuList.setAttribute("popover", "auto");
        if (wasOpen) {
          try {
            menuList.showPopover();
          } catch {
            // Safe fallback
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove(styles.isMeasuring);
      });
    };

    syncLayout();

    const resizeObserver = new ResizeObserver(syncLayout);
    resizeObserver.observe(header);
    resizeObserver.observe(menuList);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const menuList = menuListRef.current;
    if (!menuList) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      if (toggleEvent.newState) {
        setMenuOpen(toggleEvent.newState === "open");
      } else {
        setMenuOpen(menuList.matches(":popover-open"));
      }
    };

    menuList.addEventListener("toggle", handleToggle);
    return () => menuList.removeEventListener("toggle", handleToggle);
  }, []);

  const closeMenu = () => {
    const menuList = menuListRef.current;
    if (menuList && menuList.hasAttribute("popover")) {
      try {
        menuList.hidePopover();
      } catch {
        // Safe fallback
      }
    }
    setMenuOpen(false);
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div ref={sentinelRef} className={styles.scrollSentinel} aria-hidden="true" />
      <div className={styles.stickyHost}>
        <header
          ref={headerRef}
          className={`${styles.siteHeader} ${styles.isWide} ${isStuck ? styles.isStuck : ""}`}
          style={{ viewTransitionName: "site-header" }}
        >
          <div className={`container ${styles.headerInner}`} ref={innerRef}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Gandiv Media Home"
              onClick={closeMenu}
            >
              <BrandLogo variant="adaptive" size="header" />
            </Link>

            <nav className={styles.siteNav} aria-label="Primary">
              <button
                type="button"
                className={styles.menuButton}
                popoverTarget="site-menu"
                popoverTargetAction="toggle"
                aria-controls="site-menu"
                aria-expanded={!isWide ? menuOpen : undefined}
              >
                {menuOpen ? (
                  <X size={18} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Menu size={18} strokeWidth={2} aria-hidden="true" />
                )}
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </button>

              <ul
                id="site-menu"
                ref={menuListRef}
                className={styles.siteMenu}
                role="list"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                        aria-current={active ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li className={styles.mobileCtaItem}>
                  <Link
                    href="/contact"
                    className={`btn btn-primary ${styles.mobileCtaBtn}`}
                    onClick={closeMenu}
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>

                  <div className={styles.mobileSocialRow} aria-label="Social media">
                    {BRAND_CONFIG.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialPillMobile}
                        onClick={closeMenu}
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </nav>

            <div className={styles.rightCluster}>
              <button
                type="button"
                onClick={toggleTheme}
                className={styles.iconCircleBtn}
                aria-label={
                  theme === "light"
                    ? "Switch to dark Midnight theme"
                    : "Switch to light Studio theme"
                }
                aria-pressed={theme === "dark"}
              >
                {theme === "light" ? (
                  <Moon size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Sun size={16} strokeWidth={2} aria-hidden="true" />
                )}
              </button>

              <div className={styles.headerSocials} aria-label="Social media">
                {BRAND_CONFIG.socials.slice(0, 3).map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialCircle}
                    aria-label={social.label}
                  >
                    <SocialGlyph name={social.label} />
                  </a>
                ))}
              </div>

              <Link href="/contact" className={`btn btn-primary ${styles.desktopCta}`}>
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>
      </div>
    </>
  );
}
