import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllResources,
  getRelatedResources,
  getResourceBySlug,
} from "@/lib/data";
import { ResourceDetailClient } from "@/components/ResourceDetailClient";

export function generateStaticParams() {
  return getAllResources().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getResourceBySlug(slug);
  if (!item) {
    return { title: "સામગ્રી મળી નથી | Resource Not Found" };
  }
  return {
    title: item.title,
    description:
      item.summary ||
      `${item.title} — અતુલ જાદવ શૈક્ષણિક પોર્ટલ (મૂળ સ્ત્રોત: atuljadav.blogspot.com)`,
    openGraph: {
      title: item.title,
      description: item.summary,
      type: "article",
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getResourceBySlug(slug);
  if (!item) {
    notFound();
  }
  const related = getRelatedResources(item, 4);

  return <ResourceDetailClient item={item} related={related} />;
}
