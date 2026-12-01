"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "es" | "en" | "fr" | "it" | "de";

const messages = {
  es: { home: "Inicio", explore: "Explorar", learn: "Aprender", mentors: "Patos expertos", profile: "Mi perfil", language: "Idioma", preview: "Vista previa", exploreTitle: "Explora el mundo profesional", exploreLead: "Artículos, proyectos y profesionales para descubrir nuevas oportunidades.", articles: "Artículos", projects: "Proyectos", professionals: "Profesionales", learnTitle: "Aprende con nuestros Patos expertos", learnLead: "Orientación práctica para avanzar en tu carrera.", interview: "Entrevistas de trabajo", salary: "Salario y condiciones", contracts: "Contratos", labor: "Derecho laboral", ask: "Consultar al Pato", chatTitle: "Tu espacio de consulta", chatLead: "Esta conversación es una vista previa preparada para conectar el servicio de Oscar.", loading: "El agente está preparando una respuesta…", answer: "Respuesta de ejemplo", error: "No se pudo completar la consulta. Inténtalo de nuevo cuando el servicio esté conectado.", sources: "Fuentes y referencias", pending: "Conexión pendiente", send: "Enviar consulta", placeholder: "Escribe tu pregunta…", sample: "Contenido de demostración. No constituye asesoramiento profesional." },
  en: { home: "Home", explore: "Explore", learn: "Learn", mentors: "Expert Ducks", profile: "My profile", language: "Language", preview: "Preview", exploreTitle: "Explore the professional world", exploreLead: "Articles, projects and professionals to discover new opportunities.", articles: "Articles", projects: "Projects", professionals: "Professionals", learnTitle: "Learn with our Expert Ducks", learnLead: "Practical guidance to move your career forward.", interview: "Job interviews", salary: "Salary and conditions", contracts: "Contracts", labor: "Employment law", ask: "Ask the Duck", chatTitle: "Your consultation space", chatLead: "This conversation is a preview prepared for Oscar's service integration.", loading: "The agent is preparing an answer…", answer: "Sample answer", error: "The request could not be completed. Try again when the service is connected.", sources: "Sources and references", pending: "Connection pending", send: "Send question", placeholder: "Write your question…", sample: "Demo content. It is not professional advice." },
  fr: { home: "Accueil", explore: "Explorer", learn: "Apprendre", mentors: "Canards experts", profile: "Mon profil", language: "Langue", preview: "Aperçu", exploreTitle: "Explorez le monde professionnel", exploreLead: "Articles, projets et professionnels pour découvrir de nouvelles opportunités.", articles: "Articles", projects: "Projets", professionals: "Professionnels", learnTitle: "Apprenez avec nos Canards experts", learnLead: "Des conseils pratiques pour faire avancer votre carrière.", interview: "Entretiens d'embauche", salary: "Salaire et conditions", contracts: "Contrats", labor: "Droit du travail", ask: "Consulter le Canard", chatTitle: "Votre espace de consultation", chatLead: "Cette conversation est un aperçu préparé pour connecter le service d'Oscar.", loading: "L'agent prépare une réponse…", answer: "Réponse exemple", error: "La demande n'a pas abouti. Réessayez lorsque le service sera connecté.", sources: "Sources et références", pending: "Connexion en attente", send: "Envoyer la question", placeholder: "Écrivez votre question…", sample: "Contenu de démonstration. Ne constitue pas un conseil professionnel." },
  it: { home: "Home", explore: "Esplora", learn: "Impara", mentors: "Anatre esperte", profile: "Il mio profilo", language: "Lingua", preview: "Anteprima", exploreTitle: "Esplora il mondo professionale", exploreLead: "Articoli, progetti e professionisti per scoprire nuove opportunità.", articles: "Articoli", projects: "Progetti", professionals: "Professionisti", learnTitle: "Impara con le nostre Anatre esperte", learnLead: "Consigli pratici per far crescere la tua carriera.", interview: "Colloqui di lavoro", salary: "Stipendio e condizioni", contracts: "Contratti", labor: "Diritto del lavoro", ask: "Chiedi all'Anatra", chatTitle: "Il tuo spazio di consulenza", chatLead: "Questa conversazione è un'anteprima predisposta per collegare il servizio di Oscar.", loading: "L'agente sta preparando una risposta…", answer: "Risposta di esempio", error: "Impossibile completare la richiesta. Riprova quando il servizio sarà collegato.", sources: "Fonti e riferimenti", pending: "Connessione in attesa", send: "Invia domanda", placeholder: "Scrivi la tua domanda…", sample: "Contenuto dimostrativo. Non costituisce consulenza professionale." },
  de: { home: "Startseite", explore: "Entdecken", learn: "Lernen", mentors: "Experten-Enten", profile: "Mein Profil", language: "Sprache", preview: "Vorschau", exploreTitle: "Entdecke die Berufswelt", exploreLead: "Artikel, Projekte und Fachleute für neue Möglichkeiten.", articles: "Artikel", projects: "Projekte", professionals: "Fachleute", learnTitle: "Lerne mit unseren Experten-Enten", learnLead: "Praktische Orientierung für deine berufliche Entwicklung.", interview: "Bewerbungsgespräche", salary: "Gehalt und Bedingungen", contracts: "Verträge", labor: "Arbeitsrecht", ask: "Ente fragen", chatTitle: "Dein Beratungsbereich", chatLead: "Dieses Gespräch ist eine Vorschau zur späteren Verbindung von Oscars Dienst.", loading: "Der Agent bereitet eine Antwort vor…", answer: "Beispielantwort", error: "Die Anfrage konnte nicht abgeschlossen werden. Versuche es erneut, sobald der Dienst verbunden ist.", sources: "Quellen und Referenzen", pending: "Verbindung ausstehend", send: "Frage senden", placeholder: "Schreibe deine Frage…", sample: "Demoinhalt. Keine professionelle Beratung." }
} as const;

type MessageKey = keyof typeof messages.es;
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void; t: (key: MessageKey) => string } | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  useEffect(() => {
    const saved = window.localStorage.getItem("onlyducks-locale") as Locale | null;
    if (saved && saved in messages) setLocaleState(saved);
  }, []);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("onlyducks-locale", next);
    document.documentElement.lang = next;
  };
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const value = useMemo(() => ({ locale, setLocale, t: (key: MessageKey) => messages[locale][key] }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used within LocaleProvider");
  return value;
}
