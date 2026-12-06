import { notFound } from "next/navigation";
import { readDbAsync, sanitizePublicSite } from "@/lib/db";
import { ThankYouView } from "@/components/ThankYouView";

export const dynamic = "force-dynamic";

export default async function StoreThankYouPage({
  params,
}: {
  params: Promise<{ slug: string; orderId: string }>;
}) {
  const { slug, orderId } = await params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) return notFound();

  const order = site.orders.find(
    (o) => o.id === orderId || o.orderNumber === orderId
  );
  if (!order) return notFound();

  return <ThankYouView site={sanitizePublicSite(site)} initialOrder={order} />;
}
