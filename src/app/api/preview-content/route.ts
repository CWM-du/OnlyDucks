import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/db/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const feeds = [
  { sector: "MARKETING" as const, label: "Google News · Marketing", url: "https://news.google.com/rss/search?q=marketing+digital&hl=es&gl=ES&ceid=ES:es" },
  { sector: "IT" as const, label: "Google News · IT", url: "https://news.google.com/rss/search?q=tecnologia+IT+cloud+ciberseguridad&hl=es&gl=ES&ceid=ES:es" },
  { sector: "FULLSTACK" as const, label: "Google News · Fullstack", url: "https://news.google.com/rss/search?q=desarrollo+web+fullstack+JavaScript&hl=es&gl=ES&ceid=ES:es" },
];

function previewEnabled() {
  return process.env.CONTENT_PREVIEW_ENABLED === "true" &&
    (process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development");
}
function decodeXml(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
}
function tag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match ? decodeXml(match[1].replace(/<[^>]+>/g, " ").replace(/\\s+/g, " ")).slice(0, 900) : "";
}
function parseItems(xml: string) {
  return [...xml.matchAll(/<item(?:\\s[^>]*)?>([\\s\\S]*?)</item>/gi)].slice(0, 12).map((match) => {
    const item = match[1];
    const title = tag(item, "title");
    const link = tag(item, "link");
    const guid = tag(item, "guid") || link;
    const description = tag(item, "description").replace(/<[^>]+>/g, " ").slice(0, 360);
    const pubDate = tag(item, "pubDate");
    return { title, link, guid, description, publishedAt: pubDate ? new Date(pubDate) : null };
  }).filter((item) => item.title && /^https:\/\//i.test(item.link) && item.link.length < 2048);
}

export async function GET(request: NextRequest) {
  if (!previewEnabled()) return NextResponse.json({ error: "Preview content is disabled." }, { status: 404 });
  const sector = request.nextUrl.searchParams.get("sector");
  const valid = ["MARKETING", "IT", "FULLSTACK"];
  if (sector && !valid.includes(sector)) return NextResponse.json({ error: "Invalid sector." }, { status: 400 });
  try {
    const items = await prisma.contentItem.findMany({
      where: { type: "ARTICLE", sector: sector ? sector as "MARKETING" | "IT" | "FULLSTACK" : { in: valid as ("MARKETING" | "IT" | "FULLSTACK")[] } },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 60,
      select: { id: true, title: true, summary: true, destinationUrl: true, source: true, publishedAt: true, sector: true, isDemo: true },
    });
    return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Preview database is not configured. Set a dedicated preview DATABASE_URL and apply migrations." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!previewEnabled()) return NextResponse.json({ error: "Preview content is disabled." }, { status: 404 });
  const secret = process.env.CONTENT_SYNC_SECRET;
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const results = [];
  for (const feed of feeds) {
    try {
      const response = await fetch(feed.url, { headers: { "User-Agent": "OnlyDucksPreview/1.0 (+content feed)" }, signal: AbortSignal.timeout(9000), cache: "no-store" });
      if (!response.ok) throw new Error("Feed unavailable");
      const xml = await response.text();
      const items = parseItems(xml);
      for (const item of items) {
        const externalId = item.guid || item.link;
        await prisma.contentItem.upsert({
          where: { source_externalId: { source: feed.label, externalId } },
          create: { type: "ARTICLE", sector: feed.sector, isDemo: false, title: item.title, summary: item.description || null, destinationUrl: item.link, source: feed.label, externalId, publishedAt: item.publishedAt && !Number.isNaN(item.publishedAt.getTime()) ? item.publishedAt : null },
          update: { title: item.title, summary: item.description || null, destinationUrl: item.link, publishedAt: item.publishedAt && !Number.isNaN(item.publishedAt.getTime()) ? item.publishedAt : null },
        });
      }
      results.push({ sector: feed.sector, imported: items.length });
    } catch {
      results.push({ sector: feed.sector, imported: 0, warning: "Source temporarily unavailable" });
    }
  }
  return NextResponse.json({ results });
}
