import Link from "next/link";
import { CollectionGrid } from "@/components/collection/collection-grid";
import { getFeaturedCollections, getLatestCollections } from "@/lib/collections";

export default function HomePage() {
  const featured = getFeaturedCollections();
  const latest = getLatestCollections();
  const recentlyAdded = latest.filter((collection) => !collection.featured).slice(0, 8);
  const hasFeatured = featured.length > 0;

  return (
    <>
      <section className="container-page pt-7 pb-9 sm:pt-10">
        <h1 className="mb-5 font-display text-3xl tracking-tight sm:text-4xl">
          {hasFeatured ? "Featured collections" : "Recently added"}
        </h1>
        <CollectionGrid collections={hasFeatured ? featured : recentlyAdded} priorityCount={2} />
      </section>

      {hasFeatured && recentlyAdded.length > 0 && (
        <section className="container-page py-10 lg:py-12">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Recently added</h2>
            <Link href="/explore" className="text-sm text-accent underline-offset-4 hover:underline">View all {latest.length} collections <span aria-hidden="true">→</span></Link>
          </div>
          <CollectionGrid collections={recentlyAdded} />
        </section>
      )}
    </>
  );
}
