import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPreview } from "@/components/preview/ProjectDetailPreview";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) return { title: content.notFoundPage.seo.metaTitle };

  return {
    title: project.seo.metaTitle,
    description: project.seo.metaDescription,
    keywords: project.seo.keywords,
    openGraph: {
      title: project.seo.ogTitle,
      description: project.seo.ogDescription,
      images: project.seo.ogImage ? [project.seo.ogImage] : undefined,
    },
    robots: project.seo.robots,
  };
}

export default async function ProjectPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetailPreview content={content} project={project} />;
}
