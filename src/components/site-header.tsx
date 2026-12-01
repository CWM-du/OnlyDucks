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

export function SiteHeader({ active, status }: { active?: string; status?: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <header className="topbar">
      <Link className="brand" href="/" aria-label="OnlyDucks"><span className="brand-mark">o</span>OnlyDucks</Link>
      <nav className="main-nav" aria-label="Navegación principal">
        {links.map((item) => <Link key={item.href} className={active === item.href ? "nav-link nav-link-active" : "nav-link"} href={item.href} aria-current={active === item.href ? "page" : undefined}>{t(item.key)}</Link>)}
      </nav>
      <label className="locale-picker"><span className="sr-only">{t("language")}</span><select aria-label={t("language")} value={locale} onChange={(event) => setLocale(event.target.value as Locale)}><option value="es">Español</option><option value="en">English</option><option value="fr">Français</option><option value="it">Italiano</option><option value="de">Deutsch</option></select></label>
      <span className="environment-pill"><span className="status-dot" />{status ?? t("preview")}</span>
    </header>
  );
}
