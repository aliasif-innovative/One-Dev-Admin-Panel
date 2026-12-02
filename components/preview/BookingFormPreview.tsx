"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteContent } from "@/lib/types";

export function BookingFormPreview({ content }: { content: SiteContent }) {
  const { palette } = content.siteSettings;
  const bf = content.bookingFormPage;
  const [values, setValues] = useState<Record<string, string>>({});
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: string[] = [];
    for (const f of [...bf.applicantFields, ...bf.nomineeFields, ...bf.unitFields]) {
      if (f.required && !values[f.id]?.trim()) {
        errs.push(`Enter ${f.label.replace(/\s*\*$/, "").toLowerCase()}.`);
      }
    }
    if (!agreed) errs.push(content.uiLabels.bookingTermsError);
    setErrors(errs);
    if (errs.length > 0) return;

    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "Booking",
        name: values["b-name"] || "Applicant",
        cnic: values["b-cnic"] || "",
        phone: values["b-phoneOffice"] || "",
        projectTitle: "One Signature Tower",
        unitDetails: [values["b-unit"], values["b-floor"], values["b-block"]]
          .filter(Boolean)
          .join(" · "),
        message: `Guardian: ${values["b-guardian"] || "-"} | Nominee: ${
          values["b-nomineeName"] || "-"
        } (${values["b-nomineeRelation"] || "-"})`,
      }),
    });
    if (res.ok) {
      setSubmitted(true);
    }
  }

  return (
    <div
      style={{
        backgroundColor: palette.bone,
        color: palette.graphite,
        fontFamily: "var(--font-outfit), sans-serif",
      }}
      className="min-h-screen pb-20"
    >
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-[#25434b] bg-[#112226] px-4 py-2 text-xs text-[#dfd7cb]">
        <span>
          Booking Form SEO:{" "}
          <strong className="text-[#ede8e0]">{bf.seo.metaTitle}</strong>
        </span>
        <Link
          href="/"
          className="rounded bg-[#6b323e] px-3 py-1 font-semibold text-[#ede8e0] ring-1 ring-[#c9b49b]/30 hover:bg-[#823d4c]"
        >
          Back to Admin Panel
        </Link>
      </div>

      <div className="mx-auto max-w-3xl px-6 pt-12">
        <Link
          href="/preview/projects/one-signature-tower"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {bf.backLinkLabel}
        </Link>

        <h1 className="mt-6 text-4xl font-semibold text-zinc-900">
          {bf.heading}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">{bf.subtitle}</p>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-zinc-900">
            {bf.salutationTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            {bf.salutationBody}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-8" noValidate>
            {errors.length > 0 && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <p className="font-semibold">
                  {content.uiLabels.bookingValidationHeading}
                </p>
                <ul className="mt-1 list-disc pl-4">
                  {errors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
            {submitted && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                {bf.successMessage}
              </div>
            )}

            {(
              [
                [bf.applicantSectionTitle, bf.applicantFields],
                [bf.nomineeSectionTitle, bf.nomineeFields],
                [bf.unitSectionTitle, bf.unitFields],
              ] as const
            ).map(([sectionTitle, fields]) => (
              <fieldset key={sectionTitle} className="space-y-4">
                <legend className="text-base font-semibold text-zinc-900">
                  {sectionTitle}
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <label
                      key={f.id}
                      className="block space-y-1 text-xs font-medium text-zinc-700"
                    >
                      <span>{f.label}</span>
                      <input
                        type="text"
                        placeholder={f.placeholder}
                        value={values[f.id] || ""}
                        onChange={(e) =>
                          setValues((p) => ({ ...p, [f.id]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            <fieldset className="space-y-4">
              <legend className="text-base font-semibold text-zinc-900">
                {bf.declarationSectionTitle}
              </legend>
              <details className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-700">
                <summary className="cursor-pointer font-semibold text-zinc-900">
                  {bf.termsToggleLabel}
                </summary>
                <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-2 leading-relaxed">
                  {bf.termsClauses
                    .filter((c) => c.visible)
                    .map((clause) => (
                      <p key={clause.id}>{clause.text}</p>
                    ))}
                </div>
              </details>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1"
                />
                <span>{bf.agreementCheckboxText}</span>
              </label>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  style={{ backgroundColor: palette.rosewood }}
                  className="rounded-full px-6 py-2.5 text-xs font-semibold text-white"
                >
                  {bf.submitButtonLabel}
                </button>
                <span className="text-[11px] text-zinc-500">
                  {bf.requiredNote}
                </span>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
}
