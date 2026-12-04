import type { ServiceId } from "../data/services.ts";

export const PAGE_LIMITS = {
  min: 10,
  max: 2500,
  billableMinimum: 100,
  unit: 100,
} as const;

export interface TranslationLanguageOption {
  id: string;
  label: string;
  priceUsd: number | null;
}

export interface CoverOption {
  id: string;
  label: string;
  priceUsd: number | null;
}

export const PRICING_CATALOG: {
  perHundredPagesUsd: number;
  translationLanguages: TranslationLanguageOption[];
  websiteUsd: number;
  socialMediaUsd: number;
  coverOptions: CoverOption[];
} = {
  perHundredPagesUsd: 200,
  translationLanguages: [
    { id: "spanish", label: "Spanish", priceUsd: 1599 },
    { id: "portuguese", label: "Portuguese", priceUsd: 1699 },
    { id: "german", label: "German", priceUsd: 1899 },
    { id: "mandarin", label: "Chinese (Mandarin)", priceUsd: 2199 },
    { id: "other", label: "Other languages", priceUsd: null },
  ],
  websiteUsd: 2999,
  socialMediaUsd: 899,
  coverOptions: [
    { id: "ai-cover", label: "AI-assisted cover design", priceUsd: 499 },
    { id: "digital-art", label: "Custom digital art cover design", priceUsd: 799 },
  ],
};

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export type PageValidationResult =
  | { ok: true; pages: number; billablePages: number }
  | { ok: false; error: string };

export function validatePages(rawPages: string): PageValidationResult {
  const trimmed = rawPages.trim();
  if (trimmed === "") {
    return { ok: false, error: "Enter your total page count." };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, error: "Use whole numbers only, for example 240." };
  }
  const pages = Number(trimmed);
  if (pages < PAGE_LIMITS.min) {
    return { ok: false, error: `Enter at least ${PAGE_LIMITS.min} pages.` };
  }
  if (pages > PAGE_LIMITS.max) {
    return {
      ok: false,
      error: `For more than ${PAGE_LIMITS.max.toLocaleString("en-US")} pages, please request a custom quotation.`,
    };
  }
  return {
    ok: true,
    pages,
    billablePages: Math.max(PAGE_LIMITS.billableMinimum, pages),
  };
}

export function calculatePagesFee(billablePages: number): number {
  return Math.round((billablePages * PRICING_CATALOG.perHundredPagesUsd) / PAGE_LIMITS.unit);
}

function getMinimumServiceUsd(serviceId: ServiceId): number | null {
  switch (serviceId) {
    case "publishing":
    case "document-endorsement":
      return calculatePagesFee(PAGE_LIMITS.billableMinimum);
    case "translation-publication": {
      const prices = PRICING_CATALOG.translationLanguages
        .map((lang) => lang.priceUsd)
        .filter((price): price is number => price !== null);
      return calculatePagesFee(PAGE_LIMITS.billableMinimum) + Math.min(...prices);
    }
    case "website-creation":
      return PRICING_CATALOG.websiteUsd;
    case "social-media-services":
      return PRICING_CATALOG.socialMediaUsd;
    case "custom-cover-art": {
      const prices = PRICING_CATALOG.coverOptions
        .map((opt) => opt.priceUsd)
        .filter((price): price is number => price !== null);
      return Math.min(...prices);
    }
  }
}

function getPriceLabelKind(serviceId: ServiceId): "fixed" | "range" | "starting" {
  switch (serviceId) {
    case "website-creation":
    case "social-media-services":
      return "fixed";
    case "custom-cover-art":
      return "range";
    default:
      return "starting";
  }
}

export function getServicePriceSummary(serviceId: ServiceId): {
  label: string;
  amount: string;
} {
  const minUsd = getMinimumServiceUsd(serviceId);
  const formattedMin = minUsd === null ? "Custom quotation" : formatUsd(minUsd);

  switch (getPriceLabelKind(serviceId)) {
    case "fixed":
      return { label: "Fixed price", amount: formattedMin };
    case "range": {
      const prices = PRICING_CATALOG.coverOptions
        .map((opt) => opt.priceUsd)
        .filter((price): price is number => price !== null);
      return {
        label: "Price range",
        amount: `${formatUsd(Math.min(...prices))} \u2013 ${formatUsd(Math.max(...prices))}`,
      };
    }
    default:
      return { label: "Starting from", amount: formattedMin };
  }
}

export interface EstimateLine {
  label: string;
  amountUsd: number | null;
}

export interface Estimate {
  serviceId: ServiceId;
  lines: EstimateLine[];
  totalUsd: number | null;
  customQuoteRequired: boolean;
  summary: string;
}

export type EstimateResult =
  | { ok: true; estimate: Estimate }
  | { ok: false; error: string };

export function calculateEstimate(
  serviceId: ServiceId,
  input: { pages?: string; languageId?: string; coverId?: string } = {}
): EstimateResult {
  switch (serviceId) {
    case "publishing":
    case "document-endorsement": {
      const pageCheck = validatePages(input.pages ?? "");
      if (!pageCheck.ok) {
        return pageCheck;
      }
      const amount = calculatePagesFee(pageCheck.billablePages);
      const pageNote =
        pageCheck.pages < pageCheck.billablePages
          ? `${pageCheck.pages} pages (billed at the ${pageCheck.billablePages}-page minimum)`
          : `${pageCheck.pages} pages`;
      const title =
        serviceId === "publishing" ? "Publishing" : "Document Endorsement Process";

      return {
        ok: true,
        estimate: {
          serviceId,
          lines: [{ label: `${title} \u2014 ${pageNote}`, amountUsd: amount }],
          totalUsd: amount,
          customQuoteRequired: false,
          summary: `${title}: ${pageNote}, estimated ${formatUsd(amount)} USD (excluding taxes)`,
        },
      };
    }

    case "translation-publication": {
      const pageCheck = validatePages(input.pages ?? "");
      if (!pageCheck.ok) {
        return pageCheck;
      }
      const language = PRICING_CATALOG.translationLanguages.find(
        (item) => item.id === input.languageId
      );
      if (!language) {
        return { ok: false, error: "Choose a target language." };
      }
      const publishingAmount = calculatePagesFee(pageCheck.billablePages);
      const lines: EstimateLine[] = [
        { label: `Publishing \u2014 ${pageCheck.pages} pages`, amountUsd: publishingAmount },
        { label: `Translation into ${language.label}`, amountUsd: language.priceUsd },
      ];
      if (language.priceUsd === null) {
        return {
          ok: true,
          estimate: {
            serviceId,
            lines,
            totalUsd: publishingAmount,
            customQuoteRequired: true,
            summary: `Translation and Publication: ${pageCheck.pages} pages into ${language.label}; publishing portion ${formatUsd(publishingAmount)} USD plus a custom language quotation (excluding taxes)`,
          },
        };
      }
      const totalUsd = publishingAmount + language.priceUsd;
      return {
        ok: true,
        estimate: {
          serviceId,
          lines,
          totalUsd,
          customQuoteRequired: false,
          summary: `Translation and Publication: ${pageCheck.pages} pages into ${language.label}, estimated ${formatUsd(totalUsd)} USD (excluding taxes)`,
        },
      };
    }

    case "custom-cover-art": {
      const cover = PRICING_CATALOG.coverOptions.find(
        (item) => item.id === input.coverId
      );
      if (!cover || cover.priceUsd === null) {
        return { ok: false, error: "Choose a cover design option." };
      }
      return {
        ok: true,
        estimate: {
          serviceId,
          lines: [{ label: cover.label, amountUsd: cover.priceUsd }],
          totalUsd: cover.priceUsd,
          customQuoteRequired: false,
          summary: `Custom Cover Design & Digital Art: ${cover.label}, ${formatUsd(cover.priceUsd)} USD (excluding taxes)`,
        },
      };
    }

    case "website-creation":
    case "social-media-services": {
      const amount =
        serviceId === "website-creation"
          ? PRICING_CATALOG.websiteUsd
          : PRICING_CATALOG.socialMediaUsd;
      const label =
        serviceId === "website-creation" ? "Website Creation" : "Social Media Services";
      return {
        ok: true,
        estimate: {
          serviceId,
          lines: [{ label, amountUsd: amount }],
          totalUsd: amount,
          customQuoteRequired: false,
          summary: `${label}: ${formatUsd(amount)} USD (excluding taxes)`,
        },
      };
    }
  }
}
