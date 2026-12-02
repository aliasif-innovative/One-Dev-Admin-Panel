"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { EnquiryItem, SiteContent } from "@/lib/types";
import { Card, SectionHeader } from "./AdminPrimitives";

export type AdminTabId =
  | "dashboard"
  | "inbox"
  | "hero"
  | "about"
  | "standard"
  | "projects"
  | "evidence"
  | "contact"
  | "booking"
  | "chrome"
  | "seo"
  | "settings"
  | "audit"
  | "home";

export function DashboardView({
  content,
  enquiries,
  onNavigate,
  onSelectProject,
}: {
  content: SiteContent;
  enquiries: EnquiryItem[];
  onNavigate: (tab: AdminTabId) => void;
  onSelectProject: (slug: string) => void;
}) {
  const [wordQuery, setWordQuery] = useState("");

  const unreadCount = enquiries.filter((e) => e.status === "unread").length;
  const bookingCount = enquiries.filter((e) => e.type === "Booking").length;
  const now = Date.now();
  const last7DaysCount = enquiries.filter(
    (e) => now - new Date(e.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000
  ).length;
  const failedCount = enquiries.filter(
    (e) => e.emailDeliveryStatus === "failed"
  ).length;

  const searchHits = useMemo(() => {
    const q = wordQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const candidates: Array<{
      section: string;
      tab: AdminTabId;
      projectSlug?: string;
      text: string;
    }> = [
      { section: "Hero & Marquee", tab: "hero", text: content.hero.eyebrow },
      { section: "Hero & Marquee", tab: "hero", text: content.hero.headline },
      { section: "Hero & Marquee", tab: "hero", text: content.hero.scrollStatement },
      ...content.marquee.items.map((m) => ({
        section: "Hero & Marquee",
        tab: "hero" as AdminTabId,
        text: m.text,
      })),
      { section: "About & Purpose", tab: "about", text: `${content.about.eyebrow} — ${content.about.headline}` },
      { section: "About & Purpose", tab: "about", text: content.about.body },
      ...content.purpose.tabs.map((t) => ({
        section: "About & Purpose",
        tab: "about" as AdminTabId,
        text: `${t.tabTitle}: ${t.heading} — ${t.body}`,
      })),
      { section: "Our Standard", tab: "standard", text: content.standard.introHeading },
      { section: "Our Standard", tab: "standard", text: content.standard.introSubtitle },
      ...content.standard.slides.map((s) => ({
        section: "Our Standard",
        tab: "standard" as AdminTabId,
        text: `${s.title}: ${s.subheading} — ${s.description}`,
      })),
      { section: "Evidence & Video", tab: "evidence", text: content.constructionFootage.overlayStatement },
      { section: "Evidence & Video", tab: "evidence", text: content.evidence.heading },
      ...content.evidence.items.map((ev) => ({
        section: "Evidence & Video",
        tab: "evidence" as AdminTabId,
        text: `${ev.title}: ${ev.caption}`,
      })),
      { section: "Contact Section", tab: "contact", text: content.contactSection.heading },
      { section: "Contact Section", tab: "contact", text: `${content.contactSection.address} ${content.contactSection.email} ${content.contactSection.phone}` },
      { section: "Booking Form", tab: "booking", text: content.bookingFormPage.heading },
      { section: "Booking Form", tab: "booking", text: content.bookingFormPage.salutationBody },
      ...content.bookingFormPage.termsClauses.map((c) => ({
        section: "Booking Form (32 Clauses)",
        tab: "booking" as AdminTabId,
        text: c.text,
      })),
      { section: "Header, Footer & 404", tab: "chrome", text: content.siteSettings.footer.summary },
      { section: "Header, Footer & 404", tab: "chrome", text: content.siteSettings.footer.copyrightText },
      { section: "Header, Footer & 404", tab: "chrome", text: content.notFoundPage.message },
      ...content.projects.map((p) => ({
        section: `Project: ${p.title}`,
        tab: "projects" as AdminTabId,
        projectSlug: p.slug,
        text: `${p.title} · ${p.type} · ${p.location} · ${p.shortDetails} · ${p.developmentDescription}`,
      })),
    ];

    return candidates
      .filter((item) => item.text.toLowerCase().includes(q))
      .slice(0, 8);
  }, [content, wordQuery]);

  const modules: Array<{
    title: string;
    desc: string;
    tab: AdminTabId;
  }> = [
    {
      title: "Home (All Website Text)",
      desc: "Every single word, heading, button, and label across the entire site",
      tab: "home",
    },
    {
      title: "Projects",
      desc: `${content.projects.length} developments, galleries, facilities & PDFs`,
      tab: "projects",
    },
    {
      title: "Hero & Marquee",
      desc: "Top video, headline, dropdown options & values strip",
      tab: "hero",
    },
    {
      title: "About & Purpose",
      desc: "Stat counter 08, company intro, Vision & Mission tabs",
      tab: "about",
    },
    {
      title: "Our Standard",
      desc: "The One Promise & 4 guiding principles slides",
      tab: "standard",
    },
    {
      title: "Evidence & Video",
      desc: "Construction footage video & 5 photography tabs",
      tab: "evidence",
    },
    {
      title: "Booking Form (32 Clauses)",
      desc: "All application fields & 32 Terms & Conditions",
      tab: "booking",
    },
    {
      title: "SEO & Meta Manager",
      desc: "Meta title, description & keywords for every section",
      tab: "seo",
    },
    {
      title: "Settings & Theme",
      desc: "Brand logos, favicon, colors & contact details",
      tab: "settings",
    },
  ];

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Dashboard"
        description="Signed in as admin@onedevelopers.pk · Every word, image, project, and SEO tag on your website can be changed from here."
        rightSlot={
          <a
            href="/preview"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#6b323e] px-3.5 py-2 text-xs font-medium text-[#ede8e0] ring-1 ring-[#c9b49b]/25 transition hover:bg-[#823d4c]"
          >
            <span>Open Live Preview</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      />

      {/* Top 4 Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs text-[#a8b8bc]">Unread</p>
          <p className="mt-2 text-3xl font-semibold text-[#ede8e0]">{unreadCount}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#a8b8bc]">Booking forms</p>
          <p className="mt-2 text-3xl font-semibold text-[#ede8e0]">{bookingCount}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#a8b8bc]">Last 7 days</p>
          <p className="mt-2 text-3xl font-semibold text-[#ede8e0]">{last7DaysCount}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#a8b8bc]">Emails failed</p>
          <p className="mt-2 text-3xl font-semibold text-[#e69ca8]">{failedCount}</p>
        </Card>
      </div>

      {/* Super Easy "Find Any Word" Quick Jump */}
      <Card className="border-[#3b4e54] bg-[#14272c]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#ede8e0]">
              Quick Find: Search any word on the website
            </h2>
            <p className="text-xs text-[#9cb0b5]">
              Type any word you see on the website (e.g. &quot;Rizvia&quot;, &quot;Welcome to One&quot;, &quot;021-111&quot;, &quot;Khaadi&quot;) and click to edit it directly.
            </p>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8ea3a8]" />
            <input
              type="text"
              value={wordQuery}
              onChange={(e) => setWordQuery(e.target.value)}
              placeholder="Search any word or phrase..."
              className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] py-2 pl-9 pr-3 text-sm text-[#ede8e0] placeholder-[#688086] outline-none focus:border-[#c9b49b]"
            />
          </div>
        </div>

        {wordQuery.trim().length >= 2 && (
          <div className="mt-4 space-y-2 border-t border-[#25434b] pt-3">
            {searchHits.length === 0 ? (
              <p className="text-xs text-[#8ea3a8]">
                No matching text found for &quot;{wordQuery}&quot;.
              </p>
            ) : (
              searchHits.map((hit, idx) => (
                <button
                  key={`${hit.section}-${idx}`}
                  type="button"
                  onClick={() => {
                    if (hit.projectSlug) {
                      onSelectProject(hit.projectSlug);
                    }
                    onNavigate(hit.tab);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-[#25434b] bg-[#162b30] px-3 py-2 text-left transition hover:border-[#c9b49b]"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-medium text-[#c9b49b]">
                      {hit.section}
                    </span>
                    <p className="truncate text-xs text-[#ede8e0]">{hit.text}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#c9b49b]" />
                </button>
              ))
            )}
          </div>
        )}
      </Card>

      {/* Content Modules 2-col grid */}
      <div>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-[#c9b49b]">
          Content modules
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {modules.map((mod) => (
            <button
              key={mod.tab}
              type="button"
              onClick={() => onNavigate(mod.tab)}
              className="rounded-xl border border-[#25434b] bg-[#162b30] p-4 text-left transition hover:border-[#c9b49b] hover:bg-[#1a3339]"
            >
              <p className="text-sm font-semibold text-[#ede8e0]">{mod.title}</p>
              <p className="mt-0.5 text-xs text-[#9cb0b5]">{mod.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Latest Enquiries */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-medium uppercase tracking-wider text-[#c9b49b]">
            Latest enquiries
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("inbox")}
            className="text-xs text-[#c9b49b] hover:underline"
          >
            Open Inbox →
          </button>
        </div>
        <div className="divide-y divide-[#25434b] overflow-hidden rounded-xl border border-[#25434b] bg-[#162b30]">
          {enquiries.length === 0 ? (
            <p className="p-4 text-xs text-[#8ea3a8]">No enquiries yet.</p>
          ) : (
            enquiries.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate("inbox")}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition hover:bg-[#1a3339]"
              >
                <div className="flex items-center gap-2.5">
                  {item.status === "unread" && (
                    <span className="h-2 w-2 rounded-full bg-[#c9b49b]" />
                  )}
                  <span className="text-xs font-semibold text-[#ede8e0]">
                    {item.name}
                  </span>
                  <span className="text-xs text-[#8ea3a8]">· {item.type}</span>
                  {item.projectTitle && (
                    <span className="hidden rounded bg-[#0e1d21] px-2 py-0.5 text-[10px] text-[#c9b49b] sm:inline">
                      {item.projectTitle}
                    </span>
                  )}
                </div>
                <span className="shrink-0 text-xs text-[#8ea3a8]">
                  {new Date(item.createdAt).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
