import type { MetadataRoute } from "next";
import { getCategories, getCollections } from "@/lib/collections";
import { SITE_URL } from "@/lib/site-config";

// A static export has no server to render this route at request time, so
// the route is prerendered into a file during the build.
export const dynamic = "force-static";

/**
 * How many preview images of a collection are listed in the image
 * sitemap. Listing every image would bloat the file without helping:
 * the crawler only needs enough of them to understand the page.
 */
const IMAGES_PER_COLLECTION = 5;

export default function sitemap(): MetadataRoute.Sitemap {
  // The build timestamp marks the static pages as freshly touched. The
  // collection and category pages carry their own real dates instead.
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // A category page lists the collections filed under it, so its date is
  // the date of the newest collection it shows.
  const categoryRoutes: MetadataRoute.Sitemap = getCategories().map(
    ({ key }) => {
      const newest = getCollections()
        .filter((collection) => collection.category === key)
        .reduce<string | undefined>(
          (latest, collection) =>
            latest === undefined || collection.publishedAt > latest
              ? collection.publishedAt
              : latest,
          undefined,
        );

      return {
        url: `${SITE_URL}/explore/${key}`,
        lastModified: newest ? new Date(newest) : now,
        changeFrequency: "weekly",
        priority: 0.7,
      };
    },
  );

  const collectionRoutes: MetadataRoute.Sitemap = getCollections().map(
    (collection) => ({
      url: `${SITE_URL}/collections/${collection.slug}`,
      lastModified: new Date(collection.publishedAt),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        collection.coverImage,
        ...collection.previewImages.slice(0, IMAGES_PER_COLLECTION),
      ],
    }),
  );

  return [...staticRoutes, ...categoryRoutes, ...collectionRoutes];
}
