"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { SiteHeader } from "../../../components/site-header";
import { SiteFooter } from "../../../components/site-footer";
import { useLocale } from "../../../components/locale-provider";

const profiles = {
  entrevistas: { key: "interview" as const, image: "/ducks/interview.svg", about: "Practica entrevistas técnicas y conductuales, estructura respuestas y prepara ejemplos de experiencia." },
  salario: { key: "salary" as const, image: "/ducks/salary.svg", about: "Prepara negociaciones, compara componentes salariales y organiza preguntas sobre condiciones." },
  contratos: { key: "contracts" as const, image: "/ducks/contracts.svg", about: "Identifica conceptos contractuales, cláusulas y preguntas que conviene aclarar antes de firmar." },
  "derecho-laboral": { key: "labor" as const, image: "/ducks/contract.png.png", about: "Consulta conceptos generales sobre derechos, obligaciones y relaciones laborales." },
};

export default function MentorDetailPage() {
  const params = useParams<{ slug: string }>();
  const profile = profiles[params.slug as keyof typeof profiles];
  const { t } = useLocale();
  const [question, setQuestion] = useState("");
  const [state, setState] = useState<"idle"|"loading"|"answer"|"error">("idle");
  if (!profile) return <main className="app-shell"><SiteHeader /><section className="page-intro"><h1>Agente no encontrado</h1><Link href="/learn">Volver a Aprender</Link></section><SiteFooter /></main>;
  function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); if (!question.trim()) return; setState("loading"); window.setTimeout(() => setState("answer"), 650); }
  return <main className="app-shell mentor-detail-page"><SiteHeader active="/learn" /><section className="mentor-detail-hero"><img src={profile.image} alt="" /><div><p className="eyebrow">PATO EXPERTO · PREVIEW</p><h1>{t(profile.key)}</h1><p>{profile.about}</p><span className="preview-chip">{t("pending")}</span></div></section><section className="mentor-chat-shell"><div className="mentor-chat-heading"><div><p className="eyebrow">{t("chatTitle")}</p><h2>{t("ask")}</h2><p>{t("chatLead")}</p></div><span className="preview-chip">DEMO</span></div><div className="mentor-chat-message"><strong>OnlyDucks · {t(profile.key)}</strong><p>{t("sample")}</p></div>{state === "loading" && <div className="mentor-chat-message" aria-live="polite">{t("loading")}</div>}{state === "answer" && <div className="mentor-chat-message"><strong>{t("answer")}</strong><p>{t("sample")}</p><h3>{t("sources")}</h3><p>—</p></div>}{state === "error" && <p role="alert">{t("error")}</p>}<form className="mentor-chat-form" onSubmit={submit}><label htmlFor="mentor-question">{t("placeholder")}</label><textarea id="mentor-question" value={question} onChange={event=>setQuestion(event.target.value)} rows={3} /><button className="button button-primary" disabled={!question.trim() || state==="loading"}>{t("send")} →</button></form><p className="learn-disclaimer">{t("sample")} {t("pending")}. No se envían mensajes a ningún servicio.</p></section><SiteFooter /></main>;
}
