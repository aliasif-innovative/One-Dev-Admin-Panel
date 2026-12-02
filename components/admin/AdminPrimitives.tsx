"use client";

import React, { useRef, useState } from "react";
import { Check, FileText, Film, Image as ImageIcon, Loader2, Trash2, Upload } from "lucide-react";

export function SectionHeader({
  title,
  description,
  rightSlot,
}: {
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 border-b border-[#25434b] pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#ede8e0]">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-[#a8b8bc]">{description}</p>
        )}
      </div>
      {rightSlot && <div className="flex flex-wrap items-center gap-2.5">{rightSlot}</div>}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-[#25434b] bg-[#162b30] p-5 ${className}`}
    >
      {children}
    </div>
  );
}

export function GroupTitle({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c9b49b]">
        {children}
      </h2>
      {hint && <span className="text-xs text-[#8ea3a8]">{hint}</span>}
    </div>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder = "",
  hint,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  hint?: string;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-[#dfd7cb]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] px-3 py-2 text-sm text-[#ede8e0] placeholder-[#688086] outline-none transition focus:border-[#c9b49b]"
      />
      {hint && <span className="block text-[11px] text-[#8ea3a8]">{hint}</span>}
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder = "",
  hint,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-[#dfd7cb]">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] px-3 py-2 text-sm leading-relaxed text-[#ede8e0] placeholder-[#688086] outline-none transition focus:border-[#c9b49b]"
      />
      {hint && <span className="block text-[11px] text-[#8ea3a8]">{hint}</span>}
    </label>
  );
}

export function VisibleToggle({
  checked,
  onChange,
  label = "Visible",
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7cb] hover:text-white"
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded border transition ${
          checked
            ? "border-[#c9b49b] bg-[#c9b49b] text-[#112226]"
            : "border-[#4b6a72] bg-transparent text-transparent"
        }`}
      >
        <Check className="h-3 w-3 stroke-[3]" />
      </span>
      <span>{label}</span>
    </button>
  );
}

export function SaveButton({
  onClick,
  saving = false,
  label = "Save changes",
}: {
  onClick: () => void;
  saving?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={saving}
      className="inline-flex items-center gap-1.5 rounded-md bg-[#6b323e] px-4 py-1.5 text-xs font-semibold text-[#ede8e0] shadow-sm ring-1 ring-[#c9b49b]/25 transition hover:bg-[#823d4c] disabled:opacity-60"
    >
      {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      <span>{saving ? "Saving..." : label}</span>
    </button>
  );
}

export function DeleteButton({
  onClick,
  label = "Delete",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-md border border-[#7c3743]/70 bg-[#5b2c36]/25 px-3 py-1.5 text-xs font-medium text-[#f0b4be] transition hover:border-[#b95365] hover:bg-[#5b2c36]/50"
    >
      <Trash2 className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}

export function MediaUploaderField({
  label,
  value,
  onChange,
  mediaKind = "image",
  altValue,
  onAltChange,
  altLabel = "Image description (Alt text for SEO & accessibility)",
  hint,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  mediaKind?: "image" | "video" | "pdf";
  altValue?: string;
  onAltChange?: (alt: string) => void;
  altLabel?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const accept =
    mediaKind === "video"
      ? "video/*"
      : mediaKind === "pdf"
        ? "application/pdf,.pdf"
        : "image/*,.svg";

  return (
    <div className="rounded-lg border border-[#25434b] bg-[#102024] p-3.5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex shrink-0 flex-col items-center gap-1.5">
          <div className="flex h-24 w-28 items-center justify-center overflow-hidden rounded-md border border-[#2a4a53] bg-[#0b1619]">
            {value ? (
              mediaKind === "video" ? (
                <video
                  src={value}
                  className="h-full w-full object-cover"
                  muted
                  playsInline
                />
              ) : mediaKind === "pdf" ? (
                <div className="flex flex-col items-center gap-1 px-2 text-center">
                  <FileText className="h-7 w-7 text-[#c9b49b]" />
                  <span className="text-[10px] text-[#a8b8bc]">PDF Ready</span>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={value}
                  alt={altValue || label}
                  className="h-full w-full object-cover"
                />
              )
            ) : mediaKind === "video" ? (
              <Film className="h-6 w-6 text-[#5d7a82]" />
            ) : mediaKind === "pdf" ? (
              <FileText className="h-6 w-6 text-[#5d7a82]" />
            ) : (
              <ImageIcon className="h-6 w-6 text-[#5d7a82]" />
            )}
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1 font-medium text-[#c9b49b] hover:underline"
            >
              <Upload className="h-3 w-3" />
              <span>{uploading ? "Uploading..." : "Upload"}</span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="text-[#8ea3a8] hover:text-[#f0b4be]"
              >
                Remove
              </button>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        <div className="flex-1 space-y-2.5">
          <Field
            label={label}
            value={value}
            onChange={onChange}
            placeholder="Paste URL or click Upload..."
            hint={hint}
          />
          {onAltChange !== undefined && (
            <Field
              label={altLabel}
              value={altValue ?? ""}
              onChange={onAltChange}
              placeholder="Short description of what is in the picture"
            />
          )}
          {error && <p className="text-xs text-[#f0b4be]">{error}</p>}
        </div>
      </div>
    </div>
  );
}
