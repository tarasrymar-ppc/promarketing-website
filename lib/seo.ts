import type { Metadata } from "next";

export const SITE_URL = "https://promarketing-agency.com.ua";
export const LOCALES = ["uk", "en"] as const;
export const DEFAULT_LOCALE = "uk";

export type Locale = (typeof LOCALES)[number];

export function isLocale(locale: string): locale is Locale {
  return (LOCALES as readonly string[]).includes(locale);
}

export function localizedUrl(locale: Locale, path = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}/${locale}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function localizedAlternates(
  locale: Locale,
  path = ""
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedUrl(locale, path),
    languages: localizedLanguages(path),
  };
}

// hreflang map shared by page metadata and the sitemap. `x-default` points to
// the default (Ukrainian) version for visitors whose language matches neither.
export function localizedLanguages(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      LOCALES.map((item) => [item, localizedUrl(item, path)])
    ),
    "x-default": localizedUrl(DEFAULT_LOCALE, path),
  };
}

// Shared Open Graph defaults. Next.js replaces (not merges) a parent's
// openGraph when a page sets its own, so every page spreads these in.
export function baseOpenGraph(locale: Locale) {
  return {
    siteName: "PRO Marketing#",
    locale: locale === "uk" ? "uk_UA" : "en_US",
    type: "website" as const,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "PRO Marketing#" },
    ],
  };
}

// canonical + hreflang + og:url (equal to the canonical) for one page.
export function pageSeo(
  locale: Locale,
  path = ""
): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: localizedAlternates(locale, path),
    openGraph: { ...baseOpenGraph(locale), url: localizedUrl(locale, path) },
  };
}

// Date the site content was last reviewed; shown as dateModified on the home
// page. Update it when page content changes.
export const SITE_UPDATED = "2026-12-07";
