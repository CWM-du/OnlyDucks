CREATE TYPE "ContentSector" AS ENUM ('MARKETING', 'IT', 'FULLSTACK');
ALTER TABLE "ContentItem" ADD COLUMN "sector" "ContentSector";
ALTER TABLE "ContentItem" ADD COLUMN "isDemo" BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX "ContentItem_sector_publishedAt_idx" ON "ContentItem"("sector", "publishedAt");
CREATE INDEX "ContentItem_isDemo_sector_idx" ON "ContentItem"("isDemo", "sector");

INSERT INTO "ContentItem" ("id","type","sector","isDemo","title","summary","destinationUrl","source","publishedAt","createdAt","updatedAt") VALUES
('preview-marketing-001','ARTICLE','MARKETING',true,'Cómo construir una estrategia de contenidos B2B','Artículo de demostración: define audiencia, objetivos, pilares editoriales y métricas para evaluar una estrategia de contenidos B2B.','https://example.com/onlyducks-demo/marketing-content-strategy','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '2 days',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP),
('preview-marketing-002','ARTICLE','MARKETING',true,'SEO y analítica: medir lo que realmente importa','Artículo de demostración: una introducción a la intención de búsqueda, el rendimiento orgánico y las métricas de conversión.','https://example.com/onlyducks-demo/marketing-seo-analytics','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '5 days',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP),
('preview-it-001','ARTICLE','IT',true,'Fundamentos de cloud y operaciones fiables','Artículo de demostración: conceptos de infraestructura cloud, observabilidad, disponibilidad y gestión de incidentes.','https://example.com/onlyducks-demo/it-cloud-operations','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '1 day',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP),
('preview-it-002','ARTICLE','IT',true,'Ciberseguridad práctica para equipos técnicos','Artículo de demostración: gestión de parches, mínimo privilegio, copias de seguridad y respuesta ante incidentes.','https://example.com/onlyducks-demo/it-security','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '4 days',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP),
('preview-fullstack-001','ARTICLE','FULLSTACK',true,'Diseñar APIs robustas con TypeScript','Artículo de demostración: validación, contratos, errores consistentes y pruebas para APIs mantenibles.','https://example.com/onlyducks-demo/fullstack-typescript-apis','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '3 days',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP),
('preview-fullstack-002','ARTICLE','FULLSTACK',true,'React y Next.js: patrones para aplicaciones escalables','Artículo de demostración: composición de componentes, renderizado en servidor y separación entre UI y datos.','https://example.com/onlyducks-demo/fullstack-nextjs','OnlyDucks Demo',CURRENT_TIMESTAMP - INTERVAL '6 days',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP)
ON CONFLICT ("source","externalId") DO NOTHING;
