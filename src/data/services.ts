export type ServiceId =
  | "publishing"
  | "translation-publication"
  | "document-endorsement"
  | "website-creation"
  | "social-media-services"
  | "custom-cover-art";

export type EstimatorKind = "pages" | "pages-language" | "none" | "cover";

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  timeline: string;
  clarification?: string;
  deliverables: string[];
  notIncluded: string[];
  prerequisites: string;
  estimator: EstimatorKind;
}

export const services: ServiceItem[] = [
  {
    id: "publishing",
    index: "01",
    title: "Publishing",
    tagline: "From manuscript to finished book.",
    summary:
      "Editorial development, interior typesetting and formatting, and release preparation for authors, independent imprints and organizations.",
    timeline: "3\u20136 weeks typical",
    deliverables: [
      "Developmental and line editing with clear change logs",
      "Custom interior layout with a print-ready PDF/X-4 file",
      "Reflowable EPUB3 for digital editions",
      "Print-on-demand and retail distribution setup",
    ],
    notIncluded: [
      "ISBN purchase fees",
      "Printing and shipping costs",
      "Cover design (see Custom Cover Design)",
    ],
    prerequisites: "A completed manuscript (DOCX or Google Doc) and its total page count.",
    estimator: "pages",
  },
  {
    id: "translation-publication",
    index: "02",
    title: "Translation and Publication",
    tagline: "Publish your book for a new language audience.",
    summary:
      "The full Publishing service combined with human translation and bilingual proofreading into your chosen target language.",
    timeline: "3\u20135 weeks, depending on language and length",
    deliverables: [
      "Human translation that preserves the author\u2019s voice",
      "Independent bilingual proofreading and localization pass",
      "Localized front and back matter with print and digital formatting",
      "Release files for the translated edition",
    ],
    notIncluded: [
      "ISBN purchase fees",
      "Printing and shipping costs",
      "Cover design (see Custom Cover Design)",
    ],
    prerequisites: "The source manuscript, target language, and total page count.",
    estimator: "pages-language",
  },
  {
    id: "document-endorsement",
    index: "03",
    title: "Document Endorsement Process",
    tagline: "Submission materials that present your book professionally.",
    summary:
      "Preparation of the materials publishers, agents and reviewers expect to see with a manuscript: a chapter-by-chapter outline, a synopsis and a query letter.",
    timeline: "5\u201310 business days",
    clarification:
      "This service prepares submission materials. It is not an official endorsement, legal certification or copyright registration, and it does not guarantee acceptance by any publisher, agent or institution.",
    deliverables: [
      "Chapter-by-chapter outline structured for publishers and agents",
      "Synopsis covering the full narrative arc and market positioning",
      "Query letter tailored to your target agents or imprints",
      "Submission package formatted to common industry standards",
    ],
    notIncluded: [
      "Legal advice or certification",
      "Copyright registration fees",
      "Any guarantee of acceptance",
    ],
    prerequisites: "A completed manuscript and its total page count.",
    estimator: "pages",
  },
  {
    id: "website-creation",
    index: "04",
    title: "Website Creation",
    tagline: "A professional home for your books and brand.",
    summary:
      "Custom author, publisher and organization websites designed for clear positioning, book catalogs and direct reader inquiries.",
    timeline: "2\u20134 weeks",
    deliverables: [
      "Responsive custom design with editorial typography",
      "Book catalog, media kit and contact or inquiry form",
      "Technical SEO basics and social sharing metadata",
      "Fast static deployment, with source files and domain handed over as set out in your agreement",
    ],
    notIncluded: [
      "Domain registration and hosting fees",
      "Third-party plugin or service subscriptions",
    ],
    prerequisites: "Brand assets, book descriptions, and access to your domain registrar.",
    estimator: "none",
  },
  {
    id: "social-media-services",
    index: "05",
    title: "Social Media Services",
    tagline: "Organic growth around your launch.",
    summary:
      "Organic and paid social media support for book launches and author visibility, with plain reporting and no synthetic engagement.",
    timeline: "Monthly cycle, or a 2-week launch setup",
    deliverables: [
      "Channel strategy, content calendar and platform-native copywriting",
      "Launch-window graphics and excerpt carousels",
      "Management of Meta, LinkedIn or Instagram ad campaigns",
      "Monthly reach, click-through and conversion reporting",
    ],
    notIncluded: [
      "Advertising spend paid to platforms",
      "Guaranteed follower, reach or sales results",
    ],
    prerequisites: "Access to your social accounts and approved visual assets.",
    estimator: "none",
  },
  {
    id: "custom-cover-art",
    index: "06",
    title: "Custom Cover Design & Digital Art",
    tagline: "A cover that earns the second look.",
    summary:
      "Front, spine and back cover design, created either with AI-assisted concept art or as custom digital art, with typography and print-ready files.",
    timeline: "1\u20132 weeks",
    clarification:
      "Material generated by AI may have limited or no copyright protection in some countries. Choose custom digital art if exclusive, registrable artwork matters to you.",
    deliverables: [
      "Two distinct cover directions in your chosen approach",
      "Custom title typography, spine sizing and back-cover layout",
      "Wraparound print files (300 DPI CMYK PDF/X-4) and a high-resolution e-book cover",
      "Notes on how the artwork was produced, plus rights terms set out in your agreement",
    ],
    notIncluded: [
      "Stock image or font licenses beyond those disclosed in your proposal",
      "Printing costs",
    ],
    prerequisites:
      "Trim size, final page count and paper stock, and genre or tone references.",
    estimator: "cover",
  },
];
