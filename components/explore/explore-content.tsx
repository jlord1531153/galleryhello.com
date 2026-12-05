import { Suspense } from "react";
import { ExploreBrowser } from "@/components/explore/explore-browser";
import { getCollections } from "@/lib/collections";
import type { Category } from "@/lib/types";

export function ExploreContent({ category }: { category?: Category }) {
  const collections = getCollections()
    .filter((item) => !category || item.category === category.slug)
    .map(({ slug, title, category, coverImage, totalPhotos, tag }) => ({
      slug, title, category, coverImage, totalPhotos, tag,
    }));

  return (
    <div className="container-page py-8 lg:py-10">
      <h1 className="font-display text-4xl tracking-tight sm:text-5xl">{category?.name ?? "All collections"}</h1>
      {category && <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{category.description}</p>}
      <Suspense fallback={<p className="mt-4 text-muted">Loading collections…</p>}>
        <ExploreBrowser collections={collections} showCategory={!category} />
      </Suspense>
    </div>
  );
}
