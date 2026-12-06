import { notFound } from "next/navigation";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { StorefrontView } from "@/components/StorefrontView";

export const dynamic = "force-dynamic";

export default async function TenantStorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  return <StorefrontView initialSite={sanitizePublicSite(site)} />;
}
