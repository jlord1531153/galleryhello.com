import Link from "next/link";
import { CollectionCard } from "@/components/collection/collection-card";
import { PreviewGallery } from "@/components/collection/preview-gallery";
import { getCategoryLabel, getRelatedCollections } from "@/lib/collections";
import type { Collection } from "@/lib/types";

export function CollectionContent({ collection }: { collection: Collection }) {
  const related = getRelatedCollections(collection.slug, 4);
  const categoryLabel = getCategoryLabel(collection.category);

  return (
    <div className="container-page py-6 lg:py-9">
      <header className="border-b border-divider pb-8 lg:pb-10">
        {/* Back link — sits on its own row so it reads as navigation
            rather than as part of the title block. */}
        <Link
          href={`/explore/${collection.category}`}
          className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1"
          >
            ←
          </span>
          {categoryLabel}
        </Link>

        {/* Title */}
        <h1 className="mt-5 max-w-3xl font-display text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {collection.title}
        </h1>

        {/* Description on its own row, given a readable measure instead of
            sharing a line with the photo count. */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          {collection.description}
        </p>

        {/* Meta line — the photo count reads as a small stat chip. */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-divider bg-surface px-3 py-1 text-xs tabular-nums text-muted">
            {collection.totalPhotos}{" "}
            {collection.totalPhotos === 1 ? "photo" : "photos"}
          </span>
          {collection.tag ? (
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs uppercase tracking-widest text-accent">
              {collection.tag}
            </span>
          ) : null}
        </div>
      </header>

      <div className="pt-8 lg:pt-10">
        <PreviewGallery
          images={collection.previewImages.length ? collection.previewImages : [collection.coverImage]}
          title={collection.title}
        />
      </div>

      {/* Related collections — omitted entirely when there are none */}
      {related.length > 0 ? (
        <section className="pt-16 lg:pt-24">
          <h2 className="section-heading">You May Also Like</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {related.map((item) => (
              <CollectionCard key={item.slug} collection={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
