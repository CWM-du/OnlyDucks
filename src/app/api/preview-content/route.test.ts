import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";

describe("preview content RSS fallback", () => {
  beforeEach(() => {
    process.env.CONTENT_PREVIEW_ENABLED = "true";
    process.env.VERCEL_ENV = "preview";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("RSS source unavailable")));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.CONTENT_PREVIEW_ENABLED;
    delete process.env.VERCEL_ENV;
  });

  it("keeps all six sample articles when every RSS source fails", async () => {
    const response = await GET(new NextRequest("https://onlyducks.test/api/preview-content"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.mode).toBe("mock+rss");
    expect(body.persistence).toBe("none");
    expect(body.onlineAvailable).toBe(false);
    expect(body.items).toHaveLength(6);
    expect(body.items.every((item: { isDemo: boolean }) => item.isDemo)).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it.each([
    ["MARKETING", "demo-marketing-01"],
    ["IT", "demo-it-01"],
    ["FULLSTACK", "demo-fullstack-01"],
  ])("returns only %s mock articles for its sector filter", async (sector, firstId) => {
    const response = await GET(new NextRequest(`https://onlyducks.test/api/preview-content?sector=${sector}`));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.items).toHaveLength(2);
    expect(body.items[0].id).toBe(firstId);
    expect(body.items.every((item: { sector: string }) => item.sector === sector)).toBe(true);
    expect(body.onlineAvailable).toBe(false);
  });
});
