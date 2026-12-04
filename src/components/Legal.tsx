import { useRef } from "react";
import type { KeyboardEvent } from "react";
import {
  formatLegalText,
  privacyDocument,
  termsDocument,
  type LegalTabId,
} from "../data/legal";
import { siteConfig } from "../data/site";
import { DownloadIcon, PrintIcon } from "./Icons";
import { Reveal } from "./Reveal";

const TABS: Array<{ id: LegalTabId; label: string }> = [
  { id: "terms", label: "Terms of Service" },
  { id: "privacy", label: "Privacy Policy" },
];

const showOwnerPrompts =
  !siteConfig.legalReviewed &&
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("review");

interface LegalProps {
  activeTab: LegalTabId;
  onTabChange: (tab: LegalTabId) => void;
}

export function Legal({ activeTab, onTabChange }: LegalProps) {
  const doc = activeTab === "terms" ? termsDocument : privacyDocument;
  const tabRefs = useRef<Record<LegalTabId, HTMLButtonElement | null>>({
    terms: null,
    privacy: null,
  });

  const handleDownload = () => {
    const blob = new Blob([formatLegalText(doc)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Publishing-and-Marketing-${
      doc.id === "terms" ? "Terms-of-Service" : "Privacy-Policy"
    }.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextTab: LegalTabId = activeTab === "terms" ? "privacy" : "terms";
    onTabChange(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <section id="legal" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Terms &amp; Privacy
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            The details, in plain language.
          </h2>
        </Reveal>

        <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Legal documents"
            className="flex border border-line"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls="legal-panel"
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => onTabChange(tab.id)}
                onKeyDown={handleTabKeyDown}
                className={`px-5 py-3 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-navy-950 text-ivory"
                    : "text-charcoal hover:bg-ivory"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 border border-line px-4 py-3 text-sm font-medium transition-colors hover:border-gold-deep"
            >
              <DownloadIcon className="h-4 w-4" /> Download (.txt)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-line px-4 py-3 text-sm font-medium transition-colors hover:border-gold-deep"
            >
              <PrintIcon className="h-4 w-4" /> Print
            </button>
          </div>
        </div>

        <div
          id="legal-panel"
          role="tabpanel"
          aria-labelledby={`tab-${doc.id}`}
          className="print-area mt-8"
        >
          <h3 className="text-3xl font-semibold text-navy-950">
            {siteConfig.legalName}: {doc.title}
          </h3>

          {!siteConfig.legalReviewed && (
            <p
              role="note"
              className="mt-4 border-l-4 border-gold bg-ivory p-4 text-sm text-ink"
            >
              <strong>Draft.</strong> This document is pending review by a
              qualified professional and is not yet in effect.
            </p>
          )}

          <p className="mt-5 max-w-3xl leading-relaxed text-charcoal">
            {doc.preamble}
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <nav
              aria-label={`${doc.title} sections`}
              className="no-print lg:col-span-4"
            >
              <ol className="space-y-1 border-l border-line text-sm">
                {doc.clauses.map((clause) => (
                  <li key={clause.number}>
                    <a
                      href={`#${doc.id}-${clause.number}`}
                      className="block py-1.5 pl-4 text-charcoal transition-colors hover:text-gold-deep"
                    >
                      <span className="mr-2 tabular-nums text-gold-deep">
                        {clause.number}.
                      </span>
                      {clause.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="divide-y divide-line lg:col-span-8">
              {doc.clauses.map((clause) => (
                <article
                  key={clause.number}
                  id={`${doc.id}-${clause.number}`}
                  className="py-6 first:pt-0"
                >
                  <h4 className="font-display text-2xl font-semibold text-navy-950">
                    <span className="mr-2 text-gold-deep">{clause.number}.</span>
                    {clause.heading}
                  </h4>
                  <div className="mt-3 space-y-3 leading-relaxed text-charcoal">
                    {clause.paragraphs.map((para, paraIdx) => (
                      <div key={paraIdx}>
                        <p>{para.text}</p>
                        {showOwnerPrompts && para.confirm && (
                          <p className="no-print mt-2 border border-dashed border-gold-deep bg-ivory p-3 text-xs text-ink">
                            <strong>Owner to confirm:</strong> {para.confirm}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
