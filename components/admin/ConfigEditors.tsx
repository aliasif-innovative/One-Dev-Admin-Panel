"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import { AuditLogEntry, SeoMeta, SiteContent } from "@/lib/types";
import {
  Card,
  Field,
  GroupTitle,
  MediaUploaderField,
  SaveButton,
  SectionHeader,
} from "./AdminPrimitives";
import { SeoEditorCard } from "./SeoEditorCard";

interface EditorProps {
  content: SiteContent;
  onSave: (
    nextContent: SiteContent,
    moduleName: string,
    recordId: string,
    summary: string
  ) => Promise<void>;
  saving: boolean;
}

export function SeoManagerView({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  const sections: Array<{
    key: string;
    title: string;
    seo: SeoMeta;
    update: (next: SeoMeta) => void;
  }> = [
    {
      key: "global",
      title: "Homepage Global (<title> & <meta>)",
      seo: draft.siteSettings.globalSeo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          siteSettings: { ...p.siteSettings, globalSeo: seo },
        })),
    },
    {
      key: "hero",
      title: "Section 1: Hero (#top)",
      seo: draft.hero.seo,
      update: (seo) => setDraft((p) => ({ ...p, hero: { ...p.hero, seo } })),
    },
    {
      key: "marquee",
      title: "Section 2: Values Marquee",
      seo: draft.marquee.seo,
      update: (seo) =>
        setDraft((p) => ({ ...p, marquee: { ...p.marquee, seo } })),
    },
    {
      key: "about",
      title: "Section 3: About (#about)",
      seo: draft.about.seo,
      update: (seo) => setDraft((p) => ({ ...p, about: { ...p.about, seo } })),
    },
    {
      key: "purpose",
      title: "Section 4: Vision & Mission (#purpose)",
      seo: draft.purpose.seo,
      update: (seo) =>
        setDraft((p) => ({ ...p, purpose: { ...p.purpose, seo } })),
    },
    {
      key: "standard",
      title: "Section 5: Our Standard (#standard)",
      seo: draft.standard.seo,
      update: (seo) =>
        setDraft((p) => ({ ...p, standard: { ...p.standard, seo } })),
    },
    {
      key: "projectsSection",
      title: "Section 6: Projects Showcase (#projects)",
      seo: draft.projectsSection.seo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, seo },
        })),
    },
    {
      key: "footage",
      title: "Section 7: Construction Footage Video",
      seo: draft.constructionFootage.seo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          constructionFootage: { ...p.constructionFootage, seo },
        })),
    },
    {
      key: "evidence",
      title: "Section 8: Evidence in Detail (#evidence)",
      seo: draft.evidence.seo,
      update: (seo) =>
        setDraft((p) => ({ ...p, evidence: { ...p.evidence, seo } })),
    },
    {
      key: "contact",
      title: "Section 9: Contact (#contact)",
      seo: draft.contactSection.seo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, seo },
        })),
    },
    {
      key: "booking",
      title: "Page: Booking Form (/one-signature-tower/booking-form)",
      seo: draft.bookingFormPage.seo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          bookingFormPage: { ...p.bookingFormPage, seo },
        })),
    },
    {
      key: "notFound",
      title: "Page: 404 Not Found",
      seo: draft.notFoundPage.seo,
      update: (seo) =>
        setDraft((p) => ({
          ...p,
          notFoundPage: { ...p.notFoundPage, seo },
        })),
    },
    ...draft.projects.map((proj) => ({
      key: `proj-${proj.slug}`,
      title: `Project ${proj.order}: ${proj.title}`,
      seo: proj.seo,
      update: (seo: SeoMeta) =>
        setDraft((p) => ({
          ...p,
          projects: p.projects.map((item) =>
            item.slug === proj.slug ? { ...item, seo } : item
          ),
        })),
    })),
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="SEO & Meta Title Manager (Every Section & Page)"
        description="Change Meta Title, Meta Description, Keywords, OpenGraph image, and Canonical URL for every single section and project on the website."
        rightSlot={
          <SaveButton
            saving={saving}
            label="Save All SEO"
            onClick={() =>
              onSave(
                draft,
                "seo-manager",
                "all",
                "Updated SEO & Meta Tags across sections"
              )
            }
          />
        }
      />

      <div className="space-y-3">
        {sections.map((sec, idx) => (
          <SeoEditorCard
            key={sec.key}
            title={sec.title}
            seo={sec.seo}
            defaultExpanded={idx === 0}
            onChange={sec.update}
            onSave={() =>
              onSave(
                draft,
                "seo",
                sec.key,
                `Updated SEO meta for ${sec.title}`
              )
            }
            saving={saving}
          />
        ))}
      </div>
    </div>
  );
}

export function SettingsThemeEditor({
  content,
  onSave,
  onReset,
  saving,
}: EditorProps & { onReset: () => Promise<void> }) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  const paletteEntries: Array<[keyof SiteContent["siteSettings"]["palette"], string]> = [
    ["rosewood", "Rosewood (Accent / Progress bar)"],
    ["petrol", "Petrol (Deep Teal)"],
    ["graphite", "Graphite (Body Ink)"],
    ["sandstone", "Sandstone (Warm Tan)"],
    ["bone", "Bone (Light Background)"],
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Settings, Brand Assets & Theme"
        description="Brand identity, logos, favicon, preloader words, theme colors, and one-click restore."
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2d4e57] bg-[#1a3339] px-3 py-1.5 text-xs text-[#dfd7cb] hover:border-amber-400 hover:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Original Site Defaults
            </button>
            <SaveButton
              saving={saving}
              onClick={() =>
                onSave(draft, "settings", "1", "Updated Brand Settings & Theme")
              }
            />
          </div>
        }
      />

      <Card className="space-y-4">
        <GroupTitle>Brand Identity & Preloader</GroupTitle>
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Brand Name"
            value={draft.siteSettings.brandName}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: { ...p.siteSettings, brandName: v },
              }))
            }
          />
          <Field
            label="Location Tag"
            value={draft.siteSettings.locationTag}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: { ...p.siteSettings, locationTag: v },
              }))
            }
          />
          <Field
            label="Preloader Status Text"
            value={draft.siteSettings.preloaderText}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: { ...p.siteSettings, preloaderText: v },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Theme Color Meta"
            value={draft.siteSettings.themeColor}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: { ...p.siteSettings, themeColor: v },
              }))
            }
          />
          <Field
            label="Font Family"
            value={draft.siteSettings.fontFamily}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: { ...p.siteSettings, fontFamily: v },
              }))
            }
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <GroupTitle>Logos & Favicon</GroupTitle>
        <MediaUploaderField
          label="Header Symbol Logo SVG"
          value={draft.siteSettings.header.logoSymbolUrl}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              siteSettings: {
                ...p.siteSettings,
                header: { ...p.siteSettings.header, logoSymbolUrl: v },
              },
            }))
          }
          altValue={draft.siteSettings.header.logoAlt}
          onAltChange={(alt) =>
            setDraft((p) => ({
              ...p,
              siteSettings: {
                ...p.siteSettings,
                header: { ...p.siteSettings.header, logoAlt: alt },
              },
            }))
          }
        />
        <MediaUploaderField
          label="Footer Full Logo SVG"
          value={draft.siteSettings.footer.logoFullUrl}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              siteSettings: {
                ...p.siteSettings,
                footer: { ...p.siteSettings.footer, logoFullUrl: v },
              },
            }))
          }
          altValue={draft.siteSettings.footer.logoAlt}
          onAltChange={(alt) =>
            setDraft((p) => ({
              ...p,
              siteSettings: {
                ...p.siteSettings,
                footer: { ...p.siteSettings.footer, logoAlt: alt },
              },
            }))
          }
        />
        <MediaUploaderField
          label="Browser Tab Favicon"
          value={draft.siteSettings.faviconUrl}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              siteSettings: { ...p.siteSettings, faviconUrl: v },
            }))
          }
        />
      </Card>

      <Card className="space-y-4">
        <GroupTitle>Website Color Palette</GroupTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paletteEntries.map(([key, label]) => (
            <div
              key={key}
              className="flex items-center gap-3 rounded-lg border border-[#25434b] bg-[#0e1d21] p-3"
            >
              <input
                type="color"
                value={draft.siteSettings.palette[key]}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    siteSettings: {
                      ...p.siteSettings,
                      palette: {
                        ...p.siteSettings.palette,
                        [key]: e.target.value,
                      },
                    },
                  }))
                }
                className="h-9 w-10 cursor-pointer rounded border border-[#294851] bg-transparent"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#ede8e0]">{label}</p>
                <p className="font-mono text-[11px] text-[#8ea3a8]">
                  {draft.siteSettings.palette[key]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function AuditLogView({
  logs,
  onClear,
}: {
  logs: AuditLogEntry[];
  onClear: () => Promise<void>;
}) {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Audit log"
        description="Every change made in this admin panel is recorded here with timestamp and details."
        rightSlot={
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2d4e57] bg-[#1a3339] px-3 py-1.5 text-xs text-[#dfd7cb] hover:border-red-500/60 hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear log
          </button>
        }
      />

      <Card className="overflow-hidden p-0">
        {logs.length === 0 ? (
          <p className="p-6 text-xs text-[#8ea3a8]">No audit entries yet.</p>
        ) : (
          <div className="divide-y divide-[#25434b] font-mono text-xs">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="grid gap-2 px-4 py-3 sm:grid-cols-12 sm:items-center"
              >
                <span className="text-[#8ea3a8] sm:col-span-3">
                  {new Date(entry.timestamp).toLocaleString()}
                </span>
                <span className="font-semibold text-[#c9b49b] sm:col-span-2">
                  {entry.module}
                </span>
                <span className="text-[#dfd7cb] sm:col-span-2">
                  {entry.recordId}
                </span>
                <span
                  className="truncate text-[#9cb0b5] sm:col-span-5"
                  title={entry.payloadPreview}
                >
                  {entry.payloadPreview}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
