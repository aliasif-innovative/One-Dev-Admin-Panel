import type { Metadata } from "next";
import { BookingFormPreview } from "@/components/preview/BookingFormPreview";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.bookingFormPage.seo;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    robots: seo.robots,
  };
}

export default async function BookingFormPreviewPage() {
  const content = await getSiteContent();
  return <BookingFormPreview content={content} />;
}
