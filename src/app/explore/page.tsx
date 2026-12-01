"use client";

import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { useLocale } from "../../components/locale-provider";

export default function ExplorePage() {
  const { t } = useLocale();
  const cards = [{ icon: "Aa", key: "articles" as const, description: "Guías, tendencias y conocimiento técnico." }, { icon: "↗", key: "projects" as const, description: "Proyectos reales y portfolios de la comunidad." }, { icon: "◎", key: "professionals" as const, description: "Perfiles y trayectorias profesionales." }];
  return <main className="app-shell explore-page"><SiteHeader active="/explore" /><section className="page-intro"><p className="eyebrow">ONLYDUCKS · DESCUBRIMIENTO</p><h1>{t("exploreTitle")}</h1><p className="hero-copy">{t("exploreLead")}</p></section><section className="visual-explore-grid">{cards.map((card, i) => <article className="visual-explore-card" key={card.key}><span className="visual-card-icon">{card.icon}</span><small>0{i+1} · EXPLORAR</small><h2>{t(card.key)}</h2><p>{card.description}</p><span className="preview-chip">{t("pending")}</span></article>)}</section><p className="visual-note">La conexión de fuentes y la publicación de contenido se incorporarán cuando Oscar facilite las APIs.</p><div className="page-bottom-nav"><Link className="text-link" href="/learn">{t("learn")} →</Link><Link className="text-link" href="/">{t("home")} →</Link></div><SiteFooter /></main>;
}
