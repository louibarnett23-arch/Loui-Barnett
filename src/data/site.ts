export interface SiteAddress {
  line1: string;
  line2: string;
}

export interface SiteConfig {
  brandName: string;
  legalName: string;
  registrationNumber: string | null;
  taxId: string | null;
  address: SiteAddress;
  email: string;
  phoneDisplay: string;
  phoneE164: string | null;
  officeHours: string;
  legalReviewed: boolean;
}

export const siteConfig: SiteConfig = {
  brandName: "Publishing and Marketing",
  legalName: "Publishing and Marketing LLC",
  registrationNumber: null,
  taxId: null,
  address: {
    line1: "131 Continental Dr, Suite 305",
    line2: "Newark, 19713, Delaware, United States",
  },
  email: "billing@publishingandmarketing.com",
  phoneDisplay: "+1 (302) 262-1083",
  phoneE164: null,
  officeHours: "Monday\u2013Friday, 11:00 AM\u20138:00 PM Eastern Time",
  legalReviewed: false,
};

export interface SectionLink {
  id: "services" | "company" | "legal" | "contact";
  label: string;
}

export const homeSections: SectionLink[] = [
  { id: "services", label: "Services" },
  { id: "company", label: "Company" },
  { id: "legal", label: "Terms & Privacy" },
  { id: "contact", label: "Contact" },
];
