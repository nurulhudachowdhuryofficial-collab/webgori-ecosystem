import { NextRequest, NextResponse } from "next/server";
import { readDbAsync } from "@/lib/db";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) {
    return new NextResponse("Store not found", { status: 404 });
  }

  const safeCdata = (v: string) => String(v || "").replace(/]]>/g, "]]]]><![CDATA[>");
  const escXml = (v: string) =>
    String(v || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  const host = (req.headers.get("host") || "webgori-ecosystem.vercel.app").replace(/[^a-zA-Z0-9.:-]/g, "");
  const proto = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
  const origin = `${proto}://${host}`;
  const itemsXml = site.products
    .map(
      (p) => `
    <item>
      <g:id>${escXml(p.id)}</g:id>
      <g:title><![CDATA[${safeCdata(p.name)}]]></g:title>
      <g:description><![CDATA[${safeCdata(p.description)}]]></g:description>
      <g:link>${escXml(`${origin}/s/${site.slug}/p/${p.slug}`)}</g:link>
      <g:image_link>${escXml(p.images[0] || "")}</g:image_link>
      <g:availability>${p.stock > 0 ? "in stock" : "out of stock"}</g:availability>
      <g:price>${Number(p.price) || 0} BDT</g:price>
      <g:brand><![CDATA[${safeCdata(site.name)}]]></g:brand>
      <g:condition>new</g:condition>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title><![CDATA[${safeCdata(site.name)} Product Catalog]]></title>
    <link>${escXml(`${origin}/s/${site.slug}`)}</link>
    <description><![CDATA[Dynamic Meta & Google Product Feed powered by Webgori]]></description>${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
