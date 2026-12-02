"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, MapPin } from "lucide-react";
import { ProjectItem, SiteContent } from "@/lib/types";

export function ProjectDetailPreview({
  content,
  project,
}: {
  content: SiteContent;
  project: ProjectItem;
}) {
  const { palette } = content.siteSettings;
  const visibleFacilities = project.facilities.filter((f) => f.visible);
  const visibleGallery = project.gallery.filter((g) => g.visible);
  const visibleDownloads = project.downloads.filter((d) => d.visible);
  const [galIdx, setGalIdx] = useState(0);

  const activePhoto = visibleGallery[galIdx];

  return (
    <div
      style={{
        backgroundColor: palette.bone,
        color: palette.graphite,
        fontFamily: "var(--font-outfit), sans-serif",
      }}
      className="min-h-screen"
    >
      {/* Floating CMS Banner */}
      <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-[#25434b] bg-[#112226] px-4 py-2 text-xs text-[#dfd7cb]">
        <span>
          Previewing Project SEO:{" "}
          <strong className="text-[#ede8e0]">{project.seo.metaTitle}</strong>
        </span>
        <div className="flex items-center gap-2">
          <Link
            href="/preview"
            className="rounded border border-[#294851] px-2.5 py-1 text-[#ede8e0] hover:border-[#c9b49b]"
          >
            Preview Home
          </Link>
          <Link
            href="/"
            className="rounded bg-[#6b323e] px-3 py-1 font-semibold text-[#ede8e0] ring-1 ring-[#c9b49b]/30 hover:bg-[#823d4c]"
          >
            Back to Admin Panel
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <Link
          href="/preview#projects"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {project.backPillLabel}
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-4xl font-semibold text-zinc-900 sm:text-5xl">
            {project.title}
          </h1>
          <div className="flex gap-6 text-xs">
            <div>
              <p className="text-zinc-500">{content.projectsSection.typeLabel}</p>
              <p className="font-semibold text-zinc-900">{project.type}</p>
            </div>
            <div>
              <p className="text-zinc-500">{content.projectsSection.locationLabel}</p>
              <p className="font-semibold text-zinc-900">{project.location}</p>
            </div>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.heroImageUrl}
          alt={project.heroImageAlt}
          className="mt-8 h-[420px] w-full rounded-3xl object-cover shadow-sm"
        />
      </section>

      {/* The Development */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          {project.developmentEyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl text-2xl font-medium leading-snug text-zinc-900 sm:text-3xl">
          {project.developmentDescription}
        </h2>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={project.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 underline"
          >
            <MapPin className="h-3.5 w-3.5" />
            {project.mapLinkLabel}
          </a>
          <span className="text-xs text-zinc-600">
            {project.facilitiesCountLabel}:{" "}
            <strong>{String(visibleFacilities.length).padStart(2, "0")}</strong>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.hasBookingForm && (
            <Link
              href="/preview/booking-form"
              style={{ backgroundColor: palette.rosewood }}
              className="rounded-full px-6 py-2.5 text-xs font-semibold text-white"
            >
              {project.bookingFormCtaLabel}
            </Link>
          )}
          <Link
            href="/preview#contact"
            className="rounded-full border border-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-900"
          >
            {project.getInTouchCtaLabel}
          </Link>
        </div>
      </section>

      {/* Facilities */}
      {visibleFacilities.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {project.facilitiesEyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
            {project.facilitiesHeading}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFacilities.map((fac) => (
              <div
                key={fac.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fac.imageUrl}
                  alt={fac.imageAlt}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <span className="text-[11px] text-zinc-500">
                    {fac.indexLabel}
                  </span>
                  <h3 className="text-base font-semibold text-zinc-900">
                    {fac.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {activePhoto && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                {project.galleryEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
                {project.galleryHeading}
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span>
                {String(galIdx + 1).padStart(2, "0")} /{" "}
                {String(visibleGallery.length).padStart(2, "0")}
                {project.galleryBadge ? ` — ${project.galleryBadge}` : ""}
              </span>
              <button
                type="button"
                aria-label={content.uiLabels.galleryPrevAria}
                onClick={() =>
                  setGalIdx((i) =>
                    i === 0 ? visibleGallery.length - 1 : i - 1
                  )
                }
                className="rounded-full border border-zinc-400 p-2 hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={content.uiLabels.galleryNextAria}
                onClick={() =>
                  setGalIdx((i) =>
                    i === visibleGallery.length - 1 ? 0 : i + 1
                  )
                }
                className="rounded-full border border-zinc-400 p-2 hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto.imageUrl}
              alt={activePhoto.imageAlt}
              className="h-[460px] w-full object-cover"
            />
            <p className="p-4 text-sm text-zinc-700">{activePhoto.caption}</p>
          </div>
        </section>
      )}

      {/* Downloads */}
      {visibleDownloads.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {project.downloadsEyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
            {project.downloadsHeading}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {visibleDownloads.map((dl) => (
              <a
                key={dl.id}
                href={dl.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm hover:ring-1 hover:ring-zinc-900"
              >
                <div>
                  <span className="text-xs text-zinc-500">{dl.indexLabel}</span>
                  <p className="text-base font-semibold text-zinc-900">
                    {dl.title}
                  </p>
                </div>
                <Download className="h-4 w-4 text-zinc-700" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Enquire */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {project.enquireEyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
            {project.enquireHeading}
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {project.hasBookingForm && (
              <Link
                href="/preview/booking-form"
                style={{ backgroundColor: palette.rosewood }}
                className="rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              >
                {project.bookingFormCtaLabel}
              </Link>
            )}
            <Link
              href="/preview#contact"
              className="rounded-full border border-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-900"
            >
              {project.enquireSecondaryCtaLabel}
            </Link>
          </div>
          <div className="mt-6 grid gap-4 border-t border-zinc-200 pt-5 text-xs sm:grid-cols-3">
            <div>
              <p className="text-zinc-500">{content.uiLabels.enquireAddressLabel}</p>
              <p className="mt-1 font-medium text-zinc-900">
                {content.contactSection.address}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">{content.uiLabels.enquireEmailLabel}</p>
              <p className="mt-1 font-medium text-zinc-900">
                {content.contactSection.email}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">{content.uiLabels.enquirePhoneLabel}</p>
              <p className="mt-1 font-medium text-zinc-900">
                {content.contactSection.phone}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Development */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <Link
          href={`/preview/projects/${project.nextDevelopmentSlug}`}
          className="group relative block overflow-hidden rounded-3xl bg-zinc-900 p-10 text-white"
        >
          {project.nextDevelopmentImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.nextDevelopmentImageUrl}
              alt={project.nextDevelopmentTitle}
              className="absolute inset-0 h-full w-full object-cover opacity-40 transition group-hover:scale-105"
            />
          )}
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">
              {project.nextDevelopmentLabel}
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              {project.nextDevelopmentTitle} →
            </h2>
          </div>
        </Link>
      </section>
    </div>
  );
}
