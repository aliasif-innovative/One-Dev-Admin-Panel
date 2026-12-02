"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { SiteContent } from "@/lib/types";

export function LiveSitePreview({ content }: { content: SiteContent }) {
  const { palette, header, footer } = content.siteSettings;
  const visibleNav = header.navLinks.filter((n) => n.visible);
  const visibleMarquee = content.marquee.items.filter((m) => m.visible);
  const visiblePurpose = content.purpose.tabs.filter((t) => t.visible);
  const visibleSlides = content.standard.slides.filter((s) => s.visible);
  const visibleProjects = content.projects.filter((p) => p.visible);
  const visibleEvidence = content.evidence.items.filter((e) => e.visible);

  const [purposeIdx, setPurposeIdx] = useState(0);
  const [projectIdx, setProjectIdx] = useState(0);
  const [evidenceIdx, setEvidenceIdx] = useState(0);
  const [heroMuted, setHeroMuted] = useState(true);
  const [heroPaused, setHeroPaused] = useState(false);

  const [heroInterest, setHeroInterest] = useState(
    content.hero.interestOptions.find((o) => o.visible)?.value || ""
  );

  // Contact form state
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cPhone, setCPhone] = useState("");
  const [cInterest, setCInterest] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [cErrors, setCErrors] = useState<string[]>([]);
  const [cSent, setCSent] = useState(false);

  const activePurpose = visiblePurpose[purposeIdx] || visiblePurpose[0];
  const activeProject = visibleProjects[projectIdx] || visibleProjects[0];
  const activeEvidence = visibleEvidence[evidenceIdx] || visibleEvidence[0];

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: string[] = [];
    if (!cName.trim()) errs.push(content.uiLabels.contactNameError);
    if (!cEmail.trim()) errs.push(content.uiLabels.contactEmailError);
    if (!cInterest.trim()) errs.push(content.uiLabels.contactInterestError);
    if (cMessage.trim().length < 10) errs.push(content.uiLabels.contactMessageError);
    setCErrors(errs);
    if (errs.length > 0) return;

    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "Contact",
        name: cName,
        email: cEmail,
        phone: cPhone,
        interest: cInterest,
        message: cMessage,
      }),
    });
    if (res.ok) {
      setCSent(true);
      setCName("");
      setCEmail("");
      setCPhone("");
      setCInterest("");
      setCMessage("");
    }
  }

  return (
    <div
      id="top"
      style={{
        backgroundColor: palette.bone,
        color: palette.graphite,
        fontFamily: "var(--font-outfit), sans-serif",
      }}
      className="min-h-screen"
    >
      {/* Floating CMS Banner */}
      <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-[#25434b] bg-[#112226] px-4 py-2 text-xs text-[#dfd7cb]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#c9b49b]" />
          <span>
            Live CMS Preview · Title:{" "}
            <strong className="text-[#ede8e0]">
              {content.siteSettings.globalSeo.metaTitle}
            </strong>
          </span>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded bg-[#6b323e] px-3 py-1 font-semibold text-[#ede8e0] ring-1 ring-[#c9b49b]/30 hover:bg-[#823d4c]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Admin Panel
        </Link>
      </div>

      {/* Header */}
      <header
        style={{ backgroundColor: palette.bone }}
        className="border-b border-black/10 px-6 py-4"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={header.logoSymbolUrl}
              alt={header.logoAlt}
              className="h-9 w-auto rounded bg-white p-1"
            />
            <span className="text-sm font-semibold tracking-tight text-zinc-900">
              {content.siteSettings.brandName}
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {visibleNav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="text-sm font-medium text-zinc-800 hover:opacity-70"
              >
                {item.label}
              </a>
            ))}
            <a
              href={header.portalCtaUrl}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: palette.rosewood }}
              className="rounded-full px-4 py-2 text-xs font-medium text-white"
            >
              {header.portalCtaLabel}
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        {content.hero.videoUrl ? (
          <video
            src={content.hero.videoUrl}
            poster={content.hero.posterImageUrl}
            autoPlay={!heroPaused}
            muted={heroMuted}
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={content.hero.posterImageUrl}
            alt={content.hero.headline}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
        )}
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            {content.hero.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-200">
            {content.hero.scrollStatement}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setHeroPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-xs"
            >
              {heroPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
              {heroPaused
                ? content.hero.playButtonLabel
                : content.hero.pauseButtonLabel}
            </button>
            <button
              type="button"
              onClick={() => setHeroMuted((m) => !m)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-xs"
            >
              {heroMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
              {heroMuted
                ? content.hero.unmuteButtonLabel
                : content.hero.muteButtonLabel}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCInterest(heroInterest);
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-10 flex max-w-xl flex-col gap-3 rounded-2xl bg-white/95 p-3 text-zinc-900 sm:flex-row sm:items-center"
          >
            <label className="text-xs font-medium text-zinc-500 sm:pl-2">
              {content.hero.interestLabel}
            </label>
            <select
              value={heroInterest}
              onChange={(e) => setHeroInterest(e.target.value)}
              className="flex-1 bg-transparent text-sm font-medium outline-none"
            >
              {content.hero.interestOptions
                .filter((o) => o.visible)
                .map((opt) => (
                  <option key={opt.id} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
            </select>
            <button
              type="submit"
              style={{ backgroundColor: palette.rosewood }}
              className="rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
            >
              {content.hero.submitButtonLabel}
            </button>
          </form>
        </div>
      </section>

      {/* Marquee */}
      <div
        style={{ backgroundColor: palette.petrol }}
        className="overflow-hidden py-4 text-white"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-6 text-sm uppercase tracking-[0.25em]">
          {visibleMarquee.map((m) => (
            <span key={m.id} className="inline-flex items-center gap-2.5">
              {m.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={m.imageUrl}
                  alt={m.imageAlt || m.text}
                  className="h-6 w-6 rounded-full object-cover ring-1 ring-white/25"
                />
              )}
              <span>{m.text}</span>
            </span>
          ))}
        </div>
      </div>

      {/* About (#about) */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="relative overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.about.imageUrl}
              alt={content.about.imageAlt}
              className="h-96 w-full object-cover"
            />
            <div
              style={{ backgroundColor: palette.bone }}
              className="mt-4 inline-flex items-baseline gap-3 rounded-xl px-4 py-3 shadow-sm sm:absolute sm:bottom-4 sm:left-4 sm:mt-0"
            >
              <span
                style={{ color: palette.rosewood }}
                className="text-3xl font-semibold"
              >
                {content.about.statNumber}
              </span>
              <span className="max-w-44 text-xs text-zinc-700">
                {content.about.statCaption}
              </span>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {content.about.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-zinc-900">
              {content.about.headline}
            </h2>
            <p className="text-base leading-relaxed text-zinc-700">
              {content.about.body}
            </p>
            <a
              href={content.about.ctaHref}
              style={{ backgroundColor: palette.rosewood }}
              className="inline-block rounded-full px-6 py-2.5 text-xs font-medium text-white"
            >
              {content.about.ctaLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Vision & Mission (#purpose) */}
      {activePurpose && (
        <section
          id="purpose"
          style={{ backgroundColor: palette.petrol }}
          className="px-6 py-20 text-white"
        >
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="flex flex-wrap gap-3">
              {visiblePurpose.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPurposeIdx(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    idx === purposeIdx
                      ? "bg-white text-zinc-900"
                      : "border border-white/30 text-white/80"
                  }`}
                >
                  {tab.number} · {tab.tabTitle}
                </button>
              ))}
            </div>

            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">
                  {activePurpose.eyebrow} · {activePurpose.indicator}
                </p>
                <h2 className="text-3xl font-semibold leading-tight">
                  {activePurpose.heading}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-200">
                  {activePurpose.body}
                </p>
                {purposeIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => setPurposeIdx(0)}
                    className="text-xs underline underline-offset-4"
                  >
                    {activePurpose.helperButtonLabel}
                  </button>
                )}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePurpose.imageUrl}
                alt={activePurpose.imageAlt}
                className="h-80 w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Our Standard (#standard) */}
      <section id="standard" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {content.standard.introEyebrow}
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900">
            {content.standard.introHeading}
          </h2>
          <p className="text-sm text-zinc-600">
            {content.standard.introSubtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSlides.map((slide) => (
            <div
              key={slide.id}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white/70"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.imageUrl}
                alt={slide.imageAlt}
                className="h-44 w-full object-cover"
              />
              <div className="space-y-2 p-4">
                <span
                  style={{ color: palette.rosewood }}
                  className="text-xs font-semibold"
                >
                  {slide.number}
                </span>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {slide.title}
                </h3>
                <p className="text-xs font-medium text-zinc-700">
                  {slide.subheading}
                </p>
                <p className="text-xs leading-relaxed text-zinc-600">
                  {slide.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects (#projects) */}
      <section
        id="projects"
        style={{ backgroundColor: "#e3ddd3" }}
        className="px-6 py-20"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
              {content.projectsSection.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900">
              {content.projectsSection.heading}
            </h2>
            <p className="text-sm text-zinc-700">
              {content.projectsSection.subtitle}
            </p>
          </div>

          {activeProject && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                {visibleProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setProjectIdx(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                      idx === projectIdx
                        ? "border-zinc-900 bg-white shadow-sm"
                        : "border-black/10 bg-white/40 hover:bg-white/70"
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-zinc-500">
                        {proj.order} /{" "}
                        {String(visibleProjects.length).padStart(2, "0")} ·{" "}
                        {proj.type}
                      </span>
                      <p className="text-base font-semibold text-zinc-900">
                        {proj.title}
                      </p>
                      <p className="text-xs text-zinc-600">{proj.location}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                  </button>
                ))}
              </div>

              <div className="overflow-hidden rounded-2xl bg-white shadow-sm lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProject.cardImageUrl}
                  alt={activeProject.cardImageAlt}
                  className="h-72 w-full object-cover"
                />
                <div className="space-y-3 p-6">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>{activeProject.type}</span>
                    <span>{activeProject.location}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-zinc-900">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-zinc-600">
                    {activeProject.shortDetails}
                  </p>
                  {activeProject.linkMode === "internal" ? (
                    <Link
                      href={`/preview/projects/${activeProject.slug}`}
                      style={{ backgroundColor: palette.rosewood }}
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-white"
                    >
                      {content.projectsSection.desktopCtaLabel}
                    </Link>
                  ) : (
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ backgroundColor: palette.rosewood }}
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-white"
                    >
                      {content.projectsSection.desktopCtaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Construction Footage */}
      <section className="relative overflow-hidden bg-zinc-950 py-24 text-center text-white">
        {content.constructionFootage.videoUrl && (
          <video
            src={content.constructionFootage.videoUrl}
            poster={content.constructionFootage.posterImageUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}
        <div className="relative mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {content.constructionFootage.overlayStatement}
          </h2>
        </div>
      </section>

      {/* Evidence (#evidence) */}
      {activeEvidence && (
        <section id="evidence" className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {content.evidence.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900">
              {content.evidence.heading}
            </h2>
            <p className="text-sm text-zinc-600">{content.evidence.subtitle}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {visibleEvidence.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setEvidenceIdx(idx)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                  idx === evidenceIdx
                    ? "bg-zinc-900 text-white"
                    : "border border-black/15 bg-white/60 text-zinc-800"
                }`}
              >
                {ev.indexLabel} · {ev.title}
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeEvidence.imageUrl}
              alt={activeEvidence.imageAlt}
              className="h-96 w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 p-5">
              <div>
                <h3 className="text-base font-semibold text-zinc-900">
                  {activeEvidence.title}
                </h3>
                <p className="text-xs text-zinc-600">
                  {activeEvidence.caption}
                </p>
              </div>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                {activeEvidence.statusLabel}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Contact (#contact) */}
      <section
        id="contact"
        style={{ backgroundColor: "#e3ddd3" }}
        className="px-6 py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.contactSection.imageUrl}
              alt={content.contactSection.imageAlt}
              className="h-64 w-full rounded-2xl object-cover"
            />
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {content.contactSection.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900">
              {content.contactSection.heading}
            </h2>
            <p className="text-xs text-zinc-600">
              {content.contactSection.address} · {content.contactSection.email} ·{" "}
              {content.contactSection.phone}
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
            {cErrors.length > 0 && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <p className="font-semibold">
                  {content.uiLabels.contactValidationHeading}
                </p>
                <ul className="mt-1 list-disc pl-4">
                  {cErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
            {cSent && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                {content.contactSection.successMessage}
              </div>
            )}

            <label className="block space-y-1 text-xs font-medium text-zinc-700">
              <span>{content.contactSection.nameLabel}</span>
              <input
                type="text"
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-medium text-zinc-700">
                <span>{content.contactSection.emailLabel}</span>
                <input
                  type="email"
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-zinc-700">
                <span>{content.contactSection.phoneLabel}</span>
                <input
                  type="tel"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
                />
              </label>
            </div>
            <label className="block space-y-1 text-xs font-medium text-zinc-700">
              <span>{content.contactSection.interestLabel}</span>
              <select
                value={cInterest}
                onChange={(e) => setCInterest(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
              >
                <option value="">
                  {content.contactSection.interestDefaultOption}
                </option>
                {content.contactSection.interestOptions
                  .filter((o) => o.visible)
                  .map((o) => (
                    <option key={o.id} value={o.value}>
                      {o.label}
                    </option>
                  ))}
              </select>
            </label>
            <label className="block space-y-1 text-xs font-medium text-zinc-700">
              <span>{content.contactSection.messageLabel}</span>
              <textarea
                rows={4}
                value={cMessage}
                onChange={(e) => setCMessage(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
              />
            </label>
            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                style={{ backgroundColor: palette.rosewood }}
                className="rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              >
                {content.contactSection.submitButtonLabel}
              </button>
              <span className="text-[11px] text-zinc-500">
                {content.contactSection.requiredNote}
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ backgroundColor: palette.petrol }}
        className="px-6 py-16 text-white"
      >
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          <div className="space-y-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={footer.logoFullUrl}
              alt={footer.logoAlt}
              className="h-12 w-auto rounded-md bg-white p-1.5"
            />
            <p className="text-xs text-zinc-300">{footer.locationTag}</p>
            <h3 className="text-xl font-semibold">{footer.heading}</h3>
            <p className="text-xs leading-relaxed text-zinc-300">
              {footer.summary}
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider text-zinc-300">
              {footer.contactColumnTitle}
            </p>
            <p>{footer.address}</p>
            <p>{footer.email}</p>
            <p>{footer.phone}</p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider text-zinc-300">
              {footer.quickLinksTitle}
            </p>
            <div className="flex flex-wrap gap-3">
              {footer.quickLinks
                .filter((l) => l.visible)
                .map((l) => (
                  <a key={l.id} href={l.href} className="hover:underline">
                    {l.label}
                  </a>
                ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-zinc-300">
          <span>{footer.copyrightText}</span>
          <a href="#top" className="hover:underline">
            {footer.backToTopLabel}
          </a>
        </div>
      </footer>
    </div>
  );
}
