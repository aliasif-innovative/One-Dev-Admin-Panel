"use client";

import React, { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { SiteContent } from "@/lib/types";
import {
  Card,
  DeleteButton,
  Field,
  GroupTitle,
  MediaUploaderField,
  SaveButton,
  SectionHeader,
  TextAreaField,
  VisibleToggle,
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

export function ContactSectionEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Contact Section (#contact)"
        description="Edit the contact photo, office details, every single form field label, dropdown option, and error message."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(draft, "contact", "1", "Updated Contact section")
            }
          />
        }
      />

      {/* SEO for Contact — right at the top */}
      <SeoEditorCard
        title="Contact Section (#contact) — SEO & Meta Tags"
        seo={draft.contactSection.seo}
        onChange={(seo) =>
          setDraft((p) => ({
            ...p,
            contactSection: { ...p.contactSection, seo },
          }))
        }
        onSave={() =>
          onSave(draft, "contact-seo", "contact", "Updated Contact section SEO")
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle>Photo & Contact Details</GroupTitle>
        <MediaUploaderField
          label="Contact Side Photo"
          value={draft.contactSection.imageUrl}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              contactSection: { ...p.contactSection, imageUrl: v },
            }))
          }
          altValue={draft.contactSection.imageAlt}
          onAltChange={(alt) =>
            setDraft((p) => ({
              ...p,
              contactSection: { ...p.contactSection, imageAlt: alt },
            }))
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Eyebrow"
            value={draft.contactSection.eyebrow}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, eyebrow: v },
              }))
            }
          />
          <Field
            label="Heading"
            value={draft.contactSection.heading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, heading: v },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Office Address"
            value={draft.contactSection.address}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, address: v },
              }))
            }
          />
          <Field
            label="Email Address"
            value={draft.contactSection.email}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, email: v },
              }))
            }
          />
          <Field
            label="Phone Number"
            value={draft.contactSection.phone}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, phone: v },
              }))
            }
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <GroupTitle>Form Labels, Button & Messages</GroupTitle>
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Name Field Label"
            value={draft.contactSection.nameLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, nameLabel: v },
              }))
            }
          />
          <Field
            label="Email Field Label"
            value={draft.contactSection.emailLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, emailLabel: v },
              }))
            }
          />
          <Field
            label="Phone Field Label"
            value={draft.contactSection.phoneLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, phoneLabel: v },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Interest Dropdown Label"
            value={draft.contactSection.interestLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, interestLabel: v },
              }))
            }
          />
          <Field
            label="Default Empty Option"
            value={draft.contactSection.interestDefaultOption}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: {
                  ...p.contactSection,
                  interestDefaultOption: v,
                },
              }))
            }
          />
          <Field
            label="Message Field Label"
            value={draft.contactSection.messageLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, messageLabel: v },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Submit Button Label"
            value={draft.contactSection.submitButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, submitButtonLabel: v },
              }))
            }
          />
          <Field
            label="Required Note"
            value={draft.contactSection.requiredNote}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contactSection: { ...p.contactSection, requiredNote: v },
              }))
            }
          />
        </div>

        <TextAreaField
          label="Success Message (shown after sending)"
          value={draft.contactSection.successMessage}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              contactSection: { ...p.contactSection, successMessage: v },
            }))
          }
          rows={2}
        />

        <div className="space-y-2 pt-2">
          <span className="block text-xs font-medium text-[#dfd7cb]">
            Interest Dropdown Options
          </span>
          {draft.contactSection.interestOptions.map((opt) => (
            <div
              key={opt.id}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-[#25434b] bg-[#0e1d21] p-2.5"
            >
              <input
                type="text"
                value={opt.label}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    contactSection: {
                      ...p.contactSection,
                      interestOptions: p.contactSection.interestOptions.map((o) =>
                        o.id === opt.id
                          ? { ...o, label: e.target.value, value: e.target.value }
                          : o
                      ),
                    },
                  }))
                }
                className="flex-1 rounded border border-[#294851] bg-[#162b30] px-3 py-1.5 text-sm text-[#ede8e0] outline-none focus:border-[#c9b49b]"
              />
              <VisibleToggle
                checked={opt.visible}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    contactSection: {
                      ...p.contactSection,
                      interestOptions: p.contactSection.interestOptions.map((o) =>
                        o.id === opt.id ? { ...o, visible: v } : o
                      ),
                    },
                  }))
                }
              />
              <DeleteButton
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    contactSection: {
                      ...p.contactSection,
                      interestOptions: p.contactSection.interestOptions.filter(
                        (o) => o.id !== opt.id
                      ),
                    },
                  }))
                }
              />
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2">
          <span className="block text-xs font-medium text-[#dfd7cb]">
            Validation Error Texts
          </span>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Validation Banner Heading"
              value={draft.uiLabels.contactValidationHeading}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  uiLabels: { ...p.uiLabels, contactValidationHeading: v },
                }))
              }
            />
            <Field
              label="Empty Name Error"
              value={draft.uiLabels.contactNameError}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  uiLabels: { ...p.uiLabels, contactNameError: v },
                }))
              }
            />
            <Field
              label="Empty Email Error"
              value={draft.uiLabels.contactEmailError}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  uiLabels: { ...p.uiLabels, contactEmailError: v },
                }))
              }
            />
            <Field
              label="Empty Interest Error"
              value={draft.uiLabels.contactInterestError}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  uiLabels: { ...p.uiLabels, contactInterestError: v },
                }))
              }
            />
          </div>
          <Field
            label="Short/Empty Message Error"
            value={draft.uiLabels.contactMessageError}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                uiLabels: { ...p.uiLabels, contactMessageError: v },
              }))
            }
          />
        </div>
      </Card>
    </div>
  );
}

export function BookingFormEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  const [clauseSearch, setClauseSearch] = useState("");
  useEffect(() => setDraft(content), [content]);

  const filteredClauses = draft.bookingFormPage.termsClauses.filter(
    (c) =>
      !clauseSearch.trim() ||
      c.text.toLowerCase().includes(clauseSearch.toLowerCase()) ||
      String(c.clauseNumber).includes(clauseSearch.trim())
  );

  function updateFieldGroup(
    group: "applicantFields" | "nomineeFields" | "unitFields",
    id: string,
    key: "label" | "placeholder" | "required",
    val: string | boolean
  ) {
    setDraft((p) => ({
      ...p,
      bookingFormPage: {
        ...p.bookingFormPage,
        [group]: p.bookingFormPage[group].map((f) =>
          f.id === id ? { ...f, [key]: val } : f
        ),
      },
    }));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Booking Form & 32 Terms Clauses"
        description="Edit every word on /one-signature-tower/booking-form, all form fields, and all 32 Terms & Conditions clauses."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(
                draft,
                "booking-form",
                "one-signature-tower",
                "Updated Booking Form & Terms"
              )
            }
          />
        }
      />

      {/* SEO for Booking Form — right at the top */}
      <SeoEditorCard
        title="Booking Form Page — SEO & Meta Tags"
        seo={draft.bookingFormPage.seo}
        onChange={(seo) =>
          setDraft((p) => ({
            ...p,
            bookingFormPage: { ...p.bookingFormPage, seo },
          }))
        }
        onSave={() =>
          onSave(
            draft,
            "booking-seo",
            "booking-form",
            "Updated Booking Form SEO"
          )
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle>Page Header & Salutation</GroupTitle>
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Back Button Label"
            value={draft.bookingFormPage.backLinkLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, backLinkLabel: v },
              }))
            }
          />
          <Field
            label="H1 Page Title"
            value={draft.bookingFormPage.heading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, heading: v },
              }))
            }
          />
          <Field
            label="Subtitle"
            value={draft.bookingFormPage.subtitle}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, subtitle: v },
              }))
            }
          />
        </div>
        <Field
          label="Salutation Heading"
          value={draft.bookingFormPage.salutationTitle}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              bookingFormPage: { ...p.bookingFormPage, salutationTitle: v },
            }))
          }
        />
        <TextAreaField
          label="Opening Letter Paragraph"
          value={draft.bookingFormPage.salutationBody}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              bookingFormPage: { ...p.bookingFormPage, salutationBody: v },
            }))
          }
          rows={2}
        />
      </Card>

      {/* Fieldsets */}
      {(
        [
          [
            "applicantSectionTitle",
            "applicantFields",
            "Section 1: Applicant Fields",
          ],
          [
            "nomineeSectionTitle",
            "nomineeFields",
            "Section 2: Nominee Fields",
          ],
          ["unitSectionTitle", "unitFields", "Section 3: Unit Fields"],
        ] as const
      ).map(([titleKey, fieldsKey, heading]) => (
        <Card key={fieldsKey} className="space-y-4">
          <GroupTitle>{heading}</GroupTitle>
          <Field
            label="Section Title"
            value={draft.bookingFormPage[titleKey]}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, [titleKey]: v },
              }))
            }
          />
          <div className="grid gap-3 md:grid-cols-2">
            {draft.bookingFormPage[fieldsKey].map((f) => (
              <div
                key={f.id}
                className="space-y-2 rounded-lg border border-[#25434b] bg-[#0e1d21] p-3"
              >
                <Field
                  label="Field Label"
                  value={f.label}
                  onChange={(v) => updateFieldGroup(fieldsKey, f.id, "label", v)}
                />
                <Field
                  label="Placeholder"
                  value={f.placeholder}
                  onChange={(v) =>
                    updateFieldGroup(fieldsKey, f.id, "placeholder", v)
                  }
                />
                <VisibleToggle
                  checked={f.required}
                  onChange={(v) =>
                    updateFieldGroup(fieldsKey, f.id, "required", v)
                  }
                  label="Required field"
                />
              </div>
            ))}
          </div>
        </Card>
      ))}

      {/* Declaration & 32 Clauses */}
      <Card className="space-y-4">
        <GroupTitle>Declaration & Submit Controls</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Declaration Heading"
            value={draft.bookingFormPage.declarationSectionTitle}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: {
                  ...p.bookingFormPage,
                  declarationSectionTitle: v,
                },
              }))
            }
          />
          <Field
            label="Terms Toggle Button Text"
            value={draft.bookingFormPage.termsToggleLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, termsToggleLabel: v },
              }))
            }
          />
        </div>
        <TextAreaField
          label="Agreement Checkbox Text"
          value={draft.bookingFormPage.agreementCheckboxText}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              bookingFormPage: {
                ...p.bookingFormPage,
                agreementCheckboxText: v,
              },
            }))
          }
          rows={2}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Date Label"
            value={draft.bookingFormPage.dateLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, dateLabel: v },
              }))
            }
          />
          <Field
            label="Signature Upload Label"
            value={draft.bookingFormPage.signatureLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, signatureLabel: v },
              }))
            }
          />
          <Field
            label="Submit Button Label"
            value={draft.bookingFormPage.submitButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, submitButtonLabel: v },
              }))
            }
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Required Note"
            value={draft.bookingFormPage.requiredNote}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, requiredNote: v },
              }))
            }
          />
          <Field
            label="Success Message"
            value={draft.bookingFormPage.successMessage}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                bookingFormPage: { ...p.bookingFormPage, successMessage: v },
              }))
            }
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#ede8e0]">
              Terms and Conditions ({draft.bookingFormPage.termsClauses.length}{" "}
              clauses)
            </h2>
            <p className="text-xs text-[#9cb0b5]">
              Every single clause from the live booking form is listed below and ready to edit.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8ea3a8]" />
            <input
              type="text"
              value={clauseSearch}
              onChange={(e) => setClauseSearch(e.target.value)}
              placeholder="Filter clauses..."
              className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] py-1.5 pl-8 pr-3 text-xs text-[#ede8e0] outline-none focus:border-[#c9b49b]"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredClauses.map((clause) => (
            <div
              key={clause.id}
              className="space-y-2 rounded-lg border border-[#25434b] bg-[#0e1d21] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#c9b49b]">
                  Clause #{clause.clauseNumber}
                </span>
                <div className="flex items-center gap-3">
                  <VisibleToggle
                    checked={clause.visible}
                    onChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        bookingFormPage: {
                          ...p.bookingFormPage,
                          termsClauses: p.bookingFormPage.termsClauses.map((c) =>
                            c.id === clause.id ? { ...c, visible: v } : c
                          ),
                        },
                      }))
                    }
                  />
                  <DeleteButton
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        bookingFormPage: {
                          ...p.bookingFormPage,
                          termsClauses: p.bookingFormPage.termsClauses.filter(
                            (c) => c.id !== clause.id
                          ),
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <textarea
                rows={3}
                value={clause.text}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    bookingFormPage: {
                      ...p.bookingFormPage,
                      termsClauses: p.bookingFormPage.termsClauses.map((c) =>
                        c.id === clause.id ? { ...c, text: e.target.value } : c
                      ),
                    },
                  }))
                }
                className="w-full rounded-md border border-[#294851] bg-[#162b30] px-3 py-2 text-xs leading-relaxed text-[#ede8e0] outline-none focus:border-[#c9b49b]"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            const nextNum = draft.bookingFormPage.termsClauses.length + 1;
            setDraft((p) => ({
              ...p,
              bookingFormPage: {
                ...p.bookingFormPage,
                termsClauses: [
                  ...p.bookingFormPage.termsClauses,
                  {
                    id: `cl-${Date.now()}`,
                    clauseNumber: nextNum,
                    text: `${nextNum}. New clause text.`,
                    visible: true,
                  },
                ],
              },
            }));
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4e57] py-2.5 text-xs text-[#9cb0b5] hover:border-[#c9b49b] hover:text-[#c9b49b]"
        >
          <Plus className="h-4 w-4" />
          Add Clause
        </button>
      </Card>
    </div>
  );
}

export function ChromeAnd404Editor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Header, Footer & 404 Page"
        description="Edit every navigation link, mobile menu item, Portal CTA, social media URL, copyright line, gallery controls, and the 404 page."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(draft, "chrome", "1", "Updated Header, Footer & 404 copy")
            }
          />
        }
      />

      {/* SEO for 404 Page — right at the top */}
      <SeoEditorCard
        title="404 Error Page — SEO & Meta Tags"
        seo={draft.notFoundPage.seo}
        onChange={(seo) =>
          setDraft((p) => ({
            ...p,
            notFoundPage: { ...p.notFoundPage, seo },
          }))
        }
        onSave={() =>
          onSave(draft, "404-seo", "404", "Updated 404 Page SEO")
        }
        saving={saving}
      />

      {/* Header */}
      <Card className="space-y-4">
        <GroupTitle>Global Header & Navigation</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Portal CTA Button Text"
            value={draft.siteSettings.header.portalCtaLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, portalCtaLabel: v },
                },
              }))
            }
          />
          <Field
            label="Portal CTA URL"
            value={draft.siteSettings.header.portalCtaUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, portalCtaUrl: v },
                },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Field
            label="Logo Aria-Label"
            value={draft.siteSettings.header.logoAlt}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, logoAlt: v },
                },
              }))
            }
          />
          <Field
            label="Logo Image Alt"
            value={draft.siteSettings.header.logoImageAlt}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, logoImageAlt: v },
                },
              }))
            }
          />
          <Field
            label="Menu Open Label"
            value={draft.siteSettings.header.mobileMenuOpenLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, mobileMenuOpenLabel: v },
                },
              }))
            }
          />
          <Field
            label="Menu Close Label"
            value={draft.siteSettings.header.mobileMenuCloseLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  header: { ...p.siteSettings.header, mobileMenuCloseLabel: v },
                },
              }))
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-medium text-[#dfd7cb]">
            Desktop Navigation Links
          </span>
          {draft.siteSettings.header.navLinks.map((link) => (
            <div
              key={link.id}
              className="grid gap-2 rounded-lg border border-[#25434b] bg-[#0e1d21] p-2.5 sm:grid-cols-12 sm:items-center"
            >
              <input
                type="text"
                value={link.label}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    siteSettings: {
                      ...p.siteSettings,
                      header: {
                        ...p.siteSettings.header,
                        navLinks: p.siteSettings.header.navLinks.map((n) =>
                          n.id === link.id ? { ...n, label: e.target.value } : n
                        ),
                      },
                    },
                  }))
                }
                className="rounded border border-[#294851] bg-[#162b30] px-2.5 py-1.5 text-xs text-[#ede8e0] outline-none focus:border-[#c9b49b] sm:col-span-4"
              />
              <input
                type="text"
                value={link.href}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    siteSettings: {
                      ...p.siteSettings,
                      header: {
                        ...p.siteSettings.header,
                        navLinks: p.siteSettings.header.navLinks.map((n) =>
                          n.id === link.id ? { ...n, href: e.target.value } : n
                        ),
                      },
                    },
                  }))
                }
                className="rounded border border-[#294851] bg-[#162b30] px-2.5 py-1.5 text-xs text-[#dfd7cb] outline-none focus:border-[#c9b49b] sm:col-span-5"
              />
              <div className="flex items-center justify-end gap-3 sm:col-span-3">
                <VisibleToggle
                  checked={link.visible}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      siteSettings: {
                        ...p.siteSettings,
                        header: {
                          ...p.siteSettings.header,
                          navLinks: p.siteSettings.header.navLinks.map((n) =>
                            n.id === link.id ? { ...n, visible: v } : n
                          ),
                        },
                      },
                    }))
                  }
                />
                <DeleteButton
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      siteSettings: {
                        ...p.siteSettings,
                        header: {
                          ...p.siteSettings.header,
                          navLinks: p.siteSettings.header.navLinks.filter(
                            (n) => n.id !== link.id
                          ),
                        },
                      },
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Footer */}
      <Card className="space-y-4">
        <GroupTitle>Global Footer</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Footer Location Tag"
            value={draft.siteSettings.footer.locationTag}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, locationTag: v },
                },
              }))
            }
          />
          <Field
            label="Footer Heading"
            value={draft.siteSettings.footer.heading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, heading: v },
                },
              }))
            }
          />
        </div>

        <TextAreaField
          label="Footer Summary"
          value={draft.siteSettings.footer.summary}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              siteSettings: {
                ...p.siteSettings,
                footer: { ...p.siteSettings.footer, summary: v },
              },
            }))
          }
          rows={2}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Office Address"
            value={draft.siteSettings.footer.address}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, address: v },
                },
              }))
            }
          />
          <Field
            label="Email"
            value={draft.siteSettings.footer.email}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, email: v },
                },
              }))
            }
          />
          <Field
            label="Phone"
            value={draft.siteSettings.footer.phone}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, phone: v },
                },
              }))
            }
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Copyright Text"
            value={draft.siteSettings.footer.copyrightText}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, copyrightText: v },
                },
              }))
            }
          />
          <Field
            label="Back to Top Label"
            value={draft.siteSettings.footer.backToTopLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                siteSettings: {
                  ...p.siteSettings,
                  footer: { ...p.siteSettings.footer, backToTopLabel: v },
                },
              }))
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-medium text-[#dfd7cb]">
            Social Media Links
          </span>
          {draft.siteSettings.footer.socialLinks.map((soc) => (
            <div
              key={soc.id}
              className="grid gap-2 rounded-lg border border-[#25434b] bg-[#0e1d21] p-2.5 sm:grid-cols-12 sm:items-center"
            >
              <input
                type="text"
                value={soc.label}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    siteSettings: {
                      ...p.siteSettings,
                      footer: {
                        ...p.siteSettings.footer,
                        socialLinks: p.siteSettings.footer.socialLinks.map((s) =>
                          s.id === soc.id ? { ...s, label: e.target.value } : s
                        ),
                      },
                    },
                  }))
                }
                className="rounded border border-[#294851] bg-[#162b30] px-2.5 py-1.5 text-xs text-[#ede8e0] outline-none focus:border-[#c9b49b] sm:col-span-3"
              />
              <input
                type="text"
                value={soc.url}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    siteSettings: {
                      ...p.siteSettings,
                      footer: {
                        ...p.siteSettings.footer,
                        socialLinks: p.siteSettings.footer.socialLinks.map((s) =>
                          s.id === soc.id ? { ...s, url: e.target.value } : s
                        ),
                      },
                    },
                  }))
                }
                className="rounded border border-[#294851] bg-[#162b30] px-2.5 py-1.5 text-xs text-[#dfd7cb] outline-none focus:border-[#c9b49b] sm:col-span-7"
              />
              <div className="flex justify-end sm:col-span-2">
                <VisibleToggle
                  checked={soc.visible}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      siteSettings: {
                        ...p.siteSettings,
                        footer: {
                          ...p.siteSettings.footer,
                          socialLinks: p.siteSettings.footer.socialLinks.map(
                            (s) =>
                              s.id === soc.id ? { ...s, visible: v } : s
                          ),
                        },
                      },
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Gallery Lightbox + 404 Page */}
      <Card className="space-y-4">
        <GroupTitle>Custom 404 Page & Gallery Controls</GroupTitle>
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="404 Label"
            value={draft.notFoundPage.label}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                notFoundPage: { ...p.notFoundPage, label: v },
              }))
            }
          />
          <Field
            label="Primary Button"
            value={draft.notFoundPage.primaryCtaLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                notFoundPage: { ...p.notFoundPage, primaryCtaLabel: v },
              }))
            }
          />
          <Field
            label="Secondary Button"
            value={draft.notFoundPage.secondaryCtaLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                notFoundPage: { ...p.notFoundPage, secondaryCtaLabel: v },
              }))
            }
          />
        </div>
        <TextAreaField
          label="404 Message"
          value={draft.notFoundPage.message}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              notFoundPage: { ...p.notFoundPage, message: v },
            }))
          }
          rows={2}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Gallery Prev Label"
            value={draft.uiLabels.galleryPrevAria}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                uiLabels: { ...p.uiLabels, galleryPrevAria: v },
              }))
            }
          />
          <Field
            label="Gallery Next Label"
            value={draft.uiLabels.galleryNextAria}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                uiLabels: { ...p.uiLabels, galleryNextAria: v },
              }))
            }
          />
          <Field
            label="Lightbox Close Label"
            value={draft.uiLabels.lightboxCloseAria}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                uiLabels: { ...p.uiLabels, lightboxCloseAria: v },
              }))
            }
          />
        </div>
      </Card>
    </div>
  );
}
