export type PreviewSector = "MARKETING" | "IT" | "FULLSTACK";

export type PreviewArticle = {
  id: string;
  title: string;
  summary: string;
  destinationUrl: string;
  source: string;
  publishedAt: string;
  sector: PreviewSector;
  isDemo: boolean;
};

const sampleArticles: PreviewArticle[] = [
  {
    id: "demo-marketing-01",
    title: "Marketing de contenidos: cómo construir una estrategia útil",
    summary: "Una guía práctica para definir audiencias, objetivos editoriales y métricas que conecten el contenido con resultados de negocio.",
    destinationUrl: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    source: "OnlyDucks · Ejemplo de Marketing",
    publishedAt: "2026-11-18T09:00:00.000Z",
    sector: "MARKETING",
    isDemo: true,
  },
  {
    id: "demo-marketing-02",
    title: "SEO técnico: fundamentos para mejorar la experiencia de búsqueda",
    summary: "Repaso de rastreo, indexación, datos estructurados y rendimiento como piezas de una estrategia de visibilidad sostenible.",
    destinationUrl: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    source: "OnlyDucks · Ejemplo de Marketing",
    publishedAt: "2026-11-12T09:00:00.000Z",
    sector: "MARKETING",
    isDemo: true,
  },
  {
    id: "demo-it-01",
    title: "Ciberseguridad: principios básicos para proteger aplicaciones web",
    summary: "Controles esenciales para gestionar sesiones, validar entradas, proteger secretos y reducir la superficie de ataque.",
    destinationUrl: "https://owasp.org/www-project-top-ten/",
    source: "OnlyDucks · Ejemplo de IT",
    publishedAt: "2026-11-20T09:00:00.000Z",
    sector: "IT",
    isDemo: true,
  },
  {
    id: "demo-it-02",
    title: "Cloud computing: conceptos para diseñar servicios resilientes",
    summary: "Una introducción a escalabilidad, observabilidad, tolerancia a fallos y responsabilidad compartida en la nube.",
    destinationUrl: "https://learn.microsoft.com/en-us/azure/reliability/",
    source: "OnlyDucks · Ejemplo de IT",
    publishedAt: "2026-11-14T09:00:00.000Z",
    sector: "IT",
    isDemo: true,
  },
  {
    id: "demo-fullstack-01",
    title: "Fullstack moderno: cómo separar responsabilidades entre frontend y backend",
    summary: "Patrones para organizar interfaces, endpoints, validación y acceso a datos sin acoplar las distintas capas.",
    destinationUrl: "https://nextjs.org/docs/app/building-your-application",
    source: "OnlyDucks · Ejemplo de Fullstack",
    publishedAt: "2026-11-21T09:00:00.000Z",
    sector: "FULLSTACK",
    isDemo: true,
  },
  {
    id: "demo-fullstack-02",
    title: "APIs web: diseño de contratos claros y mantenibles",
    summary: "Buenas prácticas para diseñar recursos HTTP, códigos de estado, validación, errores y compatibilidad evolutiva.",
    destinationUrl: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
    source: "OnlyDucks · Ejemplo de Fullstack",
    publishedAt: "2026-11-10T09:00:00.000Z",
    sector: "FULLSTACK",
    isDemo: true,
  },
];

export function getMockPreviewArticles(sector?: PreviewSector): PreviewArticle[] {
  return sampleArticles.filter((article) => !sector || article.sector === sector);
}
