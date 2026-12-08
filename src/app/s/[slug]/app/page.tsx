import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { buildDefaultBrandedApp, getDefaultColorScheme } from "@/lib/presets";
import { BrandedClientAppView } from "@/components/BrandedClientAppView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return { title: "App Not Found" };
  const cs = site.colorScheme || getDefaultColorScheme(site.category);
  const appCfg =
    site.brandedApp || buildDefaultBrandedApp(site.name, site.category, cs.primary);
  return {
    title: `${appCfg.appName} — Official Mobile App`,
    description: appCfg.tagline,
    manifest: `/s/${site.slug}/app/manifest.webmanifest`,
    appleWebApp: {
      capable: true,
      title: appCfg.shortName,
      statusBarStyle: "default",
    },
  };
}

export default async function BrandedClientAppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) notFound();

  const owner = db.users.find((u) => u.id === site.ownerId);
  const ownerPlan = owner?.planId || "pro";

  return (
    <BrandedClientAppView
      site={sanitizePublicSite(site)}
      ownerPlan={ownerPlan}
    />
  );
}
