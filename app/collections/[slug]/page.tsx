import type { Metadata } from "next";
import { CollectionContent } from "@/components/collection/collection-content";
import { getCollectionOrNotFound } from "@/lib/collection-lookup";
import {
  getCollectionBySlug,
  getCategoryLabel,
  getCollections,
} from "@/lib/collections";
import { SITE_URL } from "@/lib/site-config";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Every collection is known at build time, so each detail page is
 * prerendered ahead of the request.
 */
export function generateStaticParams() {
  return getCollections().map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return { title: "Collection Not Found" };
  }

  const title = `${collection.title} — ${getCategoryLabel(collection.category)}`;

  return {
    title,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      type: "article",
      title,
      description: collection.description,
      url: `${SITE_URL}/collections/${collection.slug}`,
      images: [
        {
          url: collection.coverImage,
          width: 900,
          height: 1200,
          alt: `${collection.title} collection cover`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: collection.description,
      images: [collection.coverImage],
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;

  const collection = getCollectionOrNotFound(slug);
  return <CollectionContent collection={collection} />;
}
