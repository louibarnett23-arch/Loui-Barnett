import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "../data/site";
import type { LegalTabId } from "../data/legal";
import { BUTTON_CLASSES, isPlainLeftClick } from "../utils/navigation";
import { CloseIcon, MenuIcon } from "./Icons";

interface HeaderProps {
  isHome: boolean;
  active: string;
  goSection: (id: "top" | "services" | "company" | "legal" | "contact") => void;
  goClientWork: () => void;
  openLegal: (tab: LegalTabId) => void;
}

export function Header({
  isHome,
  active,
  goSection,
  goClientWork,
  openLegal,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const solid = scrolled || !isHome || menuOpen;

  const navItems = [
    { key: "services", label: "Services", href: "/#services", run: () => goSection("services") },
    { key: "client-work", label: "Client Work", href: "/client-work", run: goClientWork },
    { key: "company", label: "Company", href: "/#company", run: () => goSection("company") },
    { key: "legal", label: "Terms & Privacy", href: "/#legal", run: () => openLegal("terms") },
    { key: "contact", label: "Contact", href: "/#contact", run: () => goSection("contact") },
  ];

  const isCurrent = (key: string) =>
    key === "client-work" ? !isHome : isHome && active === key;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid
          ? "border-b border-gold/20 bg-navy-950/95 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="/"
          onClick={(event) => {
            if (isPlainLeftClick(event)) {
              event.preventDefault();
              setMenuOpen(false);
              goSection("top");
            }
          }}
          className="font-display text-xl font-semibold tracking-tight text-ivory sm:text-2xl"
        >
          {siteConfig.brandName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm text-ivory/85 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={isCurrent(item.key) ? "true" : undefined}
              onClick={(event) => {
                if (isPlainLeftClick(event)) {
                  event.preventDefault();
                  item.run();
                }
              }}
              className={`link-underline py-1 transition-colors hover:text-gold ${
                isCurrent(item.key) ? "text-gold" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/#contact"
            onClick={(event) => {
              if (isPlainLeftClick(event)) {
                event.preventDefault();
                goSection("contact");
              }
            }}
            className={`${BUTTON_CLASSES.navCta} hidden lg:inline-flex`}
          >
            Request a proposal
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30 text-ivory md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden border-t border-gold/20 bg-navy-950 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-5 pb-6 pt-2 text-ivory">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isCurrent(item.key) ? "true" : undefined}
                  onClick={(event) => {
                    if (isPlainLeftClick(event)) {
                      event.preventDefault();
                      setMenuOpen(false);
                      item.run();
                    }
                  }}
                  className={`border-b border-ivory/10 py-4 text-base ${
                    isCurrent(item.key) ? "text-gold" : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={(event) => {
                  if (isPlainLeftClick(event)) {
                    event.preventDefault();
                    setMenuOpen(false);
                    goSection("contact");
                  }
                }}
                className={`${BUTTON_CLASSES.gold} mt-5`}
              >
                Request a proposal
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
