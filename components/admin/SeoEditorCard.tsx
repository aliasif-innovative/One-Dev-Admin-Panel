"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Globe, Search } from "lucide-react";
import { SeoMeta } from "@/lib/types";
import {
  Card,
  Field,
  MediaUploaderField,
  SaveButton,
  TextAreaField,
} from "./AdminPrimitives";

export function SeoEditorCard({
  title = "SEO & Meta Tags",
  subtitle = "Change the Google title, description, keywords, and social sharing image for this section/page.",
  seo,
  onChange,
  onSave,
  saving = false,
  defaultExpanded = false,
}: {
  title?: string;
  subtitle?: string;
  seo: SeoMeta;
  onChange: (next: SeoMeta) => void;
  onSave?: () => void;
  saving?: boolean;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  function update<K extends keyof SeoMeta>(key: K, val: SeoMeta[K]) {
    onChange({ ...seo, [key]: val });
  }

  return (
    <Card className="border-[#3b4e54] bg-[#14272c]">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex flex-1 items-center gap-3 text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9b49b]/35 bg-[#5b2c36]/50 text-[#c9b49b]">
              <Search className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#ede8e0]">{title}</span>
                {seo.sectionTag && (
                  <span className="rounded bg-[#0e1d21] px-2 py-0.5 text-[10px] font-medium text-[#c9b49b]">
                    {seo.sectionTag}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#9cb0b5]">{subtitle}</p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {onSave && <SaveButton onClick={onSave} saving={saving} label="Save SEO" />}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-md border border-[#2d4e57] bg-[#0e1d21] px-2.5 py-1.5 text-xs text-[#dfd7cb] hover:border-[#c9b49b]"
            >
              <span>{expanded ? "Hide SEO" : "Edit SEO"}</span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Current SEO at a glance — always visible */}
        {!expanded && (
          <div className="grid gap-2 rounded-lg border border-[#25434b]/60 bg-[#0d1a1e] p-3 sm:grid-cols-2">
            <div className="space-y-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8ea3a8]">
                Current Meta Title
              </span>
              <p className="truncate text-xs font-medium text-[#ede8e0]">
                {seo.metaTitle || <span className="italic text-[#5d7a82]">Not set</span>}
              </p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8ea3a8]">
                Current Keywords
              </span>
              <p className="truncate text-xs text-[#dfd7cb]">
                {seo.keywords || <span className="italic text-[#5d7a82]">Not set</span>}
              </p>
            </div>
            <div className="space-y-0.5 sm:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8ea3a8]">
                Current Meta Description
              </span>
              <p className="line-clamp-2 text-xs leading-relaxed text-[#9cb0b5]">
                {seo.metaDescription || <span className="italic text-[#5d7a82]">Not set</span>}
              </p>
            </div>
          </div>
        )}
      </div>

      {expanded && (
        <div className="mt-5 space-y-4 border-t border-[#25434b] pt-4">
          {/* Live Google Search Snippet Preview */}
          <div className="rounded-lg border border-[#25434b] bg-[#0d1a1e] p-4">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#8ea3a8]">
              <Globe className="h-3 w-3 text-[#c9b49b]" />
              <span>Google Search Preview</span>
            </div>
            <p className="truncate text-xs text-[#c9b49b]">
              {seo.canonicalUrl || "https://one-developers-six.vercel.app/"}
            </p>
            <p className="mt-0.5 truncate text-base font-medium text-[#ede8e0]">
              {seo.metaTitle || "Untitled Page"}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9cb0b5]">
              {seo.metaDescription || "Add a meta description so visitors know what this section is about."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Meta Title (shows in browser tab & Google)"
              value={seo.metaTitle}
              onChange={(v) => update("metaTitle", v)}
              hint={`${seo.metaTitle.length} characters (recommended 45–60)`}
            />
            <Field
              label="SEO Keywords (comma separated)"
              value={seo.keywords}
              onChange={(v) => update("keywords", v)}
              hint="Words people search on Google"
            />
          </div>

          <TextAreaField
            label="Meta Description (shows below title in Google)"
            value={seo.metaDescription}
            onChange={(v) => update("metaDescription", v)}
            rows={2}
            hint={`${seo.metaDescription.length} characters (recommended 120–160)`}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Social Share Title (OG Title)"
              value={seo.ogTitle}
              onChange={(v) => update("ogTitle", v)}
              hint="Shown when shared on WhatsApp, Facebook, LinkedIn"
            />
            <Field
              label="Canonical URL"
              value={seo.canonicalUrl}
              onChange={(v) => update("canonicalUrl", v)}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <TextAreaField
              label="Social Share Description (OG Description)"
              value={seo.ogDescription}
              onChange={(v) => update("ogDescription", v)}
              rows={2}
            />
            <Field
              label="Search Engine Indexing (Robots)"
              value={seo.robots}
              onChange={(v) => update("robots", v)}
              hint='Usually "index, follow" or "noindex, follow"'
            />
          </div>

          <MediaUploaderField
            label="Social Share Image (OG Image)"
            value={seo.ogImage}
            onChange={(v) => update("ogImage", v)}
            mediaKind="image"
            hint="Picture shown when someone shares this link"
          />
        </div>
      )}
    </Card>
  );
}
