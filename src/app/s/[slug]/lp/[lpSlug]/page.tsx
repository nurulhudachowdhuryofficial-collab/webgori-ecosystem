import { notFound } from "next/navigation";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { LandingPageView } from "@/components/LandingPageView";

export const dynamic = "force-dynamic";

export default async function StoreLandingPage({
  params,
}: {
  params: Promise<{ slug: string; lpSlug: string }>;
}) {
  const { slug, lpSlug } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  const lp = site.landingPages.find(
    (l) => l.slug === lpSlug || l.id === lpSlug
  );
  if (!lp || lp.status === "archived") return notFound();

  return <LandingPageView site={sanitizePublicSite(site)} lp={lp} />;
}
