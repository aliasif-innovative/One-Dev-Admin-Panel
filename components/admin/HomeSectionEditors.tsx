"use client";

import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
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

export function HeroMarqueeEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Hero & Values Marquee"
        description="Edit the very first screen visitors see: headline, background video, interest dropdown, button words, and the moving values bar."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(draft, "hero", "1", "Updated Hero section & Values Marquee")
            }
          />
        }
      />

      {/* SEO for Hero & Marquee — right at the top */}
      <SeoEditorCard
        title="Hero Section — SEO & Meta Tags"
        seo={draft.hero.seo}
        onChange={(seo) => setDraft((p) => ({ ...p, hero: { ...p.hero, seo } }))}
        onSave={() =>
          onSave(draft, "hero-seo", "hero", "Updated Hero section SEO")
        }
        saving={saving}
      />

      <SeoEditorCard
        title="Values Marquee — SEO & Meta Tags"
        seo={draft.marquee.seo}
        onChange={(seo) =>
          setDraft((p) => ({ ...p, marquee: { ...p.marquee, seo } }))
        }
        onSave={() =>
          onSave(draft, "marquee-seo", "marquee", "Updated Values Marquee SEO")
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle hint="Shown at the very top over the hero video">
          Hero Headlines & Overlay
        </GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Top Eyebrow"
            value={draft.hero.eyebrow}
            onChange={(v) =>
              setDraft((p) => ({ ...p, hero: { ...p.hero, eyebrow: v } }))
            }
          />
          <Field
            label="Main Big Title (H1)"
            value={draft.hero.headline}
            onChange={(v) =>
              setDraft((p) => ({ ...p, hero: { ...p.hero, headline: v } }))
            }
          />
        </div>
        <Field
          label="Scroll Statement Overlay"
          value={draft.hero.scrollStatement}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              hero: { ...p.hero, scrollStatement: v },
            }))
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          <MediaUploaderField
            label="Background Video (MP4)"
            value={draft.hero.videoUrl}
            onChange={(v) =>
              setDraft((p) => ({ ...p, hero: { ...p.hero, videoUrl: v } }))
            }
            mediaKind="video"
          />
          <MediaUploaderField
            label="Video Poster Image (shown before video loads)"
            value={draft.hero.posterImageUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, posterImageUrl: v },
              }))
            }
            mediaKind="image"
          />
        </div>

        <GroupTitle hint="Video control button labels">
          Video Player Buttons
        </GroupTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            label="Play Label"
            value={draft.hero.playButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, playButtonLabel: v },
              }))
            }
          />
          <Field
            label="Pause Label"
            value={draft.hero.pauseButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, pauseButtonLabel: v },
              }))
            }
          />
          <Field
            label="Unmute Label"
            value={draft.hero.unmuteButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, unmuteButtonLabel: v },
              }))
            }
          />
          <Field
            label="Mute Label"
            value={draft.hero.muteButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, muteButtonLabel: v },
              }))
            }
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <GroupTitle hint="Quick enquiry bar right below the hero title">
          Hero Quick-Enquiry Bar
        </GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Dropdown Label"
            value={draft.hero.interestLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, interestLabel: v },
              }))
            }
          />
          <Field
            label="Submit Button Text"
            value={draft.hero.submitButtonLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                hero: { ...p.hero, submitButtonLabel: v },
              }))
            }
          />
        </div>
        <div className="space-y-2">
          <span className="block text-xs font-medium text-[#dfd7cb]">
            Dropdown Choices
          </span>
          {draft.hero.interestOptions.map((opt) => (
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
                    hero: {
                      ...p.hero,
                      interestOptions: p.hero.interestOptions.map((o) =>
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
                    hero: {
                      ...p.hero,
                      interestOptions: p.hero.interestOptions.map((o) =>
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
                    hero: {
                      ...p.hero,
                      interestOptions: p.hero.interestOptions.filter(
                        (o) => o.id !== opt.id
                      ),
                    },
                  }))
                }
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setDraft((p) => ({
                ...p,
                hero: {
                  ...p.hero,
                  interestOptions: [
                    ...p.hero.interestOptions,
                    {
                      id: `int-${Date.now()}`,
                      label: "New option",
                      value: "New option",
                      visible: true,
                    },
                  ],
                },
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#2d4e57] px-3 py-1.5 text-xs text-[#9cb0b5] hover:border-[#c9b49b] hover:text-[#c9b49b]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Dropdown Choice
          </button>
        </div>
      </Card>

      <Card className="space-y-4">
        <GroupTitle hint="Scrolling strip below the hero video">
          Values Marquee Strip
        </GroupTitle>
        <Field
          label="Accessibility Label (Aria-label)"
          value={draft.marquee.ariaLabel}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              marquee: { ...p.marquee, ariaLabel: v },
            }))
          }
        />
        <div className="space-y-3">
          {draft.marquee.items.map((item) => (
            <div
              key={item.id}
              className="space-y-3 rounded-lg border border-[#25434b] bg-[#0e1d21] p-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      marquee: {
                        ...p.marquee,
                        items: p.marquee.items.map((m) =>
                          m.id === item.id ? { ...m, text: e.target.value } : m
                        ),
                      },
                    }))
                  }
                  className="flex-1 rounded border border-[#294851] bg-[#162b30] px-3 py-1.5 text-sm text-[#ede8e0] outline-none focus:border-[#c9b49b]"
                />
                <VisibleToggle
                  checked={item.visible}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      marquee: {
                        ...p.marquee,
                        items: p.marquee.items.map((m) =>
                          m.id === item.id ? { ...m, visible: v } : m
                        ),
                      },
                    }))
                  }
                />
                <DeleteButton
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      marquee: {
                        ...p.marquee,
                        items: p.marquee.items.filter((m) => m.id !== item.id),
                      },
                    }))
                  }
                />
              </div>

              <MediaUploaderField
                label={`${item.text || "Value"} Image`}
                value={item.imageUrl ?? ""}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    marquee: {
                      ...p.marquee,
                      items: p.marquee.items.map((m) =>
                        m.id === item.id ? { ...m, imageUrl: v } : m
                      ),
                    },
                  }))
                }
                altValue={item.imageAlt ?? ""}
                onAltChange={(alt) =>
                  setDraft((p) => ({
                    ...p,
                    marquee: {
                      ...p.marquee,
                      items: p.marquee.items.map((m) =>
                        m.id === item.id ? { ...m, imageAlt: alt } : m
                      ),
                    },
                  }))
                }
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setDraft((p) => ({
                ...p,
                marquee: {
                  ...p.marquee,
                  items: [
                    ...p.marquee.items,
                    {
                      id: `mq-${Date.now()}`,
                      text: "New Value",
                      imageUrl: "",
                      imageAlt: "New Value",
                      visible: true,
                    },
                  ],
                },
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#2d4e57] px-3 py-1.5 text-xs text-[#9cb0b5] hover:border-[#c9b49b] hover:text-[#c9b49b]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Marquee Word
          </button>
        </div>
      </Card>
    </div>
  );
}

export function AboutPurposeEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="About, Vision & Mission"
        description="Edit the About section (#about) and the 2-tab Vision & Mission showcase (#purpose)."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(
                draft,
                "about",
                "1",
                "Updated About and Vision & Mission sections"
              )
            }
          />
        }
      />

      {/* SEO for About & Purpose — right at the top */}
      <SeoEditorCard
        title="About Section (#about) — SEO & Meta Tags"
        seo={draft.about.seo}
        onChange={(seo) =>
          setDraft((p) => ({ ...p, about: { ...p.about, seo } }))
        }
        onSave={() =>
          onSave(draft, "about-seo", "about", "Updated About section SEO")
        }
        saving={saving}
      />

      <SeoEditorCard
        title="Vision & Mission (#purpose) — SEO & Meta Tags"
        seo={draft.purpose.seo}
        onChange={(seo) =>
          setDraft((p) => ({ ...p, purpose: { ...p.purpose, seo } }))
        }
        onSave={() =>
          onSave(
            draft,
            "purpose-seo",
            "purpose",
            "Updated Vision & Mission SEO"
          )
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle>ABOUT SECTION (#about)</GroupTitle>
        <MediaUploaderField
          label="About Photo"
          value={draft.about.imageUrl}
          onChange={(v) =>
            setDraft((p) => ({ ...p, about: { ...p.about, imageUrl: v } }))
          }
          altValue={draft.about.imageAlt}
          onAltChange={(alt) =>
            setDraft((p) => ({ ...p, about: { ...p.about, imageAlt: alt } }))
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Big Stat Number (Notch)"
            value={draft.about.statNumber}
            onChange={(v) =>
              setDraft((p) => ({ ...p, about: { ...p.about, statNumber: v } }))
            }
            hint="Currently 08"
          />
          <div className="md:col-span-2">
            <Field
              label="Stat Caption"
              value={draft.about.statCaption}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  about: { ...p.about, statCaption: v },
                }))
              }
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="About Eyebrow / Title"
            value={draft.about.eyebrow}
            onChange={(v) =>
              setDraft((p) => ({ ...p, about: { ...p.about, eyebrow: v } }))
            }
          />
          <Field
            label="About Headline"
            value={draft.about.headline}
            onChange={(v) =>
              setDraft((p) => ({ ...p, about: { ...p.about, headline: v } }))
            }
          />
        </div>

        <TextAreaField
          label="About Paragraph"
          value={draft.about.body}
          onChange={(v) =>
            setDraft((p) => ({ ...p, about: { ...p.about, body: v } }))
          }
          rows={4}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Button Label"
            value={draft.about.ctaLabel}
            onChange={(v) =>
              setDraft((p) => ({ ...p, about: { ...p.about, ctaLabel: v } }))
            }
          />
          <Field
            label="Button Link"
            value={draft.about.ctaHref}
            onChange={(v) =>
              setDraft((p) => ({ ...p, about: { ...p.about, ctaHref: v } }))
            }
          />
        </div>
      </Card>

      <div className="space-y-4">
        <GroupTitle>VISION & MISSION (#purpose)</GroupTitle>
        <Card>
          <Field
            label="Section Accessibility Label"
            value={draft.purpose.ariaLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                purpose: { ...p.purpose, ariaLabel: v },
              }))
            }
          />
        </Card>

        {draft.purpose.tabs.map((tab) => (
          <Card key={tab.id} className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#ede8e0]">
                Tab {tab.number} — {tab.tabTitle}
              </span>
              <VisibleToggle
                checked={tab.visible}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    purpose: {
                      ...p.purpose,
                      tabs: p.purpose.tabs.map((t) =>
                        t.id === tab.id ? { ...t, visible: v } : t
                      ),
                    },
                  }))
                }
              />
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <Field
                label="Tab Number"
                value={tab.number}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    purpose: {
                      ...p.purpose,
                      tabs: p.purpose.tabs.map((t) =>
                        t.id === tab.id ? { ...t, number: v } : t
                      ),
                    },
                  }))
                }
              />
              <Field
                label="Tab Name"
                value={tab.tabTitle}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    purpose: {
                      ...p.purpose,
                      tabs: p.purpose.tabs.map((t) =>
                        t.id === tab.id ? { ...t, tabTitle: v } : t
                      ),
                    },
                  }))
                }
              />
              <Field
                label="Eyebrow"
                value={tab.eyebrow}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    purpose: {
                      ...p.purpose,
                      tabs: p.purpose.tabs.map((t) =>
                        t.id === tab.id ? { ...t, eyebrow: v } : t
                      ),
                    },
                  }))
                }
              />
              <Field
                label="Indicator Text"
                value={tab.indicator}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    purpose: {
                      ...p.purpose,
                      tabs: p.purpose.tabs.map((t) =>
                        t.id === tab.id ? { ...t, indicator: v } : t
                      ),
                    },
                  }))
                }
              />
            </div>

            <Field
              label="Heading"
              value={tab.heading}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  purpose: {
                    ...p.purpose,
                    tabs: p.purpose.tabs.map((t) =>
                      t.id === tab.id ? { ...t, heading: v } : t
                    ),
                  },
                }))
              }
            />

            <TextAreaField
              label="Body Paragraph"
              value={tab.body}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  purpose: {
                    ...p.purpose,
                    tabs: p.purpose.tabs.map((t) =>
                      t.id === tab.id ? { ...t, body: v } : t
                    ),
                  },
                }))
              }
              rows={4}
            />

            <Field
              label="Helper Button Label (e.g. Back to vision)"
              value={tab.helperButtonLabel}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  purpose: {
                    ...p.purpose,
                    tabs: p.purpose.tabs.map((t) =>
                      t.id === tab.id ? { ...t, helperButtonLabel: v } : t
                    ),
                  },
                }))
              }
            />

            <MediaUploaderField
              label={`${tab.tabTitle} Photo`}
              value={tab.imageUrl}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  purpose: {
                    ...p.purpose,
                    tabs: p.purpose.tabs.map((t) =>
                      t.id === tab.id ? { ...t, imageUrl: v } : t
                    ),
                  },
                }))
              }
              altValue={tab.imageAlt}
              onAltChange={(alt) =>
                setDraft((p) => ({
                  ...p,
                  purpose: {
                    ...p.purpose,
                    tabs: p.purpose.tabs.map((t) =>
                      t.id === tab.id ? { ...t, imageAlt: alt } : t
                    ),
                  },
                }))
              }
            />
          </Card>
        ))}
      </div>
    </div>
  );
}

export function StandardEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Our Standard (The One Promise)"
        description="Edit the intro stage and all 4 guiding principle slides: Reliability, Community, Wellbeing, and Fairtrade."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(draft, "standard", "1", "Updated Our Standard slides")
            }
          />
        }
      />

      {/* SEO for Our Standard — right at the top */}
      <SeoEditorCard
        title="Our Standard (#standard) — SEO & Meta Tags"
        seo={draft.standard.seo}
        onChange={(seo) =>
          setDraft((p) => ({ ...p, standard: { ...p.standard, seo } }))
        }
        onSave={() =>
          onSave(draft, "standard-seo", "standard", "Updated Our Standard SEO")
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle>Intro Stage (#standard)</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Intro Eyebrow"
            value={draft.standard.introEyebrow}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                standard: { ...p.standard, introEyebrow: v },
              }))
            }
          />
          <Field
            label="Main Heading"
            value={draft.standard.introHeading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                standard: { ...p.standard, introHeading: v },
              }))
            }
          />
        </div>
        <TextAreaField
          label="Intro Subtitle"
          value={draft.standard.introSubtitle}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              standard: { ...p.standard, introSubtitle: v },
            }))
          }
          rows={2}
        />
      </Card>

      {draft.standard.slides.map((slide) => (
        <Card key={slide.id} className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#ede8e0]">
              Slide {slide.number} — {slide.title}
            </span>
            <VisibleToggle
              checked={slide.visible}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  standard: {
                    ...p.standard,
                    slides: p.standard.slides.map((s) =>
                      s.id === slide.id ? { ...s, visible: v } : s
                    ),
                  },
                }))
              }
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Slide Number"
              value={slide.number}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  standard: {
                    ...p.standard,
                    slides: p.standard.slides.map((s) =>
                      s.id === slide.id ? { ...s, number: v } : s
                    ),
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Principle Title"
                value={slide.title}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    standard: {
                      ...p.standard,
                      slides: p.standard.slides.map((s) =>
                        s.id === slide.id ? { ...s, title: v } : s
                      ),
                    },
                  }))
                }
              />
            </div>
          </div>

          <Field
            label="Subheading"
            value={slide.subheading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                standard: {
                  ...p.standard,
                  slides: p.standard.slides.map((s) =>
                    s.id === slide.id ? { ...s, subheading: v } : s
                  ),
                },
              }))
            }
          />

          <TextAreaField
            label="Description"
            value={slide.description}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                standard: {
                  ...p.standard,
                  slides: p.standard.slides.map((s) =>
                    s.id === slide.id ? { ...s, description: v } : s
                  ),
                },
              }))
            }
            rows={2}
          />

          <MediaUploaderField
            label={`${slide.title} Image`}
            value={slide.imageUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                standard: {
                  ...p.standard,
                  slides: p.standard.slides.map((s) =>
                    s.id === slide.id ? { ...s, imageUrl: v } : s
                  ),
                },
              }))
            }
            altValue={slide.imageAlt}
            onAltChange={(alt) =>
              setDraft((p) => ({
                ...p,
                standard: {
                  ...p.standard,
                  slides: p.standard.slides.map((s) =>
                    s.id === slide.id ? { ...s, imageAlt: alt } : s
                  ),
                },
              }))
            }
          />
        </Card>
      ))}
    </div>
  );
}

export function EvidenceVideoEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Construction Footage & Evidence Gallery"
        description="Edit the full-width construction video section and all 5 Evidence in Detail photography tabs."
        rightSlot={
          <SaveButton
            saving={saving}
            onClick={() =>
              onSave(
                draft,
                "evidence",
                "1",
                "Updated Construction Footage & Evidence Gallery"
              )
            }
          />
        }
      />

      {/* SEO for Footage & Evidence — right at the top */}
      <SeoEditorCard
        title="Construction Footage — SEO & Meta Tags"
        seo={draft.constructionFootage.seo}
        onChange={(seo) =>
          setDraft((p) => ({
            ...p,
            constructionFootage: { ...p.constructionFootage, seo },
          }))
        }
        onSave={() =>
          onSave(
            draft,
            "footage-seo",
            "construction",
            "Updated Construction Footage SEO"
          )
        }
        saving={saving}
      />

      <SeoEditorCard
        title="Evidence Gallery (#evidence) — SEO & Meta Tags"
        seo={draft.evidence.seo}
        onChange={(seo) =>
          setDraft((p) => ({ ...p, evidence: { ...p.evidence, seo } }))
        }
        onSave={() =>
          onSave(
            draft,
            "evidence-seo",
            "evidence",
            "Updated Evidence Gallery SEO"
          )
        }
        saving={saving}
      />

      <Card className="space-y-4">
        <GroupTitle>Construction Footage Video Section</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Overlay Statement"
            value={draft.constructionFootage.overlayStatement}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                constructionFootage: {
                  ...p.constructionFootage,
                  overlayStatement: v,
                },
              }))
            }
          />
          <Field
            label="Accessibility Label"
            value={draft.constructionFootage.ariaLabel}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                constructionFootage: { ...p.constructionFootage, ariaLabel: v },
              }))
            }
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <MediaUploaderField
            label="Construction Video (MP4)"
            value={draft.constructionFootage.videoUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                constructionFootage: { ...p.constructionFootage, videoUrl: v },
              }))
            }
            mediaKind="video"
          />
          <MediaUploaderField
            label="Video Poster Image"
            value={draft.constructionFootage.posterImageUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                constructionFootage: {
                  ...p.constructionFootage,
                  posterImageUrl: v,
                },
              }))
            }
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <GroupTitle>Evidence in Detail Header (#evidence)</GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Eyebrow"
            value={draft.evidence.eyebrow}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                evidence: { ...p.evidence, eyebrow: v },
              }))
            }
          />
          <Field
            label="Heading"
            value={draft.evidence.heading}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                evidence: { ...p.evidence, heading: v },
              }))
            }
          />
        </div>
        <Field
          label="Subtitle"
          value={draft.evidence.subtitle}
          onChange={(v) =>
            setDraft((p) => ({
              ...p,
              evidence: { ...p.evidence, subtitle: v },
            }))
          }
        />
      </Card>

      {draft.evidence.items.map((item) => (
        <Card key={item.id} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#ede8e0]">
              {item.indexLabel} · {item.title}
            </span>
            <div className="flex items-center gap-3">
              <VisibleToggle
                checked={item.visible}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    evidence: {
                      ...p.evidence,
                      items: p.evidence.items.map((ev) =>
                        ev.id === item.id ? { ...ev, visible: v } : ev
                      ),
                    },
                  }))
                }
              />
              <DeleteButton
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    evidence: {
                      ...p.evidence,
                      items: p.evidence.items.filter((ev) => ev.id !== item.id),
                    },
                  }))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Index Label"
              value={item.indexLabel}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  evidence: {
                    ...p.evidence,
                    items: p.evidence.items.map((ev) =>
                      ev.id === item.id ? { ...ev, indexLabel: v } : ev
                    ),
                  },
                }))
              }
            />
            <Field
              label="Tab Title"
              value={item.title}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  evidence: {
                    ...p.evidence,
                    items: p.evidence.items.map((ev) =>
                      ev.id === item.id ? { ...ev, title: v } : ev
                    ),
                  },
                }))
              }
            />
            <Field
              label="Status Label (Completed / In progress / Proposed)"
              value={item.statusLabel}
              onChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  evidence: {
                    ...p.evidence,
                    items: p.evidence.items.map((ev) =>
                      ev.id === item.id ? { ...ev, statusLabel: v } : ev
                    ),
                  },
                }))
              }
            />
          </div>

          <Field
            label="Caption"
            value={item.caption}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                evidence: {
                  ...p.evidence,
                  items: p.evidence.items.map((ev) =>
                    ev.id === item.id ? { ...ev, caption: v } : ev
                  ),
                },
              }))
            }
          />

          <MediaUploaderField
            label="Evidence Photo"
            value={item.imageUrl}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                evidence: {
                  ...p.evidence,
                  items: p.evidence.items.map((ev) =>
                    ev.id === item.id ? { ...ev, imageUrl: v } : ev
                  ),
                },
              }))
            }
            altValue={item.imageAlt}
            onAltChange={(alt) =>
              setDraft((p) => ({
                ...p,
                evidence: {
                  ...p.evidence,
                  items: p.evidence.items.map((ev) =>
                    ev.id === item.id ? { ...ev, imageAlt: alt } : ev
                  ),
                },
              }))
            }
          />
        </Card>
      ))}

      <button
        type="button"
        onClick={() => {
          const nextIdx = String(draft.evidence.items.length + 1).padStart(
            2,
            "0"
          );
          setDraft((p) => ({
            ...p,
            evidence: {
              ...p.evidence,
              items: [
                ...p.evidence.items,
                {
                  id: `ev-${Date.now()}`,
                  indexLabel: `${nextIdx} / ${nextIdx}`,
                  title: "New Evidence Subject",
                  caption: "Describe the photograph here.",
                  statusLabel: "In progress",
                  imageUrl: "",
                  imageAlt: "New Evidence Subject",
                  visible: true,
                },
              ],
            },
          }));
        }}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4e57] bg-[#102024] py-3 text-xs font-medium text-[#9cb0b5] hover:border-[#c9b49b] hover:text-[#c9b49b]"
      >
        <Plus className="h-4 w-4" />
        Add Evidence Tab
      </button>
    </div>
  );
}
