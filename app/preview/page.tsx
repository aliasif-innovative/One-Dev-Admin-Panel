import type { Metadata } from "next";
import { LiveSitePreview } from "@/components/preview/LiveSitePreview";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.siteSettings.globalSeo;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    icons: {
      icon: content.siteSettings.faviconUrl || "/favicon.png",
      shortcut: content.siteSettings.faviconUrl || "/favicon.png",
      apple: content.siteSettings.faviconUrl || "/favicon.png",
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: seo.ogImage ? [seo.ogImage] : undefined,
    },
    robots: seo.robots,
  };
}

export default async function PreviewHomePage() {
  const content = await getSiteContent();
  return <LiveSitePreview content={content} />;
}
