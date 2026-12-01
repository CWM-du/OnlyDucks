"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { useLocale } from "../../components/locale-provider";

type Sector = "MARKETING" | "IT" | "FULLSTACK";
type Article = { id: string; title: string; summary: string | null; destinationUrl: string; source: string; publishedAt: string | null; sector: Sector; isDemo: boolean };
const sectors: { value: Sector; label: string }[] = [{ value: "MARKETING", label: "Marketing" }, { value: "IT", label: "IT" }, { value: "FULLSTACK", label: "Fullstack" }];

export default function ExplorePage() {
  const { t } = useLocale();
  const [sector, setSector] = useState<Sector | "ALL">("ALL");
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let active = true;
    fetch("/api/preview-content" + (sector === "ALL" ? "" : "?sector=" + sector), { cache: "no-store" })
      .then(async (response) => { if (!response.ok) throw new Error("content unavailable"); return response.json(); })
      .then((data: { items: Article[] }) => { if (active) { setArticles(data.items); setStatus("ready"); } })
      .catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, [sector]);
  const cards = useMemo(() => articles.filter((article) => article.destinationUrl.startsWith("https://")), [articles]);
  return <main className="app-shell explore-page">
    <SiteHeader active="/explore" />
    <section className="page-intro"><p className="eyebrow">ONLYDUCKS · DESCUBRIMIENTO</p><h1>{t("exploreTitle")}</h1><p className="hero-copy">{t("exploreLead")}</p></section>
    <section className="content-hub">
      <div className="content-hub-heading"><div><p className="eyebrow">{t("hybridContent")}</p><h2>{t("articles")}</h2><p>{t("hybridLead")}</p></div><span className="preview-chip">{t("preview")}</span></div>
      <div className="content-sector-filters" aria-label={t("filterSector")}>
        <button className={sector === "ALL" ? "button button-primary" : "button button-secondary"} onClick={() => setSector("ALL")}>{t("allSectors")}</button>
        {sectors.map((item) => <button key={item.value} className={sector === item.value ? "button button-primary" : "button button-secondary"} onClick={() => setSector(item.value)}>{item.label}</button>)}
      </div>
      {status === "loading" && <p role="status">{t("loadingArticles")}</p>}
      {status === "error" && <p role="alert">{t("contentUnavailable")}</p>}
      {status === "ready" && cards.length === 0 && <p>{t("noArticles")}</p>}
      <div className="content-article-grid">{cards.map((article) => <article className="content-article-card" key={article.id}>
        <div className="content-article-meta"><span>{sectors.find((item) => item.value === article.sector)?.label}</span><span>{article.isDemo ? t("sampleContent") : t("onlineContent")}</span></div>
        <h3>{article.title}</h3><p>{article.summary}</p>
        <div className="content-article-footer"><small>{article.source}{article.publishedAt ? " · " + new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(article.publishedAt)) : ""}</small><a href={article.destinationUrl} target="_blank" rel="noopener noreferrer">{t("readOriginal")} ↗</a></div>
      </article>)}</div>
    </section>
    <section className="visual-explore-grid"><article className="visual-explore-card"><span className="visual-card-icon">↗</span><small>02 · EXPLORAR</small><h2>{t("projects")}</h2><p>{t("projectsDescription")}</p></article><article className="visual-explore-card"><span className="visual-card-icon">◎</span><small>03 · EXPLORAR</small><h2>{t("professionals")}</h2><p>{t("professionalsDescription")}</p></article></section>
    <p className="visual-note">{t("hybridDisclaimer")}</p>
    <div className="page-bottom-nav"><Link className="text-link" href="/learn">{t("learn")} →</Link><Link className="text-link" href="/">{t("home")} →</Link></div><SiteFooter />
  </main>;
}
