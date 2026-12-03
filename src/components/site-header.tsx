"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale, type Locale } from "./locale-provider";

const links = [
  { href: "/", key: "home" as const },
  { href: "/explore", key: "explore" as const },
  { href: "/learn", key: "learn" as const },
  { href: "/mentors", key: "mentors" as const },
  { href: "/profile", key: "profile" as const },
];

const localeOptions: { value: Locale; flag: string }[] = [
  { value: "es", flag: "🇪🇸" },
  { value: "en", flag: "🇬🇧" },
  { value: "fr", flag: "🇫🇷" },
  { value: "it", flag: "🇮🇹" },
  { value: "de", flag: "🇩🇪" },
];

export function LocaleFlagPicker() {
  const { locale, setLocale, t } = useLocale();
  const selected = localeOptions.find((option) => option.value === locale) ?? localeOptions[0];
  return (
    <label className="locale-picker" aria-label={t("language")}>
      <span className="locale-flag" aria-hidden="true">{selected.flag}</span>
      <select aria-label="Cambiar idioma" title={selected.flag} value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>
        {localeOptions.map((option) => <option key={option.value} value={option.value}>{option.flag}</option>)}
      </select>
    </label>
  );
}

export function SiteHeader({ active, status }: { active?: string; status?: string }) {
  const { t } = useLocale();
  return (
    <header className="topbar">
      <Link className="brand" href="/" aria-label="OnlyDucks"><Image className="brand-mark-image" src="/favicon.svg" alt="" width={30} height={30} />OnlyDucks</Link>
      <nav className="main-nav" aria-label="Navegación principal">
        {links.map((item) => <Link key={item.href} className={active === item.href ? "nav-link nav-link-active" : "nav-link"} href={item.href} aria-current={active === item.href ? "page" : undefined}>{t(item.key)}</Link>)}
      </nav>
      <LocaleFlagPicker />
      <span className="environment-pill"><span className="status-dot" />{status ?? t("preview")}</span>
    </header>
  );
}
