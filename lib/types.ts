export interface SeoMeta {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  robots: string;
  sectionTag?: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  external: boolean;
  visible: boolean;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  visible: boolean;
}

export interface MarqueeItem {
  id: string;
  text: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface InterestOption {
  id: string;
  label: string;
  value: string;
  visible: boolean;
}

export interface PurposeTabItem {
  id: string;
  number: string;
  tabTitle: string;
  eyebrow: string;
  indicator: string;
  heading: string;
  body: string;
  helperButtonLabel: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface StandardSlideItem {
  id: string;
  number: string;
  title: string;
  subheading: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface EvidenceItem {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  statusLabel: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface ProjectFacilityItem {
  id: string;
  indexLabel: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface ProjectGalleryItem {
  id: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface ProjectDownloadItem {
  id: string;
  indexLabel: string;
  title: string;
  fileUrl: string;
  visible: boolean;
}

export interface ProjectItem {
  id: string;
  order: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  mapUrl: string;
  shortDetails: string;
  cardImageUrl: string;
  cardImageAlt: string;
  linkMode: "internal" | "external";
  externalUrl: string;
  visible: boolean;
  // Detail page content
  backPillLabel: string;
  heroImageUrl: string;
  heroImageAlt: string;
  developmentEyebrow: string;
  developmentDescription: string;
  mapLinkLabel: string;
  facilitiesCountLabel: string;
  hasBookingForm: boolean;
  bookingFormCtaLabel: string;
  bookingFormHref: string;
  getInTouchCtaLabel: string;
  facilitiesEyebrow: string;
  facilitiesHeading: string;
  facilities: ProjectFacilityItem[];
  galleryEyebrow: string;
  galleryHeading: string;
  galleryBadge: string;
  gallery: ProjectGalleryItem[];
  downloadsEyebrow: string;
  downloadsHeading: string;
  downloads: ProjectDownloadItem[];
  enquireEyebrow: string;
  enquireHeading: string;
  enquireSecondaryCtaLabel: string;
  nextDevelopmentLabel: string;
  nextDevelopmentSlug: string;
  nextDevelopmentTitle: string;
  nextDevelopmentImageUrl: string;
  seo: SeoMeta;
}

export interface FormFieldConfig {
  id: string;
  label: string;
  placeholder: string;
  required: boolean;
  helperText?: string;
}

export interface BookingClauseItem {
  id: string;
  clauseNumber: number;
  text: string;
  visible: boolean;
}

export interface SiteContent {
  siteSettings: {
    brandName: string;
    brandShort: string;
    locationTag: string;
    preloaderText: string;
    faviconUrl: string;
    themeColor: string;
    fontFamily: string;
    palette: {
      rosewood: string;
      petrol: string;
      graphite: string;
      sandstone: string;
      bone: string;
    };
    header: {
      logoSymbolUrl: string;
      logoAlt: string;
      logoImageAlt: string;
      primaryNavAriaLabel: string;
      mobileNavAriaLabel: string;
      navLinks: NavLinkItem[];
      mobileNavLinks: NavLinkItem[];
      portalCtaLabel: string;
      portalCtaUrl: string;
      mobileMenuOpenLabel: string;
      mobileMenuCloseLabel: string;
    };
    footer: {
      logoFullUrl: string;
      logoAlt: string;
      locationTag: string;
      heading: string;
      summary: string;
      navAriaLabel: string;
      socialLinks: SocialLinkItem[];
      contactColumnTitle: string;
      address: string;
      email: string;
      phone: string;
      phoneHref: string;
      quickLinksTitle: string;
      quickLinks: NavLinkItem[];
      copyrightText: string;
      portalLinkLabel: string;
      portalLinkUrl: string;
      backToTopLabel: string;
    };
    globalSeo: SeoMeta;
  };
  hero: {
    eyebrow: string;
    headline: string;
    scrollStatement: string;
    videoUrl: string;
    posterImageUrl: string;
    playButtonLabel: string;
    pauseButtonLabel: string;
    unmuteButtonLabel: string;
    muteButtonLabel: string;
    interestLabel: string;
    interestOptions: InterestOption[];
    submitButtonLabel: string;
    seo: SeoMeta;
  };
  marquee: {
    ariaLabel: string;
    items: MarqueeItem[];
    seo: SeoMeta;
  };
  about: {
    imageUrl: string;
    imageAlt: string;
    statNumber: string;
    statCaption: string;
    eyebrow: string;
    headline: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    seo: SeoMeta;
  };
  purpose: {
    ariaLabel: string;
    tabs: PurposeTabItem[];
    seo: SeoMeta;
  };
  standard: {
    ariaLabel: string;
    introEyebrow: string;
    introHeading: string;
    introSubtitle: string;
    slides: StandardSlideItem[];
    seo: SeoMeta;
  };
  projectsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    carouselAriaLabel: string;
    typeLabel: string;
    locationLabel: string;
    detailsLabel: string;
    desktopCtaLabel: string;
    mobileCtaLabel: string;
    chooseProjectLabel: string;
    selectorPrefixLabel: string;
    seo: SeoMeta;
  };
  projects: ProjectItem[];
  uiLabels: {
    galleryPrevAria: string;
    galleryNextAria: string;
    galleryOpenPhotoPrefix: string;
    lightboxAria: string;
    lightboxCloseAria: string;
    lightboxPrevAria: string;
    lightboxNextAria: string;
    enquireAddressLabel: string;
    enquireEmailLabel: string;
    enquirePhoneLabel: string;
    contactValidationHeading: string;
    contactNameError: string;
    contactEmailError: string;
    contactInterestError: string;
    contactMessageError: string;
    bookingValidationHeading: string;
    bookingTermsError: string;
  };
  constructionFootage: {
    ariaLabel: string;
    videoUrl: string;
    posterImageUrl: string;
    overlayStatement: string;
    seo: SeoMeta;
  };
  evidence: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tablistAriaLabel: string;
    items: EvidenceItem[];
    seo: SeoMeta;
  };
  contactSection: {
    imageUrl: string;
    imageAlt: string;
    eyebrow: string;
    heading: string;
    address: string;
    email: string;
    phone: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    interestLabel: string;
    interestDefaultOption: string;
    interestOptions: InterestOption[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButtonLabel: string;
    requiredNote: string;
    successMessage: string;
    seo: SeoMeta;
  };
  bookingFormPage: {
    backLinkLabel: string;
    backLinkHref: string;
    heading: string;
    subtitle: string;
    salutationTitle: string;
    salutationBody: string;
    applicantSectionTitle: string;
    applicantFields: FormFieldConfig[];
    nomineeSectionTitle: string;
    nomineeFields: FormFieldConfig[];
    unitSectionTitle: string;
    unitFields: FormFieldConfig[];
    declarationSectionTitle: string;
    termsToggleLabel: string;
    termsClauses: BookingClauseItem[];
    agreementCheckboxText: string;
    dateLabel: string;
    signatureLabel: string;
    submitButtonLabel: string;
    requiredNote: string;
    successMessage: string;
    seo: SeoMeta;
  };
  notFoundPage: {
    label: string;
    message: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    quickLinks: NavLinkItem[];
    footerLocation: string;
    footerEmail: string;
    footerPhone: string;
    seo: SeoMeta;
  };
}

export interface EnquiryItem {
  id: string;
  type: "Contact" | "Booking" | "Hero Quick Enquiry";
  name: string;
  email?: string;
  phone?: string;
  interest?: string;
  message: string;
  projectTitle?: string;
  unitDetails?: string;
  cnic?: string;
  status: "unread" | "read" | "replied" | "archived";
  emailDeliveryStatus: "sent" | "failed";
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  module: string;
  recordId: string;
  summary: string;
  payloadPreview: string;
}
