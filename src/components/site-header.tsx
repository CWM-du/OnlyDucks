"use client";

import Link from "next/link";
import { useLocale, type Locale } from "./locale-provider";

const links = [
  { href: "/", key: "home" as const },
  { href: "/explore", key: "explore" as const },
  { href: "/learn", key: "learn" as const },
  { href: "/mentors", key: "mentors" as const },
  { href: "/profile", key: "profile" as const },
];

const localeOptions: { value: Locale; flag: string; label: string }[] = [
  { value: "es", flag: "🇪🇸", label: "Español" },
  { value: "en", flag: "🇬🇧", label: "English" },
  { value: "fr", flag: "🇫🇷", label: "Français" },
  { value: "it", flag: "🇮🇹", label: "Italiano" },
  { value: "de", flag: "🇩🇪", label: "Deutsch" },
];

export function SiteHeader({ active, status }: { active?: string; status?: string }) {
  const { locale, setLocale, t } = useLocale();
  const selectedLocale = localeOptions.find((option) => option.value === locale) ?? localeOptions[0];

  return (
    <header className="topbar">
      <Link className="brand" href="/" aria-label="OnlyDucks"><span className="brand-mark">o</span>OnlyDucks</Link>
      <nav className="main-nav" aria-label="Navegación principal">
        {links.map((item) => <Link key={item.href} className={active === item.href ? "nav-link nav-link-active" : "nav-link"} href={item.href} aria-current={active === item.href ? "page" : undefined}>{t(item.key)}</Link>)}
      </nav>
      <label className="locale-picker">
        <span className="sr-only">{t("language")}</span>
        <span className="locale-flag" aria-hidden="true">{selectedLocale.flag}</span>
        <select aria-label={t("language")} value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>
          {localeOptions.map((option) => <option key={option.value} value={option.value}>{option.flag} {option.label}</option>)}
        </select>
      </label>
      <span className="environment-pill"><span className="status-dot" />{status ?? t("preview")}</span>
    </header>
  );
}
