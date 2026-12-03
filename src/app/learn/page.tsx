"use client";

import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { useLocale } from "../../components/locale-provider";

const ducks = [
  { slug: "entrevistas", key: "interview" as const, image: "/Ducks/agents/interviewer.png", tone: "duck-interview", intro: "Practica entrevistas, respuestas y comunicación profesional." },
  { slug: "salario", key: "salary" as const, image: "/Ducks/agents/salary.png", tone: "duck-salary", intro: "Prepara conversaciones salariales y evalúa condiciones." },
  { slug: "contratos", key: "contracts" as const, image: "/Ducks/agents/contract.png", tone: "duck-contracts", intro: "Comprende tipos de contrato y cláusulas habituales." },
  { slug: "derecho-laboral", key: "labor" as const, image: "/Ducks/agents/marketing.png", tone: "duck-labor", intro: "Explora derechos y obligaciones en el trabajo." },
];

export default function LearnPage() {
  const { t } = useLocale();
  return <main className="app-shell learn-page"><SiteHeader active="/learn" /><section className="page-intro"><p className="eyebrow">ONLYDUCKS · APRENDIZAJE</p><h1>{t("learnTitle")}</h1><p className="hero-copy">{t("learnLead")}</p></section><section className="duck-grid">{ducks.map((duck, index) => <article className="duck-card" key={duck.slug}><div className="duck-card-art"><img src={duck.image} alt={t(duck.key)} loading="lazy" decoding="async" /><span>0{index+1}</span></div><div className="duck-card-copy"><p className="eyebrow">PATO EXPERTO</p><h2>{t(duck.key)}</h2><p>{duck.intro}</p><Link className="button button-primary" href={"/mentors/"+duck.slug}>{t("ask")} →</Link></div></article>)}</section><p className="learn-disclaimer">{t("sample")} · Jurisdicción de referencia pendiente de confirmación por el cliente.</p><SiteFooter /></main>;
}
