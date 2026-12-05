import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { StorefrontView } from "@/components/StorefrontView";

export const dynamic = "force-dynamic";

export default async function TenantStorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  return <StorefrontView initialSite={site} />;
}
