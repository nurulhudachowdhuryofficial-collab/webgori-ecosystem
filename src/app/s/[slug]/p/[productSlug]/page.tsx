import { notFound } from "next/navigation";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { ProductDetailView } from "@/components/ProductDetailView";

export const dynamic = "force-dynamic";

export default async function StoreProductPage({
  params,
}: {
  params: Promise<{ slug: string; productSlug: string }>;
}) {
  const { slug, productSlug } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  const product = site.products.find(
    (p) => p.slug === productSlug || p.id === productSlug
  );
  if (!product) return notFound();

  return <ProductDetailView site={sanitizePublicSite(site)} product={product} />;
}
