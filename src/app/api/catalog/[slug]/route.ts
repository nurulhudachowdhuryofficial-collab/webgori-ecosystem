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

  const origin = req.headers.get("origin") || "https://webgori.vercel.app";
  const itemsXml = site.products
    .map(
      (p) => `
    <item>
      <g:id>${p.id}</g:id>
      <g:title><![CDATA[${p.name}]]></g:title>
      <g:description><![CDATA[${p.description}]]></g:description>
      <g:link>${origin}/s/${site.slug}/p/${p.slug}</g:link>
      <g:image_link>${p.images[0] || ""}</g:image_link>
      <g:availability>${p.stock > 0 ? "in stock" : "out of stock"}</g:availability>
      <g:price>${p.price} BDT</g:price>
      <g:brand><![CDATA[${site.name}]]></g:brand>
      <g:condition>new</g:condition>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title><![CDATA[${site.name} Product Catalog]]></title>
    <link>${origin}/s/${site.slug}</link>
    <description><![CDATA[Dynamic Meta & Google Product Feed powered by Webgori]]></description>${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
