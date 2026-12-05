import Image from "next/image";
import Link from "next/link";
import categories from "@/data/category.json";
import type { CollectionSummary } from "@/lib/types";

interface CollectionCardProps {
  collection: CollectionSummary;
  showCategory?: boolean;
  /** `priority` for above-the-fold cards on the home page. */
  priority?: boolean;
  sizes?: string;
}

export function CollectionCard({
  collection,
  showCategory = true,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",
}: CollectionCardProps) {
  const { slug, title, category, coverImage, totalPhotos, tag } = collection;

  const label = categories.find((item) => item.slug === category)?.name ?? category;

  return (
    <Link
      href={`/collections/${slug}`}
      className="group block"
      aria-label={`${title} — ${label}`}
    >
      <div className="media-3x4 overflow-hidden rounded-xl border border-divider transition-colors group-hover:border-accent/50">
        <Image
          src={coverImage}
          alt={`${title} collection cover`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {tag ? (
          <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[0.6875rem] uppercase tracking-widest text-accent backdrop-blur-sm">
            {tag}
          </span>
        ) : null}
      </div>

      <div className="mt-3">
        <h3 className="line-clamp-2 font-display text-base leading-snug text-foreground transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-1 text-xs text-muted">
          {showCategory && <>{label} · </>}{totalPhotos} {totalPhotos === 1 ? "photo" : "photos"}
        </p>
      </div>
    </Link>
  );
}
