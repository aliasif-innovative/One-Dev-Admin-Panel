"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  FolderPlus,
  GripVertical,
  Pencil,
  Plus,
} from "lucide-react";
import {
  ProjectDownloadItem,
  ProjectFacilityItem,
  ProjectGalleryItem,
  ProjectItem,
  SiteContent,
} from "@/lib/types";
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

type ProjectSubTab =
  | "basic"
  | "development"
  | "facilities"
  | "gallery"
  | "downloads"
  | "seo";

export function ProjectsEditor({
  content,
  selectedSlug,
  onSelectSlug,
  onSave,
  saving,
}: {
  content: SiteContent;
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onSave: (
    nextContent: SiteContent,
    moduleName: string,
    recordId: string,
    summary: string
  ) => Promise<void>;
  saving: boolean;
}) {
  const [draft, setDraft] = useState<SiteContent>(content);
  const [subTab, setSubTab] = useState<ProjectSubTab>("basic");

  // Keep draft synced when content resets externally
  React.useEffect(() => {
    setDraft(content);
  }, [content]);

  const activeProject = selectedSlug
    ? draft.projects.find((p) => p.slug === selectedSlug) || null
    : null;

  function updateProject(slug: string, patch: Partial<ProjectItem>) {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.slug === slug ? { ...p, ...patch } : p
      ),
    }));
  }

  function addNewProject() {
    const num = String(draft.projects.length + 1).padStart(2, "0");
    const slug = `new-project-${Date.now().toString().slice(-4)}`;
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      order: num,
      slug,
      title: "New Development",
      type: "Residential",
      location: "Karachi, Pakistan",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Karachi%2C%20Pakistan",
      shortDetails: "Describe bedrooms, size, or highlights here",
      cardImageUrl:
        "https://one-developers-six.vercel.app/projects/one-signature-tower/front%20view.jpg",
      cardImageAlt: "New Development",
      linkMode: "internal",
      externalUrl: "",
      visible: true,
      backPillLabel: "Our developments",
      heroImageUrl:
        "https://one-developers-six.vercel.app/projects/one-signature-tower/one-tower.jpg",
      heroImageAlt: "New Development",
      developmentEyebrow: "The development",
      developmentDescription: "Write the full story of this project here.",
      mapLinkLabel: "View on map",
      facilitiesCountLabel: "Facilities",
      hasBookingForm: false,
      bookingFormCtaLabel: "Booking form",
      bookingFormHref: "",
      getInTouchCtaLabel: "Get in touch",
      facilitiesEyebrow: "Facilities",
      facilitiesHeading: "Everything in one place.",
      facilities: [],
      galleryEyebrow: "Gallery",
      galleryHeading: "See the space.",
      galleryBadge: "",
      gallery: [],
      downloadsEyebrow: "Downloads",
      downloadsHeading: "Take it with you.",
      downloads: [],
      enquireEyebrow: "Get in touch",
      enquireHeading: "Talk to us about New Development.",
      enquireSecondaryCtaLabel: "Send an enquiry",
      nextDevelopmentLabel: "Next development",
      nextDevelopmentSlug: draft.projects[0]?.slug || "one-signature-tower",
      nextDevelopmentTitle: draft.projects[0]?.title || "One Signature Tower",
      nextDevelopmentImageUrl: draft.projects[0]?.heroImageUrl || "",
      seo: {
        metaTitle: "New Development — One Developers",
        metaDescription: "Explore this development by One Developers.",
        keywords: "One Developers, New Development, Karachi",
        ogTitle: "New Development — One Developers",
        ogDescription: "Explore this development by One Developers.",
        ogImage: "",
        canonicalUrl: `https://one-developers-six.vercel.app/${slug}`,
        robots: "index, follow",
        sectionTag: `/${slug}`,
      },
    };
    setDraft((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
    onSelectSlug(slug);
    setSubTab("basic");
  }

  function deleteProject(slug: string) {
    const next = {
      ...draft,
      projects: draft.projects.filter((p) => p.slug !== slug),
    };
    setDraft(next);
    if (selectedSlug === slug) onSelectSlug(null);
    void onSave(next, "projects", slug, `Deleted project ${slug}`);
  }

  // DETAIL VIEW FOR ONE PROJECT
  if (activeProject) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#25434b] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSlug(null)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#294851] bg-[#162b30] px-3 py-1.5 text-xs text-[#dfd7cb] hover:border-zinc-500"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#c9b49b]/15 px-2 py-0.5 text-[11px] font-semibold text-[#c9b49b]">
                  {activeProject.order}
                </span>
                <h1 className="text-xl font-semibold text-[#ede8e0]">
                  {activeProject.title}
                </h1>
              </div>
              <p className="text-xs text-[#9cb0b5]">
                Edit every single word, facility, photo, PDF download, and SEO meta tag for this project.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`/preview/projects/${activeProject.slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-[#294851] bg-[#162b30] px-3 py-1.5 text-xs text-[#dfd7cb] hover:border-[#c9b49b] hover:text-[#c9b49b]"
            >
              <span>Preview Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <SaveButton
              saving={saving}
              label="Save Project"
              onClick={() =>
                onSave(
                  draft,
                  "projects",
                  activeProject.slug,
                  `Updated project ${activeProject.title}`
                )
              }
            />
          </div>
        </div>

        {/* Simple Tab Bar */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#25434b] bg-[#102024] p-1.5">
          {(
            [
              ["basic", "1. Basic Info & Card"],
              ["development", "2. Hero & Description"],
              ["facilities", `3. Facilities (${activeProject.facilities.length})`],
              ["gallery", `4. Photo Gallery (${activeProject.gallery.length})`],
              ["downloads", `5. PDF Downloads (${activeProject.downloads.length})`],
              ["seo", "6. Next Project & SEO"],
            ] as Array<[ProjectSubTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                subTab === id
                  ? "bg-[#c9b49b] text-[#112226]"
                  : "text-[#9cb0b5] hover:bg-[#1a3339] hover:text-[#ede8e0]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* SEO for this project — always visible at top */}
        <SeoEditorCard
          title={`${activeProject.title} — Page SEO & Meta Tags`}
          seo={activeProject.seo}
          onChange={(seo) => updateProject(activeProject.slug, { seo })}
          onSave={() =>
            onSave(
              draft,
              "projects-seo",
              activeProject.slug,
              `Updated SEO for ${activeProject.title}`
            )
          }
          saving={saving}
        />

        {subTab === "basic" && (
          <Card className="space-y-4">
            <GroupTitle hint="Controls how this project appears on the Homepage Projects slider/accordion">
              Project Card & Homepage Listing
            </GroupTitle>
            <div className="grid gap-4 md:grid-cols-4">
              <Field
                label="Order Number"
                value={activeProject.order}
                onChange={(v) => updateProject(activeProject.slug, { order: v })}
                hint="e.g. 01, 02"
              />
              <div className="md:col-span-2">
                <Field
                  label="Project Title"
                  value={activeProject.title}
                  onChange={(v) => updateProject(activeProject.slug, { title: v })}
                />
              </div>
              <Field
                label="Category / Type"
                value={activeProject.type}
                onChange={(v) => updateProject(activeProject.slug, { type: v })}
                hint="Residential, Retail, Industrial..."
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="URL Slug"
                value={activeProject.slug}
                onChange={(v) => {
                  const clean = v.toLowerCase().replace(/[^a-z0-9-]/g, "-");
                  updateProject(activeProject.slug, { slug: clean });
                  onSelectSlug(clean);
                }}
                hint="Web address part (e.g. one-signature-tower)"
              />
              <Field
                label="Location"
                value={activeProject.location}
                onChange={(v) => updateProject(activeProject.slug, { location: v })}
              />
            </div>

            <TextAreaField
              label="Short Card Summary (shown on homepage project list)"
              value={activeProject.shortDetails}
              onChange={(v) =>
                updateProject(activeProject.slug, { shortDetails: v })
              }
              rows={2}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="block text-xs font-medium text-[#dfd7cb]">
                  Where should clicking this project go?
                </span>
                <select
                  value={activeProject.linkMode}
                  onChange={(e) =>
                    updateProject(activeProject.slug, {
                      linkMode: e.target.value as "internal" | "external",
                    })
                  }
                  className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] px-3 py-2 text-sm text-[#ede8e0] outline-none focus:border-[#c9b49b]"
                >
                  <option value="internal">
                    Full detail page inside this website
                  </option>
                  <option value="external">
                    External link (e.g. onedevelopers.pk)
                  </option>
                </select>
              </label>

              <Field
                label="External URL (only if set to External link)"
                value={activeProject.externalUrl}
                onChange={(v) =>
                  updateProject(activeProject.slug, { externalUrl: v })
                }
                placeholder="https://onedevelopers.pk/#developments"
              />
            </div>

            <MediaUploaderField
              label="Homepage Card Image"
              value={activeProject.cardImageUrl}
              onChange={(v) =>
                updateProject(activeProject.slug, { cardImageUrl: v })
              }
              altValue={activeProject.cardImageAlt}
              onAltChange={(alt) =>
                updateProject(activeProject.slug, { cardImageAlt: alt })
              }
            />

            <div className="flex items-center justify-between pt-2">
              <VisibleToggle
                checked={activeProject.visible}
                onChange={(v) =>
                  updateProject(activeProject.slug, { visible: v })
                }
                label="Show this project on the website"
              />
              <DeleteButton onClick={() => deleteProject(activeProject.slug)} />
            </div>
          </Card>
        )}

        {subTab === "development" && (
          <Card className="space-y-4">
            <GroupTitle hint="Top banner and story section inside the project's own page">
              Hero & Development Story
            </GroupTitle>
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Back Button Label"
                value={activeProject.backPillLabel}
                onChange={(v) =>
                  updateProject(activeProject.slug, { backPillLabel: v })
                }
              />
              <Field
                label="Story Eyebrow Label"
                value={activeProject.developmentEyebrow}
                onChange={(v) =>
                  updateProject(activeProject.slug, { developmentEyebrow: v })
                }
              />
            </div>

            <MediaUploaderField
              label="Project Detail Hero Image"
              value={activeProject.heroImageUrl}
              onChange={(v) =>
                updateProject(activeProject.slug, { heroImageUrl: v })
              }
              altValue={activeProject.heroImageAlt}
              onAltChange={(alt) =>
                updateProject(activeProject.slug, { heroImageAlt: alt })
              }
            />

            <TextAreaField
              label="Full Development Description"
              value={activeProject.developmentDescription}
              onChange={(v) =>
                updateProject(activeProject.slug, { developmentDescription: v })
              }
              rows={4}
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field
                label="Google Maps URL"
                value={activeProject.mapUrl}
                onChange={(v) =>
                  updateProject(activeProject.slug, { mapUrl: v })
                }
              />
              <Field
                label="Map Link Text"
                value={activeProject.mapLinkLabel}
                onChange={(v) =>
                  updateProject(activeProject.slug, { mapLinkLabel: v })
                }
              />
              <Field
                label="Facilities Count Label"
                value={activeProject.facilitiesCountLabel}
                onChange={(v) =>
                  updateProject(activeProject.slug, { facilitiesCountLabel: v })
                }
              />
            </div>

            <div className="rounded-lg border border-[#25434b] bg-[#0b0b0e] p-4 space-y-3">
              <VisibleToggle
                checked={activeProject.hasBookingForm}
                onChange={(v) =>
                  updateProject(activeProject.slug, { hasBookingForm: v })
                }
                label="Show Online Booking Form button on this project page"
              />
              <div className="grid gap-4 md:grid-cols-3">
                <Field
                  label="Booking Button Label"
                  value={activeProject.bookingFormCtaLabel}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      bookingFormCtaLabel: v,
                    })
                  }
                />
                <Field
                  label="Booking Form Link"
                  value={activeProject.bookingFormHref}
                  onChange={(v) =>
                    updateProject(activeProject.slug, { bookingFormHref: v })
                  }
                />
                <Field
                  label="Get in Touch Button Label"
                  value={activeProject.getInTouchCtaLabel}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      getInTouchCtaLabel: v,
                    })
                  }
                />
              </div>
            </div>
          </Card>
        )}

        {subTab === "facilities" && (
          <div className="space-y-4">
            <Card className="grid gap-4 md:grid-cols-2">
              <Field
                label="Facilities Eyebrow"
                value={activeProject.facilitiesEyebrow}
                onChange={(v) =>
                  updateProject(activeProject.slug, { facilitiesEyebrow: v })
                }
              />
              <Field
                label="Facilities Heading"
                value={activeProject.facilitiesHeading}
                onChange={(v) =>
                  updateProject(activeProject.slug, { facilitiesHeading: v })
                }
              />
            </Card>

            {activeProject.facilities.map((fac, idx) => (
              <Card key={fac.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#9cb0b5]">
                    <GripVertical className="h-4 w-4 text-[#6e858b]" />
                    <span>Facility #{idx + 1}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <VisibleToggle
                      checked={fac.visible}
                      onChange={(v) => {
                        const nextFacs = activeProject.facilities.map((f) =>
                          f.id === fac.id ? { ...f, visible: v } : f
                        );
                        updateProject(activeProject.slug, {
                          facilities: nextFacs,
                        });
                      }}
                    />
                    <DeleteButton
                      onClick={() => {
                        const nextFacs = activeProject.facilities.filter(
                          (f) => f.id !== fac.id
                        );
                        updateProject(activeProject.slug, {
                          facilities: nextFacs,
                        });
                      }}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <Field
                    label="Index Label (e.g. 01 / 05)"
                    value={fac.indexLabel}
                    onChange={(v) => {
                      const nextFacs = activeProject.facilities.map((f) =>
                        f.id === fac.id ? { ...f, indexLabel: v } : f
                      );
                      updateProject(activeProject.slug, {
                        facilities: nextFacs,
                      });
                    }}
                  />
                  <div className="md:col-span-2">
                    <Field
                      label="Facility Name"
                      value={fac.title}
                      onChange={(v) => {
                        const nextFacs = activeProject.facilities.map((f) =>
                          f.id === fac.id ? { ...f, title: v } : f
                        );
                        updateProject(activeProject.slug, {
                          facilities: nextFacs,
                        });
                      }}
                    />
                  </div>
                </div>

                <MediaUploaderField
                  label="Facility Photo"
                  value={fac.imageUrl}
                  onChange={(v) => {
                    const nextFacs = activeProject.facilities.map((f) =>
                      f.id === fac.id ? { ...f, imageUrl: v } : f
                    );
                    updateProject(activeProject.slug, { facilities: nextFacs });
                  }}
                  altValue={fac.imageAlt}
                  onAltChange={(alt) => {
                    const nextFacs = activeProject.facilities.map((f) =>
                      f.id === fac.id ? { ...f, imageAlt: alt } : f
                    );
                    updateProject(activeProject.slug, { facilities: nextFacs });
                  }}
                />
              </Card>
            ))}

            <button
              type="button"
              onClick={() => {
                const nextNum = String(
                  activeProject.facilities.length + 1
                ).padStart(2, "0");
                const newFac: ProjectFacilityItem = {
                  id: `fac-${Date.now()}`,
                  indexLabel: `${nextNum} / ${nextNum}`,
                  title: "New Facility",
                  imageUrl: activeProject.heroImageUrl,
                  imageAlt: "New Facility",
                  visible: true,
                };
                updateProject(activeProject.slug, {
                  facilities: [...activeProject.facilities, newFac],
                });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4e57] bg-[#102024] py-3 text-xs font-medium text-[#9cb0b5] transition hover:border-[#c9b49b] hover:text-[#c9b49b]"
            >
              <Plus className="h-4 w-4" />
              Add Facility
            </button>
          </div>
        )}

        {subTab === "gallery" && (
          <div className="space-y-4">
            <Card className="grid gap-4 md:grid-cols-3">
              <Field
                label="Gallery Eyebrow"
                value={activeProject.galleryEyebrow}
                onChange={(v) =>
                  updateProject(activeProject.slug, { galleryEyebrow: v })
                }
              />
              <Field
                label="Gallery Heading"
                value={activeProject.galleryHeading}
                onChange={(v) =>
                  updateProject(activeProject.slug, { galleryHeading: v })
                }
              />
              <Field
                label="Gallery Badge (leave empty if built)"
                value={activeProject.galleryBadge}
                onChange={(v) =>
                  updateProject(activeProject.slug, { galleryBadge: v })
                }
                placeholder="e.g. Artist’s impression"
              />
            </Card>

            {activeProject.gallery.map((photo, idx) => (
              <Card key={photo.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#9cb0b5]">
                    Photograph {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-3">
                    <VisibleToggle
                      checked={photo.visible}
                      onChange={(v) => {
                        const nextGal = activeProject.gallery.map((g) =>
                          g.id === photo.id ? { ...g, visible: v } : g
                        );
                        updateProject(activeProject.slug, { gallery: nextGal });
                      }}
                    />
                    <DeleteButton
                      onClick={() => {
                        const nextGal = activeProject.gallery.filter(
                          (g) => g.id !== photo.id
                        );
                        updateProject(activeProject.slug, { gallery: nextGal });
                      }}
                    />
                  </div>
                </div>

                <Field
                  label="Photo Caption (shown in gallery & lightbox)"
                  value={photo.caption}
                  onChange={(v) => {
                    const nextGal = activeProject.gallery.map((g) =>
                      g.id === photo.id ? { ...g, caption: v } : g
                    );
                    updateProject(activeProject.slug, { gallery: nextGal });
                  }}
                />

                <MediaUploaderField
                  label="Gallery Image"
                  value={photo.imageUrl}
                  onChange={(v) => {
                    const nextGal = activeProject.gallery.map((g) =>
                      g.id === photo.id ? { ...g, imageUrl: v } : g
                    );
                    updateProject(activeProject.slug, { gallery: nextGal });
                  }}
                  altValue={photo.imageAlt}
                  onAltChange={(alt) => {
                    const nextGal = activeProject.gallery.map((g) =>
                      g.id === photo.id ? { ...g, imageAlt: alt } : g
                    );
                    updateProject(activeProject.slug, { gallery: nextGal });
                  }}
                />
              </Card>
            ))}

            <button
              type="button"
              onClick={() => {
                const newPhoto: ProjectGalleryItem = {
                  id: `gal-${Date.now()}`,
                  caption: "New gallery photograph",
                  imageUrl: activeProject.heroImageUrl,
                  imageAlt: "New gallery photograph",
                  visible: true,
                };
                updateProject(activeProject.slug, {
                  gallery: [...activeProject.gallery, newPhoto],
                });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4e57] bg-[#102024] py-3 text-xs font-medium text-[#9cb0b5] transition hover:border-[#c9b49b] hover:text-[#c9b49b]"
            >
              <Plus className="h-4 w-4" />
              Add Gallery Photograph
            </button>
          </div>
        )}

        {subTab === "downloads" && (
          <div className="space-y-4">
            <Card className="grid gap-4 md:grid-cols-2">
              <Field
                label="Downloads Eyebrow"
                value={activeProject.downloadsEyebrow}
                onChange={(v) =>
                  updateProject(activeProject.slug, { downloadsEyebrow: v })
                }
              />
              <Field
                label="Downloads Heading"
                value={activeProject.downloadsHeading}
                onChange={(v) =>
                  updateProject(activeProject.slug, { downloadsHeading: v })
                }
              />
            </Card>

            {activeProject.downloads.map((dl) => (
              <Card key={dl.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9cb0b5]">
                    Document {dl.indexLabel}
                  </span>
                  <div className="flex items-center gap-3">
                    <VisibleToggle
                      checked={dl.visible}
                      onChange={(v) => {
                        const nextDls = activeProject.downloads.map((d) =>
                          d.id === dl.id ? { ...d, visible: v } : d
                        );
                        updateProject(activeProject.slug, {
                          downloads: nextDls,
                        });
                      }}
                    />
                    <DeleteButton
                      onClick={() => {
                        const nextDls = activeProject.downloads.filter(
                          (d) => d.id !== dl.id
                        );
                        updateProject(activeProject.slug, {
                          downloads: nextDls,
                        });
                      }}
                    />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <Field
                    label="Number (e.g. 01)"
                    value={dl.indexLabel}
                    onChange={(v) => {
                      const nextDls = activeProject.downloads.map((d) =>
                        d.id === dl.id ? { ...d, indexLabel: v } : d
                      );
                      updateProject(activeProject.slug, { downloads: nextDls });
                    }}
                  />
                  <div className="md:col-span-2">
                    <Field
                      label="PDF Title"
                      value={dl.title}
                      onChange={(v) => {
                        const nextDls = activeProject.downloads.map((d) =>
                          d.id === dl.id ? { ...d, title: v } : d
                        );
                        updateProject(activeProject.slug, {
                          downloads: nextDls,
                        });
                      }}
                    />
                  </div>
                </div>
                <MediaUploaderField
                  label="PDF File URL (or Upload PDF)"
                  value={dl.fileUrl}
                  onChange={(v) => {
                    const nextDls = activeProject.downloads.map((d) =>
                      d.id === dl.id ? { ...d, fileUrl: v } : d
                    );
                    updateProject(activeProject.slug, { downloads: nextDls });
                  }}
                  mediaKind="pdf"
                />
              </Card>
            ))}

            <button
              type="button"
              onClick={() => {
                const idx = String(activeProject.downloads.length + 1).padStart(
                  2,
                  "0"
                );
                const newDl: ProjectDownloadItem = {
                  id: `dl-${Date.now()}`,
                  indexLabel: idx,
                  title: "New Document",
                  fileUrl: "",
                  visible: true,
                };
                updateProject(activeProject.slug, {
                  downloads: [...activeProject.downloads, newDl],
                });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4e57] bg-[#102024] py-3 text-xs font-medium text-[#9cb0b5] transition hover:border-[#c9b49b] hover:text-[#c9b49b]"
            >
              <Plus className="h-4 w-4" />
              Add PDF Download
            </button>
          </div>
        )}

        {subTab === "seo" && (
          <div className="space-y-4">
            <Card className="space-y-4">
              <GroupTitle>Enquire Banner & Next Development Link</GroupTitle>
              <div className="grid gap-4 md:grid-cols-3">
                <Field
                  label="Enquire Eyebrow"
                  value={activeProject.enquireEyebrow}
                  onChange={(v) =>
                    updateProject(activeProject.slug, { enquireEyebrow: v })
                  }
                />
                <Field
                  label="Enquire Heading"
                  value={activeProject.enquireHeading}
                  onChange={(v) =>
                    updateProject(activeProject.slug, { enquireHeading: v })
                  }
                />
                <Field
                  label="Enquire Button Label"
                  value={activeProject.enquireSecondaryCtaLabel}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      enquireSecondaryCtaLabel: v,
                    })
                  }
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Field
                  label="Next Banner Label"
                  value={activeProject.nextDevelopmentLabel}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      nextDevelopmentLabel: v,
                    })
                  }
                />
                <Field
                  label="Next Project Title"
                  value={activeProject.nextDevelopmentTitle}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      nextDevelopmentTitle: v,
                    })
                  }
                />
                <Field
                  label="Next Project Slug"
                  value={activeProject.nextDevelopmentSlug}
                  onChange={(v) =>
                    updateProject(activeProject.slug, {
                      nextDevelopmentSlug: v,
                    })
                  }
                />
              </div>

              <MediaUploaderField
                label="Next Development Banner Image"
                value={activeProject.nextDevelopmentImageUrl}
                onChange={(v) =>
                  updateProject(activeProject.slug, {
                    nextDevelopmentImageUrl: v,
                  })
                }
              />
            </Card>
          </div>
        )}
      </div>
    );
  }

  // LIST VIEW FOR ALL PROJECTS (matches Reference Image 4!)
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Projects & Developments"
        description="Edit the Projects section heading, all 7 developments, their facilities, 14-photo galleries, PDF brochures, and individual SEO meta tags."
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addNewProject}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2d4e57] bg-[#1a3339] px-3 py-1.5 text-xs font-medium text-[#ede8e0] hover:border-[#c9b49b] hover:text-[#c9b49b]"
            >
              <FolderPlus className="h-3.5 w-3.5" />
              + Add project
            </button>
            <SaveButton
              saving={saving}
              onClick={() =>
                onSave(
                  draft,
                  "projects",
                  "section",
                  "Saved Projects section and list"
                )
              }
            />
          </div>
        }
      />

      {/* SEO for Projects Section — right at the top */}
      <SeoEditorCard
        title="Projects Section — SEO & Meta Tags"
        seo={draft.projectsSection.seo}
        onChange={(seo) =>
          setDraft((prev) => ({
            ...prev,
            projectsSection: { ...prev.projectsSection, seo },
          }))
        }
        onSave={() =>
          onSave(
            draft,
            "projects-seo",
            "section",
            "Updated Projects Section SEO"
          )
        }
        saving={saving}
      />

      {/* Section Header Copy */}
      <Card className="space-y-4">
        <GroupTitle hint="Words shown above the 7 project cards on the homepage">
          Homepage Projects Section Copy
        </GroupTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Eyebrow (Desktop)"
            value={draft.projectsSection.eyebrow}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, eyebrow: v },
              }))
            }
          />
          <Field
            label="Section Heading"
            value={draft.projectsSection.heading}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, heading: v },
              }))
            }
          />
        </div>
        <TextAreaField
          label="Section Subtitle"
          value={draft.projectsSection.subtitle}
          onChange={(v) =>
            setDraft((prev) => ({
              ...prev,
              projectsSection: { ...prev.projectsSection, subtitle: v },
            }))
          }
          rows={2}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Desktop Button Label"
            value={draft.projectsSection.desktopCtaLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, desktopCtaLabel: v },
              }))
            }
          />
          <Field
            label="Mobile / Explore Button Label"
            value={draft.projectsSection.mobileCtaLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, mobileCtaLabel: v },
              }))
            }
          />
          <Field
            label="Dots Aria Label"
            value={draft.projectsSection.chooseProjectLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: {
                  ...prev.projectsSection,
                  chooseProjectLabel: v,
                },
              }))
            }
          />
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          <Field
            label="Carousel Aria Label"
            value={draft.projectsSection.carouselAriaLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: {
                  ...prev.projectsSection,
                  carouselAriaLabel: v,
                },
              }))
            }
          />
          <Field
            label="Type Label"
            value={draft.projectsSection.typeLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, typeLabel: v },
              }))
            }
          />
          <Field
            label="Location Label"
            value={draft.projectsSection.locationLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, locationLabel: v },
              }))
            }
          />
          <Field
            label="Details Label"
            value={draft.projectsSection.detailsLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: { ...prev.projectsSection, detailsLabel: v },
              }))
            }
          />
          <Field
            label="Selector Prefix"
            value={draft.projectsSection.selectorPrefixLabel}
            onChange={(v) =>
              setDraft((prev) => ({
                ...prev,
                projectsSection: {
                  ...prev.projectsSection,
                  selectorPrefixLabel: v,
                },
              }))
            }
          />
        </div>
      </Card>

      {/* Project Cards List */}
      <div className="space-y-3">
        {draft.projects.map((proj) => (
          <Card key={proj.id} className="p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <GripVertical className="hidden h-4 w-4 text-[#6e858b] sm:block" />
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#294851] bg-[#0b1619]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.cardImageUrl}
                    alt={proj.cardImageAlt || proj.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#0e1d21] px-1.5 py-0.5 text-[11px] font-semibold text-[#c9b49b]">
                    {proj.order}
                  </span>
                  <h3 className="text-base font-semibold text-[#ede8e0]">
                    {proj.title}
                  </h3>
                  <span className="rounded border border-[#294851] px-2 py-0.5 text-[11px] text-[#dfd7cb]">
                    {proj.type}
                  </span>
                  <span className="text-xs text-[#8ea3a8]">· {proj.location}</span>
                </div>
                <p className="line-clamp-2 text-xs text-[#9cb0b5]">
                  {proj.shortDetails}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-[#8ea3a8]">
                  <span>
                    Mode:{" "}
                    <strong className="text-[#dfd7cb]">
                      {proj.linkMode === "internal"
                        ? "Full Internal Page"
                        : "External Link"}
                    </strong>
                  </span>
                  <span>Facilities: {proj.facilities.length}</span>
                  <span>Gallery: {proj.gallery.length} photos</span>
                  <span>PDFs: {proj.downloads.length}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSlug(proj.slug);
                      setSubTab("basic");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#c9b49b] px-3 py-1.5 text-xs font-semibold text-[#112226] hover:bg-[#d8c5ae]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit All Details
                  </button>
                  <DeleteButton onClick={() => deleteProject(proj.slug)} />
                </div>
                <VisibleToggle
                  checked={proj.visible}
                  onChange={(v) => {
                    const next = {
                      ...draft,
                      projects: draft.projects.map((p) =>
                        p.id === proj.id ? { ...p, visible: v } : p
                      ),
                    };
                    setDraft(next);
                  }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
