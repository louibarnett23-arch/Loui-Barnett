import { siteConfig } from "./site.ts";

export type LegalTabId = "terms" | "privacy";

export interface LegalParagraph {
  text: string;
  confirm?: string;
}

export interface LegalClause {
  number: string;
  heading: string;
  paragraphs: LegalParagraph[];
}

export interface LegalDocument {
  id: LegalTabId;
  title: string;
  preamble: string;
  clauses: LegalClause[];
}

const p = (text: string, confirm?: string): LegalParagraph => ({ text, confirm });

const { legalName, email } = siteConfig;

export const termsDocument: LegalDocument = {
  id: "terms",
  title: "Terms of Service",
  preamble: `These Terms of Service apply to services provided by ${legalName} ("we", "us") to the person or organization commissioning the work ("you"). They are supplemented by the written service agreement and proposal we agree with you for each project. If the two conflict, the signed agreement prevails.`,
  clauses: [
    {
      number: "1",
      heading: "Our services",
      paragraphs: [
        p(
          "We offer publishing, translation and publication, document endorsement process (submission-material preparation), website creation, social media services, and custom cover design and digital art. The exact scope of each project is set out in your proposal or statement of work."
        ),
        p(
          "We provide creative and production services. We do not provide legal, tax or financial advice, and nothing on this website is legal advice."
        ),
      ],
    },
    {
      number: "2",
      heading: "What our services do not guarantee",
      paragraphs: [
        p(
          "The Document Endorsement Process prepares submission materials such as an outline, synopsis and query letter. It is not an official endorsement, a legal certification, a government approval or a copyright registration, and we do not guarantee that any publisher, agent, reviewer or institution will accept or endorse your work."
        ),
        p(
          "We do not guarantee sales, audience growth, reach, rankings or other commercial outcomes from publishing, marketing or social media work."
        ),
      ],
    },
    {
      number: "3",
      heading: "Agreement, scope and changes",
      paragraphs: [
        p(
          "Work begins only after you have accepted the written service agreement and proposal for the project. Anything outside the agreed deliverables is out of scope and requires a written change order covering the additional fee and timeline."
        ),
        p(
          "Prices and estimates on this website are for guidance. The price that applies to your project is the one in your written proposal."
        ),
      ],
    },
    {
      number: "4",
      heading: "Prices, taxes and payment",
      paragraphs: [
        p(
          "Prices on this website are in US dollars and exclude any applicable taxes. If taxes apply, they will be shown on your proposal or invoice.",
          'Confirm tax registrations and who collects and remits tax in each country. The original site claimed collection and remittance of US sales tax, VAT and GST and a "Merchant of Record" role; those claims were removed until a verified arrangement exists. Have an accountant confirm this clause.'
        ),
        p(
          "Unless your agreement says otherwise, fixed-scope projects require a 50% deposit before work starts, with the balance due on final delivery. Retainers, if any, are invoiced in advance as set out in the agreement.",
          "Confirm the 50% deposit, retainer terms and accepted payment methods. The original site listed card, ACH, SEPA and SWIFT payments, which could not be verified."
        ),
        p(
          "Overdue invoices may pause work and may accrue a late fee of 1.5% per month, or the maximum rate allowed by law if lower.",
          "Confirm the 1.5% late-fee rate and check it is lawful in your jurisdiction."
        ),
      ],
    },
    {
      number: "5",
      heading: "Revisions and acceptance",
      paragraphs: [
        p(
          "Unless your agreement says otherwise, fixed-scope deliverables include two rounds of consolidated revisions after the first draft. Please send consolidated feedback within seven business days of each delivery.",
          "Confirm revision rounds and feedback window."
        ),
        p(
          "Deliverables are treated as accepted when you approve them in writing, or ten business days after delivery if you have not requested revisions.",
          "Confirm the ten-business-day deemed acceptance period."
        ),
      ],
    },
    {
      number: "6",
      heading: "Cancellation and refunds",
      paragraphs: [
        p(
          `You may cancel by written notice to ${email}. You remain responsible for completed milestones and documented work in progress up to the cancellation date.`
        ),
        p(
          "For a fixed-scope project cancelled before the first draft is delivered, any deposit exceeding the work already done, charged at $195 per hour, is refunded to the original payment method within ten business days. Duplicate or mistaken charges are refunded after we verify them.",
          "Confirm the $195 hourly rate (it appears nowhere else on the site) and the refund timing."
        ),
      ],
    },
    {
      number: "7",
      heading: "Ownership and rights",
      paragraphs: [
        p(
          "Once all fees due for a project are paid in full, ownership of the final custom deliverables created for you passes to you as set out in the signed service agreement. Until then, we keep ownership of drafts and working files.",
          'Copyright transfers generally require a signed written assignment. Have a lawyer confirm the wording and make sure the agreement actually contains it. The original site said rights transfer "automatically".'
        ),
        p(
          "Third-party fonts, stock images and software remain under their own licenses, which we will disclose in your proposal or handover notes. Material generated with AI tools may have limited or no copyright protection in some countries, and we do not guarantee that AI-assisted artwork can be registered or protected."
        ),
        p(
          "You confirm that you have the right to use the manuscript and materials you give us."
        ),
      ],
    },
    {
      number: "8",
      heading: "Confidentiality",
      paragraphs: [
        p(
          "Each party will keep the other\u2019s non-public business, editorial and manuscript information confidential, and use it only for the project, for three years after the engagement ends.",
          "Confirm the three-year period."
        ),
      ],
    },
    {
      number: "9",
      heading: "Liability and governing law",
      paragraphs: [
        p(
          "We will perform services with reasonable professional care. To the extent the law allows, neither party is liable for indirect or consequential losses or lost profits, and our total liability for a project is limited to the fees you paid for that project in the preceding twelve months.",
          "Lawyer to confirm the liability cap and any warranties."
        ),
        p(
          "These terms are governed by the laws of the State of California, United States. Disputes not resolved by good-faith discussion will be heard in the state or federal courts located in Los Angeles County, California.",
          "Confirm governing law and venue, especially for international clients and consumers."
        ),
      ],
    },
  ],
};

export const privacyDocument: LegalDocument = {
  id: "privacy",
  title: "Privacy Policy",
  preamble: `This policy explains what personal information ${legalName} collects through this website, why, and what choices you have. It describes this website only.`,
  clauses: [
    {
      number: "1",
      heading: "Who is responsible",
      paragraphs: [
        p(
          `${legalName}, ${siteConfig.address.line1}, ${siteConfig.address.line2}, is responsible for the personal information described here. Privacy questions and requests can be sent to ${email}.`,
          "Confirm the legal entity and address are accurate and that this mailbox is monitored for privacy requests."
        ),
      ],
    },
    {
      number: "2",
      heading: "What we collect",
      paragraphs: [
        p(
          "When you contact us by email or telephone we collect the details you choose to share, such as your name, email address, the service you are interested in and a description of your project."
        ),
        p(
          "This website has no contact form, does not process payments or ask for card details, and does not use advertising or analytics cookies. Your hosting provider may keep standard server logs, such as IP address and request time, for security and operation.",
          "Confirm after choosing a hosting provider and if you add analytics later; update this clause if you do."
        ),
      ],
    },
    {
      number: "3",
      heading: "How we use it",
      paragraphs: [
        p(
          "We use the details you send us to read and reply to your request, prepare proposals, and keep a record of our correspondence. We do not sell your personal information or share it with advertisers."
        ),
      ],
    },
    {
      number: "4",
      heading: "Who processes it for us",
      paragraphs: [
        p(
          "The website is served by a hosting provider, and our email is handled by an email provider. These providers process data on our behalf to run the service.",
          "Name the actual providers (the host and the email service) and confirm data-processing terms with each."
        ),
      ],
    },
    {
      number: "5",
      heading: "How long we keep it",
      paragraphs: [
        p(
          "Correspondence that does not become a project is deleted within twelve months of our last contact. Contract and invoice records are kept for as long as accounting and tax law require.",
          "Confirm the 12-month period. The original site cited a seven-year IRS requirement; ask an accountant for the correct period for your situation."
        ),
      ],
    },
    {
      number: "6",
      heading: "Your rights",
      paragraphs: [
        p(
          `Depending on where you live, you may have the right to access, correct or delete your personal information, to object to or restrict certain uses, and to receive a copy of it. To make a request, email ${email}. We will respond within the time required by applicable law. We will not treat you differently for making a request.`,
          "Lawyer to confirm which laws apply to your audience (for example GDPR, UK GDPR or CCPA/CPRA) and whether you meet their thresholds. The original site claimed compliance with all of them without evidence; that claim was removed."
        ),
      ],
    },
    {
      number: "7",
      heading: "Security and changes",
      paragraphs: [
        p(
          "This website is delivered over HTTPS. No online system is perfectly secure, so please avoid emailing sensitive information, such as identification numbers or card details.",
          "The original site claimed TLS 1.3, AES-256 at rest and PCI-DSS Level 1 processing. None of these were verified and they were removed."
        ),
        p(
          "We may update this policy from time to time. The version on this page is the current one."
        ),
      ],
    },
  ],
};

export function formatLegalText(doc: LegalDocument): string {
  const lines = [siteConfig.legalName.toUpperCase(), doc.title.toUpperCase()];
  if (!siteConfig.legalReviewed) {
    lines.push("DRAFT: pending legal review. Not yet in effect.");
  }
  lines.push("=".repeat(60), "", doc.preamble, "");
  for (const clause of doc.clauses) {
    lines.push(`${clause.number}. ${clause.heading}`);
    for (const para of clause.paragraphs) {
      lines.push(`   ${para.text}`);
    }
    lines.push("");
  }
  lines.push(`Contact: ${siteConfig.email}`);
  return lines.join("\n");
}
