"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectItem, SiteContent } from "@/lib/types";
import { Card, SaveButton, SectionHeader } from "./AdminPrimitives";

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

type CategoryId =
  | "all"
  | "header"
  | "hero"
  | "about"
  | "standard"
  | "projects"
  | "evidence"
  | "contact"
  | "footer"
  | "projectPages"
  | "booking"
  | "labels";

interface EditableTextEntry {
  id: string;
  category: Exclude<CategoryId, "all">;
  group: string;
  label: string;
  value: string;
  multiline?: boolean;
  onChange: (nextVal: string) => void;
}

const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: "all", label: "All Text" },
  { id: "header", label: "Header & Nav" },
  { id: "hero", label: "Hero & Marquee" },
  { id: "about", label: "About & Vision/Mission" },
  { id: "standard", label: "Our Standard" },
  { id: "projects", label: "Projects Carousel" },
  { id: "evidence", label: "Footage & Evidence" },
  { id: "contact", label: "Contact" },
  { id: "footer", label: "Footer" },
  { id: "projectPages", label: "Project Pages" },
  { id: "booking", label: "Booking Form" },
  { id: "labels", label: "404, SEO & UI Labels" },
];

export function HomeSectionEditor({ content, onSave, saving }: EditorProps) {
  const [draft, setDraft] = useState<SiteContent>(content);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const entries = useMemo<EditableTextEntry[]>(() => {
    const list: EditableTextEntry[] = [];

    const add = (
      id: string,
      category: Exclude<CategoryId, "all">,
      group: string,
      label: string,
      value: string,
      onChange: (nextVal: string) => void,
      multiline = false
    ) => {
      list.push({ id, category, group, label, value: value ?? "", multiline, onChange });
    };

    const updateProject = (projId: string, patch: (p: ProjectItem) => Partial<ProjectItem>) => {
      setDraft((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projId ? { ...p, ...patch(p) } : p
        ),
      }));
    };

    // 1. HEADER & NAVIGATION
    add(
      "brand-name",
      "header",
      "Header & Brand Identity",
      "Brand Name",
      draft.siteSettings.brandName,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: { ...p.siteSettings, brandName: v },
        }))
    );
    add(
      "brand-short",
      "header",
      "Header & Brand Identity",
      "Short Brand Word",
      draft.siteSettings.brandShort,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: { ...p.siteSettings, brandShort: v },
        }))
    );
    add(
      "site-location-tag",
      "header",
      "Header & Brand Identity",
      "Location Tag",
      draft.siteSettings.locationTag,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: { ...p.siteSettings, locationTag: v },
        }))
    );
    add(
      "preloader-text",
      "header",
      "Header & Brand Identity",
      "Preloader Text",
      draft.siteSettings.preloaderText,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: { ...p.siteSettings, preloaderText: v },
        }))
    );
    add(
      "header-logo-aria",
      "header",
      "Header & Brand Identity",
      "Header Logo Link Aria-Label",
      draft.siteSettings.header.logoAlt,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, logoAlt: v },
          },
        }))
    );
    add(
      "header-logo-img-alt",
      "header",
      "Header & Brand Identity",
      "Header Logo Image Alt",
      draft.siteSettings.header.logoImageAlt,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, logoImageAlt: v },
          },
        }))
    );
    add(
      "header-primary-nav-aria",
      "header",
      "Header & Brand Identity",
      "Primary Nav Aria-Label",
      draft.siteSettings.header.primaryNavAriaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, primaryNavAriaLabel: v },
          },
        }))
    );
    add(
      "header-mobile-nav-aria",
      "header",
      "Header & Brand Identity",
      "Mobile Nav Aria-Label",
      draft.siteSettings.header.mobileNavAriaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, mobileNavAriaLabel: v },
          },
        }))
    );
    add(
      "header-portal-cta",
      "header",
      "Header & Brand Identity",
      "Portal Button Label",
      draft.siteSettings.header.portalCtaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, portalCtaLabel: v },
          },
        }))
    );
    add(
      "header-menu-open",
      "header",
      "Header & Brand Identity",
      "Mobile Menu Open Label",
      draft.siteSettings.header.mobileMenuOpenLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, mobileMenuOpenLabel: v },
          },
        }))
    );
    add(
      "header-menu-close",
      "header",
      "Header & Brand Identity",
      "Mobile Menu Close Label",
      draft.siteSettings.header.mobileMenuCloseLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            header: { ...p.siteSettings.header, mobileMenuCloseLabel: v },
          },
        }))
    );
    draft.siteSettings.header.navLinks.forEach((link, idx) => {
      add(
        `header-nav-${link.id}`,
        "header",
        "Header & Brand Identity",
        `Desktop Nav Link #${idx + 1}`,
        link.label,
        (v) =>
          setDraft((p) => ({
            ...p,
            siteSettings: {
              ...p.siteSettings,
              header: {
                ...p.siteSettings.header,
                navLinks: p.siteSettings.header.navLinks.map((n) =>
                  n.id === link.id ? { ...n, label: v } : n
                ),
              },
            },
          }))
      );
    });
    draft.siteSettings.header.mobileNavLinks.forEach((link, idx) => {
      add(
        `header-mnav-${link.id}`,
        "header",
        "Header & Brand Identity",
        `Mobile Nav Link #${idx + 1} (${String(idx + 1).padStart(2, "0")})`,
        link.label,
        (v) =>
          setDraft((p) => ({
            ...p,
            siteSettings: {
              ...p.siteSettings,
              header: {
                ...p.siteSettings.header,
                mobileNavLinks: p.siteSettings.header.mobileNavLinks.map((n) =>
                  n.id === link.id ? { ...n, label: v } : n
                ),
              },
            },
          }))
      );
    });

    // 2. HERO & MARQUEE
    add(
      "hero-eyebrow",
      "hero",
      "Hero Section (#top)",
      "Hero Eyebrow",
      draft.hero.eyebrow,
      (v) => setDraft((p) => ({ ...p, hero: { ...p.hero, eyebrow: v } }))
    );
    add(
      "hero-headline",
      "hero",
      "Hero Section (#top)",
      "Hero Main Headline (H1)",
      draft.hero.headline,
      (v) => setDraft((p) => ({ ...p, hero: { ...p.hero, headline: v } }))
    );
    add(
      "hero-scroll-statement",
      "hero",
      "Hero Section (#top)",
      "Hero Scroll Statement",
      draft.hero.scrollStatement,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, scrollStatement: v } }))
    );
    add(
      "hero-play-btn",
      "hero",
      "Hero Section (#top)",
      "Video Play Button Label",
      draft.hero.playButtonLabel,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, playButtonLabel: v } }))
    );
    add(
      "hero-pause-btn",
      "hero",
      "Hero Section (#top)",
      "Video Pause Button Label",
      draft.hero.pauseButtonLabel,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, pauseButtonLabel: v } }))
    );
    add(
      "hero-unmute-btn",
      "hero",
      "Hero Section (#top)",
      "Video Unmute Button Label",
      draft.hero.unmuteButtonLabel,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, unmuteButtonLabel: v } }))
    );
    add(
      "hero-mute-btn",
      "hero",
      "Hero Section (#top)",
      "Video Mute Button Label",
      draft.hero.muteButtonLabel,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, muteButtonLabel: v } }))
    );
    add(
      "hero-interest-label",
      "hero",
      "Hero Section (#top)",
      "Hero Form Dropdown Label",
      draft.hero.interestLabel,
      (v) => setDraft((p) => ({ ...p, hero: { ...p.hero, interestLabel: v } }))
    );
    draft.hero.interestOptions.forEach((opt, idx) => {
      add(
        `hero-opt-${opt.id}`,
        "hero",
        "Hero Section (#top)",
        `Hero Dropdown Option #${idx + 1}`,
        opt.label,
        (v) =>
          setDraft((p) => ({
            ...p,
            hero: {
              ...p.hero,
              interestOptions: p.hero.interestOptions.map((o) =>
                o.id === opt.id ? { ...o, label: v, value: v } : o
              ),
            },
          }))
      );
    });
    add(
      "hero-submit-btn",
      "hero",
      "Hero Section (#top)",
      "Hero Submit Button Text",
      draft.hero.submitButtonLabel,
      (v) =>
        setDraft((p) => ({ ...p, hero: { ...p.hero, submitButtonLabel: v } }))
    );

    add(
      "marquee-aria",
      "hero",
      "Values Marquee Strip",
      "Marquee Accessibility Label",
      draft.marquee.ariaLabel,
      (v) =>
        setDraft((p) => ({ ...p, marquee: { ...p.marquee, ariaLabel: v } }))
    );
    draft.marquee.items.forEach((item, idx) => {
      add(
        `marquee-item-${item.id}`,
        "hero",
        "Values Marquee Strip",
        `Marquee Word #${idx + 1}`,
        item.text,
        (v) =>
          setDraft((p) => ({
            ...p,
            marquee: {
              ...p.marquee,
              items: p.marquee.items.map((m) =>
                m.id === item.id ? { ...m, text: v } : m
              ),
            },
          }))
      );
      add(
        `marquee-item-alt-${item.id}`,
        "hero",
        "Values Marquee Strip",
        `Marquee Image Alt #${idx + 1}`,
        item.imageAlt ?? "",
        (v) =>
          setDraft((p) => ({
            ...p,
            marquee: {
              ...p.marquee,
              items: p.marquee.items.map((m) =>
                m.id === item.id ? { ...m, imageAlt: v } : m
              ),
            },
          }))
      );
    });

    // 3. ABOUT & VISION / MISSION
    add(
      "about-eyebrow",
      "about",
      "About Section (#about)",
      "About Eyebrow / Title",
      draft.about.eyebrow,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, eyebrow: v } }))
    );
    add(
      "about-stat-num",
      "about",
      "About Section (#about)",
      "About Big Stat Number",
      draft.about.statNumber,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, statNumber: v } }))
    );
    add(
      "about-stat-caption",
      "about",
      "About Section (#about)",
      "About Stat Caption",
      draft.about.statCaption,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, statCaption: v } }))
    );
    add(
      "about-headline",
      "about",
      "About Section (#about)",
      "About Headline Statement",
      draft.about.headline,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, headline: v } })),
      true
    );
    add(
      "about-body",
      "about",
      "About Section (#about)",
      "About Body Paragraph",
      draft.about.body,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, body: v } })),
      true
    );
    add(
      "about-cta",
      "about",
      "About Section (#about)",
      "About Button Label",
      draft.about.ctaLabel,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, ctaLabel: v } }))
    );
    add(
      "about-img-alt",
      "about",
      "About Section (#about)",
      "About Photo Alt Text",
      draft.about.imageAlt,
      (v) => setDraft((p) => ({ ...p, about: { ...p.about, imageAlt: v } }))
    );

    add(
      "purpose-aria",
      "about",
      "Vision & Mission Section (#purpose)",
      "Section Aria-Label",
      draft.purpose.ariaLabel,
      (v) =>
        setDraft((p) => ({ ...p, purpose: { ...p.purpose, ariaLabel: v } }))
    );
    draft.purpose.tabs.forEach((tab) => {
      const grp = `Vision & Mission — Slide ${tab.number} (${tab.tabTitle})`;
      const updateTab = (patch: Partial<typeof tab>) =>
        setDraft((p) => ({
          ...p,
          purpose: {
            ...p.purpose,
            tabs: p.purpose.tabs.map((t) =>
              t.id === tab.id ? { ...t, ...patch } : t
            ),
          },
        }));

      add(`pur-${tab.id}-num`, "about", grp, "Tab Number", tab.number, (v) =>
        updateTab({ number: v })
      );
      add(`pur-${tab.id}-title`, "about", grp, "Tab Name", tab.tabTitle, (v) =>
        updateTab({ tabTitle: v })
      );
      add(`pur-${tab.id}-eye`, "about", grp, "Eyebrow", tab.eyebrow, (v) =>
        updateTab({ eyebrow: v })
      );
      add(
        `pur-${tab.id}-ind`,
        "about",
        grp,
        "Counter Indicator",
        tab.indicator,
        (v) => updateTab({ indicator: v })
      );
      add(
        `pur-${tab.id}-head`,
        "about",
        grp,
        "Heading (H2)",
        tab.heading,
        (v) => updateTab({ heading: v }),
        true
      );
      add(
        `pur-${tab.id}-body`,
        "about",
        grp,
        "Body Paragraph",
        tab.body,
        (v) => updateTab({ body: v }),
        true
      );
      add(
        `pur-${tab.id}-btn`,
        "about",
        grp,
        "Helper Button Label",
        tab.helperButtonLabel,
        (v) => updateTab({ helperButtonLabel: v })
      );
      add(
        `pur-${tab.id}-alt`,
        "about",
        grp,
        "Image Alt Text",
        tab.imageAlt,
        (v) => updateTab({ imageAlt: v })
      );
    });

    // 4. OUR STANDARD (#standard)
    add(
      "std-aria",
      "standard",
      "Our Standard Intro (#standard)",
      "Section Aria-Label",
      draft.standard.ariaLabel,
      (v) =>
        setDraft((p) => ({ ...p, standard: { ...p.standard, ariaLabel: v } }))
    );
    add(
      "std-eyebrow",
      "standard",
      "Our Standard Intro (#standard)",
      "Intro Eyebrow",
      draft.standard.introEyebrow,
      (v) =>
        setDraft((p) => ({
          ...p,
          standard: { ...p.standard, introEyebrow: v },
        }))
    );
    add(
      "std-heading",
      "standard",
      "Our Standard Intro (#standard)",
      "Intro Heading (H2)",
      draft.standard.introHeading,
      (v) =>
        setDraft((p) => ({
          ...p,
          standard: { ...p.standard, introHeading: v },
        }))
    );
    add(
      "std-subtitle",
      "standard",
      "Our Standard Intro (#standard)",
      "Intro Subtitle",
      draft.standard.introSubtitle,
      (v) =>
        setDraft((p) => ({
          ...p,
          standard: { ...p.standard, introSubtitle: v },
        })),
      true
    );
    draft.standard.slides.forEach((slide) => {
      const grp = `Our Standard — Pillar ${slide.number}: ${slide.title}`;
      const updateSlide = (patch: Partial<typeof slide>) =>
        setDraft((p) => ({
          ...p,
          standard: {
            ...p.standard,
            slides: p.standard.slides.map((s) =>
              s.id === slide.id ? { ...s, ...patch } : s
            ),
          },
        }));

      add(`std-${slide.id}-num`, "standard", grp, "Pillar Number", slide.number, (v) =>
        updateSlide({ number: v })
      );
      add(`std-${slide.id}-title`, "standard", grp, "Pillar Heading (H3)", slide.title, (v) =>
        updateSlide({ title: v })
      );
      add(
        `std-${slide.id}-sub`,
        "standard",
        grp,
        "Pillar Subheading",
        slide.subheading,
        (v) => updateSlide({ subheading: v })
      );
      add(
        `std-${slide.id}-desc`,
        "standard",
        grp,
        "Pillar Description",
        slide.description,
        (v) => updateSlide({ description: v }),
        true
      );
      add(`std-${slide.id}-alt`, "standard", grp, "Image Alt Text", slide.imageAlt, (v) =>
        updateSlide({ imageAlt: v })
      );
    });

    // 5. PROJECTS CAROUSEL (#projects)
    add(
      "projsec-eyebrow",
      "projects",
      "Projects Showcase Header (#projects)",
      "Section Eyebrow",
      draft.projectsSection.eyebrow,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, eyebrow: v },
        }))
    );
    add(
      "projsec-heading",
      "projects",
      "Projects Showcase Header (#projects)",
      "Section Heading (H2)",
      draft.projectsSection.heading,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, heading: v },
        }))
    );
    add(
      "projsec-subtitle",
      "projects",
      "Projects Showcase Header (#projects)",
      "Intro Paragraph",
      draft.projectsSection.subtitle,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, subtitle: v },
        })),
      true
    );
    add(
      "projsec-carousel-aria",
      "projects",
      "Projects Showcase Header (#projects)",
      "Carousel Aria-Label",
      draft.projectsSection.carouselAriaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, carouselAriaLabel: v },
        }))
    );
    add(
      "projsec-type-label",
      "projects",
      "Projects Showcase Header (#projects)",
      "Card Metadata Label: Type",
      draft.projectsSection.typeLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, typeLabel: v },
        }))
    );
    add(
      "projsec-loc-label",
      "projects",
      "Projects Showcase Header (#projects)",
      "Card Metadata Label: Location",
      draft.projectsSection.locationLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, locationLabel: v },
        }))
    );
    add(
      "projsec-det-label",
      "projects",
      "Projects Showcase Header (#projects)",
      "Card Metadata Label: Details",
      draft.projectsSection.detailsLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, detailsLabel: v },
        }))
    );
    add(
      "projsec-desktop-cta",
      "projects",
      "Projects Showcase Header (#projects)",
      "Desktop Card Button Label",
      draft.projectsSection.desktopCtaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, desktopCtaLabel: v },
        }))
    );
    add(
      "projsec-mobile-cta",
      "projects",
      "Projects Showcase Header (#projects)",
      "Explore / Mobile Card Button Label",
      draft.projectsSection.mobileCtaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, mobileCtaLabel: v },
        }))
    );
    add(
      "projsec-choose-label",
      "projects",
      "Projects Showcase Header (#projects)",
      "Choose Project Selector Aria-Label",
      draft.projectsSection.chooseProjectLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, chooseProjectLabel: v },
        }))
    );
    add(
      "projsec-selector-prefix",
      "projects",
      "Projects Showcase Header (#projects)",
      "Selector Button Prefix (e.g. Show)",
      draft.projectsSection.selectorPrefixLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          projectsSection: { ...p.projectsSection, selectorPrefixLabel: v },
        }))
    );

    draft.projects.forEach((proj) => {
      const grp = `Homepage Project Card ${proj.order} — ${proj.title}`;
      add(`pcard-${proj.id}-order`, "projects", grp, "Order Number", proj.order, (v) =>
        updateProject(proj.id, () => ({ order: v }))
      );
      add(`pcard-${proj.id}-title`, "projects", grp, "Project Title", proj.title, (v) =>
        updateProject(proj.id, () => ({ title: v }))
      );
      add(`pcard-${proj.id}-type`, "projects", grp, "Type", proj.type, (v) =>
        updateProject(proj.id, () => ({ type: v }))
      );
      add(`pcard-${proj.id}-loc`, "projects", grp, "Location", proj.location, (v) =>
        updateProject(proj.id, () => ({ location: v }))
      );
      add(
        `pcard-${proj.id}-det`,
        "projects",
        grp,
        "Card Details Text",
        proj.shortDetails,
        (v) => updateProject(proj.id, () => ({ shortDetails: v })),
        true
      );
      add(
        `pcard-${proj.id}-alt`,
        "projects",
        grp,
        "Card Image Alt Text",
        proj.cardImageAlt,
        (v) => updateProject(proj.id, () => ({ cardImageAlt: v }))
      );
    });

    // 6. CONSTRUCTION FOOTAGE & EVIDENCE (#evidence)
    add(
      "footage-aria",
      "evidence",
      "Construction Footage Video Section",
      "Section Aria-Label",
      draft.constructionFootage.ariaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          constructionFootage: { ...p.constructionFootage, ariaLabel: v },
        }))
    );
    add(
      "footage-statement",
      "evidence",
      "Construction Footage Video Section",
      "Overlay Statement",
      draft.constructionFootage.overlayStatement,
      (v) =>
        setDraft((p) => ({
          ...p,
          constructionFootage: {
            ...p.constructionFootage,
            overlayStatement: v,
          },
        }))
    );
    add(
      "ev-eyebrow",
      "evidence",
      "Evidence in Detail (#evidence)",
      "Section Eyebrow",
      draft.evidence.eyebrow,
      (v) => setDraft((p) => ({ ...p, evidence: { ...p.evidence, eyebrow: v } }))
    );
    add(
      "ev-heading",
      "evidence",
      "Evidence in Detail (#evidence)",
      "Section Heading (H2)",
      draft.evidence.heading,
      (v) => setDraft((p) => ({ ...p, evidence: { ...p.evidence, heading: v } }))
    );
    add(
      "ev-subtitle",
      "evidence",
      "Evidence in Detail (#evidence)",
      "Section Subheading",
      draft.evidence.subtitle,
      (v) => setDraft((p) => ({ ...p, evidence: { ...p.evidence, subtitle: v } }))
    );
    add(
      "ev-tablist-aria",
      "evidence",
      "Evidence in Detail (#evidence)",
      "Tablist Aria-Label",
      draft.evidence.tablistAriaLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          evidence: { ...p.evidence, tablistAriaLabel: v },
        }))
    );
    draft.evidence.items.forEach((ev) => {
      const grp = `Evidence Tab ${ev.indexLabel} — ${ev.title}`;
      const updateEv = (patch: Partial<typeof ev>) =>
        setDraft((p) => ({
          ...p,
          evidence: {
            ...p.evidence,
            items: p.evidence.items.map((item) =>
              item.id === ev.id ? { ...item, ...patch } : item
            ),
          },
        }));

      add(`ev-${ev.id}-idx`, "evidence", grp, "Counter Label", ev.indexLabel, (v) =>
        updateEv({ indexLabel: v })
      );
      add(`ev-${ev.id}-title`, "evidence", grp, "Tab & Card Title (H3)", ev.title, (v) =>
        updateEv({ title: v })
      );
      add(`ev-${ev.id}-status`, "evidence", grp, "Status Badge Label", ev.statusLabel, (v) =>
        updateEv({ statusLabel: v })
      );
      add(
        `ev-${ev.id}-cap`,
        "evidence",
        grp,
        "Description / Caption",
        ev.caption,
        (v) => updateEv({ caption: v }),
        true
      );
      add(`ev-${ev.id}-alt`, "evidence", grp, "Image Alt Text", ev.imageAlt, (v) =>
        updateEv({ imageAlt: v })
      );
    });

    // 7. CONTACT SECTION (#contact)
    add(
      "contact-eyebrow",
      "contact",
      "Contact Section (#contact)",
      "Eyebrow",
      draft.contactSection.eyebrow,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, eyebrow: v },
        }))
    );
    add(
      "contact-heading",
      "contact",
      "Contact Section (#contact)",
      "Heading (H2)",
      draft.contactSection.heading,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, heading: v },
        }))
    );
    add(
      "contact-address",
      "contact",
      "Contact Section (#contact)",
      "Office Address",
      draft.contactSection.address,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, address: v },
        }))
    );
    add(
      "contact-email",
      "contact",
      "Contact Section (#contact)",
      "Email Address",
      draft.contactSection.email,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, email: v },
        }))
    );
    add(
      "contact-phone",
      "contact",
      "Contact Section (#contact)",
      "Phone Number",
      draft.contactSection.phone,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, phone: v },
        }))
    );
    add(
      "contact-img-alt",
      "contact",
      "Contact Section (#contact)",
      "Side Image Alt Text",
      draft.contactSection.imageAlt,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, imageAlt: v },
        }))
    );
    add(
      "contact-name-lbl",
      "contact",
      "Contact Form Fields",
      "Full Name Field Label",
      draft.contactSection.nameLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, nameLabel: v },
        }))
    );
    add(
      "contact-name-ph",
      "contact",
      "Contact Form Fields",
      "Full Name Placeholder",
      draft.contactSection.namePlaceholder,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, namePlaceholder: v },
        }))
    );
    add(
      "contact-email-lbl",
      "contact",
      "Contact Form Fields",
      "Email Field Label",
      draft.contactSection.emailLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, emailLabel: v },
        }))
    );
    add(
      "contact-email-ph",
      "contact",
      "Contact Form Fields",
      "Email Placeholder",
      draft.contactSection.emailPlaceholder,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, emailPlaceholder: v },
        }))
    );
    add(
      "contact-phone-lbl",
      "contact",
      "Contact Form Fields",
      "Phone Field Label",
      draft.contactSection.phoneLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, phoneLabel: v },
        }))
    );
    add(
      "contact-phone-ph",
      "contact",
      "Contact Form Fields",
      "Phone Placeholder",
      draft.contactSection.phonePlaceholder,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, phonePlaceholder: v },
        }))
    );
    add(
      "contact-int-lbl",
      "contact",
      "Contact Form Fields",
      "Interest Dropdown Label",
      draft.contactSection.interestLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, interestLabel: v },
        }))
    );
    add(
      "contact-int-def",
      "contact",
      "Contact Form Fields",
      "Interest Default Option",
      draft.contactSection.interestDefaultOption,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, interestDefaultOption: v },
        }))
    );
    draft.contactSection.interestOptions.forEach((opt, idx) => {
      add(
        `contact-int-opt-${opt.id}`,
        "contact",
        "Contact Form Fields",
        `Interest Dropdown Choice #${idx + 1}`,
        opt.label,
        (v) =>
          setDraft((p) => ({
            ...p,
            contactSection: {
              ...p.contactSection,
              interestOptions: p.contactSection.interestOptions.map((o) =>
                o.id === opt.id ? { ...o, label: v, value: v } : o
              ),
            },
          }))
      );
    });
    add(
      "contact-msg-lbl",
      "contact",
      "Contact Form Fields",
      "Message Field Label",
      draft.contactSection.messageLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, messageLabel: v },
        }))
    );
    add(
      "contact-msg-ph",
      "contact",
      "Contact Form Fields",
      "Message Placeholder",
      draft.contactSection.messagePlaceholder,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, messagePlaceholder: v },
        }))
    );
    add(
      "contact-submit-lbl",
      "contact",
      "Contact Form Fields",
      "Submit Button Text",
      draft.contactSection.submitButtonLabel,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, submitButtonLabel: v },
        }))
    );
    add(
      "contact-req-note",
      "contact",
      "Contact Form Fields",
      "Required Fields Helper Text",
      draft.contactSection.requiredNote,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, requiredNote: v },
        }))
    );
    add(
      "contact-success",
      "contact",
      "Contact Form Fields",
      "Success Message",
      draft.contactSection.successMessage,
      (v) =>
        setDraft((p) => ({
          ...p,
          contactSection: { ...p.contactSection, successMessage: v },
        })),
      true
    );

    // 8. FOOTER
    const updateFooter = (patch: Partial<SiteContent["siteSettings"]["footer"]>) =>
      setDraft((p) => ({
        ...p,
        siteSettings: {
          ...p.siteSettings,
          footer: { ...p.siteSettings.footer, ...patch },
        },
      }));

    add("ft-logo-alt", "footer", "Global Footer", "Footer Logo Alt", draft.siteSettings.footer.logoAlt, (v) =>
      updateFooter({ logoAlt: v })
    );
    add("ft-loc-tag", "footer", "Global Footer", "Location Tagline", draft.siteSettings.footer.locationTag, (v) =>
      updateFooter({ locationTag: v })
    );
    add("ft-heading", "footer", "Global Footer", "Footer Heading (H2)", draft.siteSettings.footer.heading, (v) =>
      updateFooter({ heading: v })
    );
    add(
      "ft-summary",
      "footer",
      "Global Footer",
      "Footer Summary Paragraph",
      draft.siteSettings.footer.summary,
      (v) => updateFooter({ summary: v }),
      true
    );
    add("ft-nav-aria", "footer", "Global Footer", "Footer Nav Aria-Label", draft.siteSettings.footer.navAriaLabel, (v) =>
      updateFooter({ navAriaLabel: v })
    );
    add("ft-contact-col", "footer", "Global Footer", "Column 1 Heading", draft.siteSettings.footer.contactColumnTitle, (v) =>
      updateFooter({ contactColumnTitle: v })
    );
    add("ft-address", "footer", "Global Footer", "Footer Address", draft.siteSettings.footer.address, (v) =>
      updateFooter({ address: v })
    );
    add("ft-email", "footer", "Global Footer", "Footer Email", draft.siteSettings.footer.email, (v) =>
      updateFooter({ email: v })
    );
    add("ft-phone", "footer", "Global Footer", "Footer Phone", draft.siteSettings.footer.phone, (v) =>
      updateFooter({ phone: v })
    );
    add("ft-ql-title", "footer", "Global Footer", "Column 2 Heading", draft.siteSettings.footer.quickLinksTitle, (v) =>
      updateFooter({ quickLinksTitle: v })
    );
    draft.siteSettings.footer.quickLinks.forEach((ql, idx) => {
      add(`ft-ql-${ql.id}`, "footer", "Global Footer", `Quick Link #${idx + 1}`, ql.label, (v) =>
        updateFooter({
          quickLinks: draft.siteSettings.footer.quickLinks.map((item) =>
            item.id === ql.id ? { ...item, label: v } : item
          ),
        })
      );
    });
    draft.siteSettings.footer.socialLinks.forEach((soc, idx) => {
      add(`ft-soc-${soc.id}`, "footer", "Global Footer", `Social Link #${idx + 1}`, soc.label, (v) =>
        updateFooter({
          socialLinks: draft.siteSettings.footer.socialLinks.map((item) =>
            item.id === soc.id ? { ...item, label: v } : item
          ),
        })
      );
    });
    add("ft-copy", "footer", "Global Footer", "Copyright Line", draft.siteSettings.footer.copyrightText, (v) =>
      updateFooter({ copyrightText: v })
    );
    add("ft-portal", "footer", "Global Footer", "Footer Portal Link Label", draft.siteSettings.footer.portalLinkLabel, (v) =>
      updateFooter({ portalLinkLabel: v })
    );
    add("ft-top", "footer", "Global Footer", "Back to Top Label", draft.siteSettings.footer.backToTopLabel, (v) =>
      updateFooter({ backToTopLabel: v })
    );

    // 9. PROJECT DETAIL PAGES
    draft.projects.forEach((proj) => {
      const grp = `Project Detail Page: ${proj.title} (/${proj.slug})`;
      add(`pd-${proj.id}-back`, "projectPages", grp, "Back Pill Link Label", proj.backPillLabel, (v) =>
        updateProject(proj.id, () => ({ backPillLabel: v }))
      );
      add(`pd-${proj.id}-heroalt`, "projectPages", grp, "Hero Image Alt Text", proj.heroImageAlt, (v) =>
        updateProject(proj.id, () => ({ heroImageAlt: v }))
      );
      add(`pd-${proj.id}-deveye`, "projectPages", grp, "Development Eyebrow", proj.developmentEyebrow, (v) =>
        updateProject(proj.id, () => ({ developmentEyebrow: v }))
      );
      add(
        `pd-${proj.id}-devdesc`,
        "projectPages",
        grp,
        "Development Description",
        proj.developmentDescription,
        (v) => updateProject(proj.id, () => ({ developmentDescription: v })),
        true
      );
      add(`pd-${proj.id}-map`, "projectPages", grp, "Map Link Label", proj.mapLinkLabel, (v) =>
        updateProject(proj.id, () => ({ mapLinkLabel: v }))
      );
      add(`pd-${proj.id}-faccount`, "projectPages", grp, "Facilities Count Label", proj.facilitiesCountLabel, (v) =>
        updateProject(proj.id, () => ({ facilitiesCountLabel: v }))
      );
      add(`pd-${proj.id}-bookcta`, "projectPages", grp, "Booking Form CTA Label", proj.bookingFormCtaLabel, (v) =>
        updateProject(proj.id, () => ({ bookingFormCtaLabel: v }))
      );
      add(`pd-${proj.id}-touchcta`, "projectPages", grp, "Get in Touch CTA Label", proj.getInTouchCtaLabel, (v) =>
        updateProject(proj.id, () => ({ getInTouchCtaLabel: v }))
      );
      add(`pd-${proj.id}-faceye`, "projectPages", grp, "Facilities Eyebrow", proj.facilitiesEyebrow, (v) =>
        updateProject(proj.id, () => ({ facilitiesEyebrow: v }))
      );
      add(`pd-${proj.id}-fachead`, "projectPages", grp, "Facilities Heading", proj.facilitiesHeading, (v) =>
        updateProject(proj.id, () => ({ facilitiesHeading: v }))
      );
      proj.facilities.forEach((fac, idx) => {
        add(
          `pd-${proj.id}-fac-${fac.id}-idx`,
          "projectPages",
          grp,
          `Facility #${idx + 1} Index`,
          fac.indexLabel,
          (v) =>
            updateProject(proj.id, (cur) => ({
              facilities: cur.facilities.map((f) =>
                f.id === fac.id ? { ...f, indexLabel: v } : f
              ),
            }))
        );
        add(
          `pd-${proj.id}-fac-${fac.id}-title`,
          "projectPages",
          grp,
          `Facility #${idx + 1} Title`,
          fac.title,
          (v) =>
            updateProject(proj.id, (cur) => ({
              facilities: cur.facilities.map((f) =>
                f.id === fac.id ? { ...f, title: v } : f
              ),
            }))
        );
      });
      add(`pd-${proj.id}-galeye`, "projectPages", grp, "Gallery Eyebrow", proj.galleryEyebrow, (v) =>
        updateProject(proj.id, () => ({ galleryEyebrow: v }))
      );
      add(`pd-${proj.id}-galhead`, "projectPages", grp, "Gallery Heading", proj.galleryHeading, (v) =>
        updateProject(proj.id, () => ({ galleryHeading: v }))
      );
      add(`pd-${proj.id}-galbadge`, "projectPages", grp, "Gallery Badge", proj.galleryBadge, (v) =>
        updateProject(proj.id, () => ({ galleryBadge: v }))
      );
      proj.gallery.forEach((gal, idx) => {
        add(
          `pd-${proj.id}-gal-${gal.id}`,
          "projectPages",
          grp,
          `Gallery Photo #${idx + 1} Caption`,
          gal.caption,
          (v) =>
            updateProject(proj.id, (cur) => ({
              gallery: cur.gallery.map((g) =>
                g.id === gal.id ? { ...g, caption: v, imageAlt: v } : g
              ),
            }))
        );
      });
      add(`pd-${proj.id}-dleye`, "projectPages", grp, "Downloads Eyebrow", proj.downloadsEyebrow, (v) =>
        updateProject(proj.id, () => ({ downloadsEyebrow: v }))
      );
      add(`pd-${proj.id}-dlhead`, "projectPages", grp, "Downloads Heading", proj.downloadsHeading, (v) =>
        updateProject(proj.id, () => ({ downloadsHeading: v }))
      );
      proj.downloads.forEach((dl, idx) => {
        add(
          `pd-${proj.id}-dl-${dl.id}-idx`,
          "projectPages",
          grp,
          `Download #${idx + 1} Index`,
          dl.indexLabel,
          (v) =>
            updateProject(proj.id, (cur) => ({
              downloads: cur.downloads.map((d) =>
                d.id === dl.id ? { ...d, indexLabel: v } : d
              ),
            }))
        );
        add(
          `pd-${proj.id}-dl-${dl.id}-title`,
          "projectPages",
          grp,
          `Download #${idx + 1} Title`,
          dl.title,
          (v) =>
            updateProject(proj.id, (cur) => ({
              downloads: cur.downloads.map((d) =>
                d.id === dl.id ? { ...d, title: v } : d
              ),
            }))
        );
      });
      add(`pd-${proj.id}-enqeye`, "projectPages", grp, "Enquire Eyebrow", proj.enquireEyebrow, (v) =>
        updateProject(proj.id, () => ({ enquireEyebrow: v }))
      );
      add(`pd-${proj.id}-enqhead`, "projectPages", grp, "Enquire Heading", proj.enquireHeading, (v) =>
        updateProject(proj.id, () => ({ enquireHeading: v }))
      );
      add(
        `pd-${proj.id}-enqcta`,
        "projectPages",
        grp,
        "Enquire Secondary CTA Label",
        proj.enquireSecondaryCtaLabel,
        (v) => updateProject(proj.id, () => ({ enquireSecondaryCtaLabel: v }))
      );
      add(
        `pd-${proj.id}-nextlbl`,
        "projectPages",
        grp,
        "Next Development Label",
        proj.nextDevelopmentLabel,
        (v) => updateProject(proj.id, () => ({ nextDevelopmentLabel: v }))
      );
      add(
        `pd-${proj.id}-nexttitle`,
        "projectPages",
        grp,
        "Next Development Title",
        proj.nextDevelopmentTitle,
        (v) => updateProject(proj.id, () => ({ nextDevelopmentTitle: v }))
      );
    });

    // 10. BOOKING FORM (/one-signature-tower/booking-form)
    const updateBooking = (patch: Partial<SiteContent["bookingFormPage"]>) =>
      setDraft((p) => ({
        ...p,
        bookingFormPage: { ...p.bookingFormPage, ...patch },
      }));

    add("bf-back", "booking", "Booking Form Header & Letter", "Back Link Label", draft.bookingFormPage.backLinkLabel, (v) =>
      updateBooking({ backLinkLabel: v })
    );
    add("bf-heading", "booking", "Booking Form Header & Letter", "Page Heading (H1)", draft.bookingFormPage.heading, (v) =>
      updateBooking({ heading: v })
    );
    add("bf-sub", "booking", "Booking Form Header & Letter", "Subtitle", draft.bookingFormPage.subtitle, (v) =>
      updateBooking({ subtitle: v })
    );
    add("bf-sal-title", "booking", "Booking Form Header & Letter", "Salutation Title", draft.bookingFormPage.salutationTitle, (v) =>
      updateBooking({ salutationTitle: v })
    );
    add(
      "bf-sal-body",
      "booking",
      "Booking Form Header & Letter",
      "Opening Letter Paragraph",
      draft.bookingFormPage.salutationBody,
      (v) => updateBooking({ salutationBody: v }),
      true
    );

    const fieldGroups: Array<{
      key: "applicantFields" | "nomineeFields" | "unitFields";
      titleKey: "applicantSectionTitle" | "nomineeSectionTitle" | "unitSectionTitle";
      groupName: string;
    }> = [
      { key: "applicantFields", titleKey: "applicantSectionTitle", groupName: "Booking Form — Applicant Fields" },
      { key: "nomineeFields", titleKey: "nomineeSectionTitle", groupName: "Booking Form — Nominee Fields" },
      { key: "unitFields", titleKey: "unitSectionTitle", groupName: "Booking Form — Unit Fields" },
    ];
    fieldGroups.forEach(({ key, titleKey, groupName }) => {
      add(`bf-${titleKey}`, "booking", groupName, "Fieldset Heading", draft.bookingFormPage[titleKey], (v) =>
        updateBooking({ [titleKey]: v })
      );
      draft.bookingFormPage[key].forEach((f, idx) => {
        add(`bf-${key}-${f.id}-lbl`, "booking", groupName, `Field #${idx + 1} Label`, f.label, (v) =>
          updateBooking({
            [key]: draft.bookingFormPage[key].map((item) =>
              item.id === f.id ? { ...item, label: v } : item
            ),
          })
        );
        add(
          `bf-${key}-${f.id}-ph`,
          "booking",
          groupName,
          `Field #${idx + 1} Placeholder`,
          f.placeholder,
          (v) =>
            updateBooking({
              [key]: draft.bookingFormPage[key].map((item) =>
                item.id === f.id ? { ...item, placeholder: v } : item
              ),
            })
        );
      });
    });

    add("bf-dec-title", "booking", "Booking Form — Declaration & Submit", "Declaration Heading", draft.bookingFormPage.declarationSectionTitle, (v) =>
      updateBooking({ declarationSectionTitle: v })
    );
    add("bf-terms-toggle", "booking", "Booking Form — Declaration & Submit", "Terms Collapsible Summary", draft.bookingFormPage.termsToggleLabel, (v) =>
      updateBooking({ termsToggleLabel: v })
    );
    add(
      "bf-agree",
      "booking",
      "Booking Form — Declaration & Submit",
      "Agreement Checkbox Text",
      draft.bookingFormPage.agreementCheckboxText,
      (v) => updateBooking({ agreementCheckboxText: v }),
      true
    );
    add("bf-date-lbl", "booking", "Booking Form — Declaration & Submit", "Date Field Label", draft.bookingFormPage.dateLabel, (v) =>
      updateBooking({ dateLabel: v })
    );
    add("bf-sig-lbl", "booking", "Booking Form — Declaration & Submit", "Signature Field Label", draft.bookingFormPage.signatureLabel, (v) =>
      updateBooking({ signatureLabel: v })
    );
    add("bf-submit-lbl", "booking", "Booking Form — Declaration & Submit", "Submit Button Label", draft.bookingFormPage.submitButtonLabel, (v) =>
      updateBooking({ submitButtonLabel: v })
    );
    add("bf-req-note", "booking", "Booking Form — Declaration & Submit", "Required Note", draft.bookingFormPage.requiredNote, (v) =>
      updateBooking({ requiredNote: v })
    );
    add(
      "bf-success",
      "booking",
      "Booking Form — Declaration & Submit",
      "Success Message",
      draft.bookingFormPage.successMessage,
      (v) => updateBooking({ successMessage: v }),
      true
    );

    draft.bookingFormPage.termsClauses.forEach((clause) => {
      add(
        `bf-cl-${clause.id}`,
        "booking",
        "Booking Form — Terms & Conditions (32 Clauses)",
        `Clause #${clause.clauseNumber}`,
        clause.text,
        (v) =>
          updateBooking({
            termsClauses: draft.bookingFormPage.termsClauses.map((c) =>
              c.id === clause.id ? { ...c, text: v } : c
            ),
          }),
        true
      );
    });

    // 11. 404, SEO TITLES & UI LABELS
    add(
      "seo-global-title",
      "labels",
      "Page <title> & SEO Titles",
      "Homepage <title> (Meta Title)",
      draft.siteSettings.globalSeo.metaTitle,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            globalSeo: { ...p.siteSettings.globalSeo, metaTitle: v },
          },
        }))
    );
    add(
      "seo-global-desc",
      "labels",
      "Page <title> & SEO Titles",
      "Homepage Meta Description",
      draft.siteSettings.globalSeo.metaDescription,
      (v) =>
        setDraft((p) => ({
          ...p,
          siteSettings: {
            ...p.siteSettings,
            globalSeo: { ...p.siteSettings.globalSeo, metaDescription: v },
          },
        })),
      true
    );
    draft.projects.forEach((proj) => {
      add(
        `seo-proj-${proj.id}-title`,
        "labels",
        "Page <title> & SEO Titles",
        `${proj.title} — Page <title>`,
        proj.seo.metaTitle,
        (v) =>
          updateProject(proj.id, (cur) => ({
            seo: { ...cur.seo, metaTitle: v },
          }))
      );
    });
    add(
      "seo-bf-title",
      "labels",
      "Page <title> & SEO Titles",
      "Booking Form — Page <title>",
      draft.bookingFormPage.seo.metaTitle,
      (v) =>
        updateBooking({
          seo: { ...draft.bookingFormPage.seo, metaTitle: v },
        })
    );

    const updateUi = (patch: Partial<SiteContent["uiLabels"]>) =>
      setDraft((p) => ({ ...p, uiLabels: { ...p.uiLabels, ...patch } }));

    add("ui-gal-prev", "labels", "Gallery, Lightbox & Contact Labels", "Gallery Previous Aria-Label", draft.uiLabels.galleryPrevAria, (v) =>
      updateUi({ galleryPrevAria: v })
    );
    add("ui-gal-next", "labels", "Gallery, Lightbox & Contact Labels", "Gallery Next Aria-Label", draft.uiLabels.galleryNextAria, (v) =>
      updateUi({ galleryNextAria: v })
    );
    add("ui-gal-open", "labels", "Gallery, Lightbox & Contact Labels", "Gallery Open Photo Prefix", draft.uiLabels.galleryOpenPhotoPrefix, (v) =>
      updateUi({ galleryOpenPhotoPrefix: v })
    );
    add("ui-lb-aria", "labels", "Gallery, Lightbox & Contact Labels", "Lightbox Modal Aria-Label", draft.uiLabels.lightboxAria, (v) =>
      updateUi({ lightboxAria: v })
    );
    add("ui-lb-close", "labels", "Gallery, Lightbox & Contact Labels", "Lightbox Close Aria-Label", draft.uiLabels.lightboxCloseAria, (v) =>
      updateUi({ lightboxCloseAria: v })
    );
    add("ui-lb-prev", "labels", "Gallery, Lightbox & Contact Labels", "Lightbox Previous Aria-Label", draft.uiLabels.lightboxPrevAria, (v) =>
      updateUi({ lightboxPrevAria: v })
    );
    add("ui-lb-next", "labels", "Gallery, Lightbox & Contact Labels", "Lightbox Next Aria-Label", draft.uiLabels.lightboxNextAria, (v) =>
      updateUi({ lightboxNextAria: v })
    );
    add("ui-enq-addr", "labels", "Gallery, Lightbox & Contact Labels", "Project Enquire Label: Address", draft.uiLabels.enquireAddressLabel, (v) =>
      updateUi({ enquireAddressLabel: v })
    );
    add("ui-enq-email", "labels", "Gallery, Lightbox & Contact Labels", "Project Enquire Label: Email", draft.uiLabels.enquireEmailLabel, (v) =>
      updateUi({ enquireEmailLabel: v })
    );
    add("ui-enq-phone", "labels", "Gallery, Lightbox & Contact Labels", "Project Enquire Label: Phone", draft.uiLabels.enquirePhoneLabel, (v) =>
      updateUi({ enquirePhoneLabel: v })
    );
    add("ui-c-valhead", "labels", "Validation Error Messages", "Contact Validation Heading", draft.uiLabels.contactValidationHeading, (v) =>
      updateUi({ contactValidationHeading: v })
    );
    add("ui-c-nameerr", "labels", "Validation Error Messages", "Contact Empty Name Error", draft.uiLabels.contactNameError, (v) =>
      updateUi({ contactNameError: v })
    );
    add("ui-c-emailerr", "labels", "Validation Error Messages", "Contact Empty Email Error", draft.uiLabels.contactEmailError, (v) =>
      updateUi({ contactEmailError: v })
    );
    add("ui-c-interr", "labels", "Validation Error Messages", "Contact Empty Interest Error", draft.uiLabels.contactInterestError, (v) =>
      updateUi({ contactInterestError: v })
    );
    add("ui-c-msgerr", "labels", "Validation Error Messages", "Contact Short Message Error", draft.uiLabels.contactMessageError, (v) =>
      updateUi({ contactMessageError: v })
    );
    add("ui-b-valhead", "labels", "Validation Error Messages", "Booking Validation Heading", draft.uiLabels.bookingValidationHeading, (v) =>
      updateUi({ bookingValidationHeading: v })
    );
    add("ui-b-termserr", "labels", "Validation Error Messages", "Booking Terms Checkbox Error", draft.uiLabels.bookingTermsError, (v) =>
      updateUi({ bookingTermsError: v })
    );

    const update404 = (patch: Partial<SiteContent["notFoundPage"]>) =>
      setDraft((p) => ({
        ...p,
        notFoundPage: { ...p.notFoundPage, ...patch },
      }));

    add("nf-label", "labels", "404 Not Found Page", "404 Label", draft.notFoundPage.label, (v) =>
      update404({ label: v })
    );
    add(
      "nf-msg",
      "labels",
      "404 Not Found Page",
      "404 Message",
      draft.notFoundPage.message,
      (v) => update404({ message: v }),
      true
    );
    add("nf-cta1", "labels", "404 Not Found Page", "Primary Button Label", draft.notFoundPage.primaryCtaLabel, (v) =>
      update404({ primaryCtaLabel: v })
    );
    add("nf-cta2", "labels", "404 Not Found Page", "Secondary Button Label", draft.notFoundPage.secondaryCtaLabel, (v) =>
      update404({ secondaryCtaLabel: v })
    );
    draft.notFoundPage.quickLinks.forEach((ql, idx) => {
      add(`nf-ql-${ql.id}`, "labels", "404 Not Found Page", `404 Quick Link #${idx + 1}`, ql.label, (v) =>
        update404({
          quickLinks: draft.notFoundPage.quickLinks.map((item) =>
            item.id === ql.id ? { ...item, label: v } : item
          ),
        })
      );
    });
    add("nf-loc", "labels", "404 Not Found Page", "404 Footer Location", draft.notFoundPage.footerLocation, (v) =>
      update404({ footerLocation: v })
    );
    add("nf-email", "labels", "404 Not Found Page", "404 Footer Email", draft.notFoundPage.footerEmail, (v) =>
      update404({ footerEmail: v })
    );
    add("nf-phone", "labels", "404 Not Found Page", "404 Footer Phone", draft.notFoundPage.footerPhone, (v) =>
      update404({ footerPhone: v })
    );

    return list;
  }, [draft]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (activeCategory !== "all" && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.value.toLowerCase().includes(q) ||
        entry.label.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q)
      );
    });
  }, [entries, activeCategory, searchQuery]);

  const groupedEntries = useMemo(() => {
    const map = new Map<string, EditableTextEntry[]>();
    for (const item of filteredEntries) {
      const existing = map.get(item.group);
      if (existing) {
        existing.push(item);
      } else {
        map.set(item.group, [item]);
      }
    }
    return Array.from(map.entries());
  }, [filteredEntries]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Home — Every Word on the Website"
        description={`Every single text, heading, button, label, and clause from one-developers-six.vercel.app (${entries.length} total editable items). Edit any word below and click Save.`}
        rightSlot={
          <SaveButton
            saving={saving}
            label="Save All Home Text"
            onClick={() =>
              onSave(
                draft,
                "home",
                "all-text",
                "Updated website text in Home section"
              )
            }
          />
        }
      />

      {/* Search & Section Filter Controls */}
      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8ea3a8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any word or phrase on the website (e.g. Welcome to One, Rizvia, Khaadi, Fairtrade, 08)..."
              className="w-full rounded-lg border border-[#294851] bg-[#0e1d21] py-2 pl-9 pr-9 text-sm text-[#ede8e0] placeholder-[#688086] outline-none focus:border-[#c9b49b]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-[#8ea3a8] hover:text-[#ede8e0]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="shrink-0 text-xs font-medium text-[#c9b49b]">
            Showing {filteredEntries.length} of {entries.length} text items
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? entries.length
                : entries.filter((e) => e.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat.id
                    ? "bg-[#c9b49b] text-[#112226]"
                    : "border border-[#25434b] bg-[#0e1d21] text-[#b6c5c9] hover:border-[#c9b49b]/50 hover:text-[#ede8e0]"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </Card>

      {/* Grouped Editable Text Fields */}
      {groupedEntries.length === 0 ? (
        <Card>
          <p className="py-6 text-center text-sm text-[#8ea3a8]">
            No website text matched &quot;{searchQuery}&quot;.
          </p>
        </Card>
      ) : (
        <div className="space-y-5">
          {groupedEntries.map(([groupName, items]) => (
            <Card key={groupName} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25434b] pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#c9b49b]">
                  {groupName}
                </h2>
                <span className="text-[11px] text-[#8ea3a8]">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {items.map((item) => (
                  <label
                    key={item.id}
                    className={`block space-y-1.5 rounded-lg border border-[#25434b] bg-[#0e1d21] p-3 transition focus-within:border-[#c9b49b] ${
                      item.multiline ? "md:col-span-2" : ""
                    }`}
                  >
                    <span className="block text-[11px] font-medium text-[#dfd7cb]">
                      {item.label}
                    </span>
                    {item.multiline ? (
                      <textarea
                        rows={item.value.length > 220 ? 4 : 2}
                        value={item.value}
                        onChange={(e) => item.onChange(e.target.value)}
                        className="w-full rounded-md border border-[#294851] bg-[#162b30] px-3 py-2 text-sm leading-relaxed text-[#ede8e0] outline-none transition focus:border-[#c9b49b]"
                      />
                    ) : (
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => item.onChange(e.target.value)}
                        className="w-full rounded-md border border-[#294851] bg-[#162b30] px-3 py-1.5 text-sm text-[#ede8e0] outline-none transition focus:border-[#c9b49b]"
                      />
                    )}
                  </label>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Bottom Save Bar */}
      <div className="flex items-center justify-end border-t border-[#25434b] pt-4">
        <SaveButton
          saving={saving}
          label="Save All Home Text"
          onClick={() =>
            onSave(
              draft,
              "home",
              "all-text",
              "Updated website text in Home section"
            )
          }
        />
      </div>
    </div>
  );
}
