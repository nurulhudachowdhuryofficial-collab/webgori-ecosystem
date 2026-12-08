import { NextRequest, NextResponse } from "next/server";
import { readDbAsync } from "@/lib/db";
import { buildDefaultBrandedApp, getDefaultColorScheme } from "@/lib/presets";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const cs = site.colorScheme || getDefaultColorScheme(site.category);
  const appCfg =
    site.brandedApp || buildDefaultBrandedApp(site.name, site.category, cs.primary);

  const manifest = {
    name: appCfg.appName,
    short_name: appCfg.shortName || site.logoText.slice(0, 12),
    description: appCfg.tagline,
    start_url: `/s/${site.slug}/app`,
    scope: `/s/${site.slug}/app`,
    display: "standalone",
    orientation: "portrait",
    background_color: cs.background || "#FFFFFF",
    theme_color: appCfg.accentColor || cs.primary || "#0284C7",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
  };

  return new NextResponse(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
