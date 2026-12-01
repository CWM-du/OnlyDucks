import { NextRequest, NextResponse } from "next/server";
import { getMockPreviewArticles, type PreviewSector } from "../../../modules/preview-content/mock-repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const feeds: { sector: PreviewSector; label: string; url: string }[] = [
  { sector: "MARKETING", label: "Google News · Marketing", url: "https://news.google.com/rss/search?q=marketing+digital&hl=es&gl=ES&ceid=ES:es" },
  { sector: "IT", label: "Google News · IT", url: "https://news.google.com/rss/search?q=tecnologia+IT+cloud+ciberseguridad&hl=es&gl=ES&ceid=ES:es" },
  { sector: "FULLSTACK", label: "Google News · Fullstack", url: "https://news.google.com/rss/search?q=desarrollo+web+fullstack+JavaScript&hl=es&gl=ES&ceid=ES:es" },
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

function parseItems(xml: string, feed: (typeof feeds)[number]) {
  return [...xml.matchAll(/<item(?:\\s[^>]*)?>([\\s\\S]*?)<\\/item>/gi)].slice(0, 8).map((match, index) => {
    const item = match[1];
    const title = tag(item, "title");
    const link = tag(item, "link");
    const description = tag(item, "description").slice(0, 360);
    const pubDate = tag(item, "pubDate");
    const date = pubDate ? new Date(pubDate) : null;
    return {
      id: "rss-" + feed.sector.toLowerCase() + "-" + index + "-" + encodeURIComponent(link).slice(0, 40),
      title, summary: description, destinationUrl: link, source: feed.label,
      publishedAt: date && !Number.isNaN(date.getTime()) ? date.toISOString() : new Date().toISOString(),
      sector: feed.sector, isDemo: false,
    };
  }).filter((item) => item.title && /^https:\\/\\//i.test(item.destinationUrl) && item.destinationUrl.length < 2048);
}

async function getOnlineArticles() {
  const results = await Promise.all(feeds.map(async (feed) => {
    try {
      const response = await fetch(feed.url, {
        headers: { "User-Agent": "OnlyDucksPreview/1.0 (+content feed)" },
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      });
      if (!response.ok) return [];
      return parseItems(await response.text(), feed);
    } catch {
      return [];
    }
  }));
  return results.flat();
}

export async function GET(request: NextRequest) {
  if (!previewEnabled()) return NextResponse.json({ error: "Preview content is disabled." }, { status: 404 });
  const requestedSector = request.nextUrl.searchParams.get("sector");
  const valid: PreviewSector[] = ["MARKETING", "IT", "FULLSTACK"];
  if (requestedSector && !valid.includes(requestedSector as PreviewSector)) {
    return NextResponse.json({ error: "Invalid sector." }, { status: 400 });
  }

  const mockItems = getMockPreviewArticles(requestedSector as PreviewSector | undefined);
  const onlineItems = (await getOnlineArticles()).filter((item) => !requestedSector || item.sector === requestedSector);
  const items = [...mockItems, ...onlineItems].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return NextResponse.json({
    items,
    mode: "mock+rss",
    persistence: "none",
    onlineAvailable: onlineItems.length > 0,
  }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST() {
  if (!previewEnabled()) return NextResponse.json({ error: "Preview content is disabled." }, { status: 404 });
  return NextResponse.json({
    error: "Mock mode does not persist synchronized content. RSS items are fetched on demand.",
    mode: "mock+rss",
    persistence: "none",
  }, { status: 501 });
}
