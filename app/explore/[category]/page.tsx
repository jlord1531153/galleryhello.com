import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExploreContent } from "@/components/explore/explore-content";
import { getCategories, getCategory } from "@/lib/collections";

type CategoryPageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getCategories().map(({ key }) => ({ category: key }));
}

async function readCategory({ params }: CategoryPageProps) {
  const { category } = await params;
  return getCategory(category) ?? notFound();
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const { slug, name, description } = await readCategory(props);
  const canonical = `/explore/${slug}`;
  return {
    title: name,
    description,
    alternates: { canonical },
    openGraph: { title: name, description, url: canonical },
    twitter: { title: name, description },
  };
}

export default async function CategoryPage(props: CategoryPageProps) {
  return <ExploreContent category={await readCategory(props)} />;
}
