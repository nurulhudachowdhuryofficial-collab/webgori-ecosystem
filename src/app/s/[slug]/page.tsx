import { notFound } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { StorefrontView } from "@/components/StorefrontView";

export const dynamic = "force-dynamic";

export default async function TenantStorePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  const user = await getAuthenticatedUser();
  const isOwner = Boolean(
    user && (user.id === site.ownerId || user.role === "super_admin")
  );

  return (
    <StorefrontView
      initialSite={sanitizePublicSite(site)}
      isOwner={isOwner}
      initialEditMode={isOwner && sp?.edit === "1"}
    />
  );
}
