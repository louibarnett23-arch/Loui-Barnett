import { siteConfig } from "../data/site";
import type { LegalTabId } from "../data/legal";
import { isPlainLeftClick } from "../utils/navigation";

interface FooterProps {
  goSection: (id: "services" | "company" | "contact") => void;
  goClientWork: () => void;
  openLegal: (tab: LegalTabId) => void;
}

export function Footer({ goSection, goClientWork, openLegal }: FooterProps) {
  const footerLink = (href: string, label: string, onSelect: () => void) => (
    <a
      href={href}
      onClick={(event) => {
        if (isPlainLeftClick(event)) {
          event.preventDefault();
          onSelect();
        }
      }}
      className="link-underline hover:text-gold"
    >
      {label}
    </a>
  );

  return (
    <footer className="border-t border-gold/20 bg-navy-950 py-14 text-ivory/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-ivory">
            {siteConfig.brandName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Publishing, translation, submission materials, website creation,
            social media services and cover design.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 text-sm md:col-span-4"
        >
          <ul className="space-y-2">
            <li>{footerLink("/#services", "Services", () => goSection("services"))}</li>
            <li>{footerLink("/client-work", "Client Work", goClientWork)}</li>
            <li>{footerLink("/#company", "Company", () => goSection("company"))}</li>
            <li>{footerLink("/#contact", "Contact", () => goSection("contact"))}</li>
          </ul>
          <ul className="space-y-2">
            <li>
              {footerLink("/#legal", "Terms of Service", () => openLegal("terms"))}
            </li>
            <li>
              {footerLink("/#legal", "Privacy Policy", () => openLegal("privacy"))}
            </li>
          </ul>
        </nav>

        <div className="space-y-1 text-sm md:col-span-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="link-underline break-all hover:text-gold"
          >
            {siteConfig.email}
          </a>
          <p>{siteConfig.officeHours}</p>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-gold/15 px-5 pt-6 text-xs sm:px-8">
        &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights
        reserved.
      </p>
    </footer>
  );
}
