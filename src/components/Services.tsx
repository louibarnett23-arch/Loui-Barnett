import { useMemo, useState } from "react";
import { services, type ServiceItem } from "../data/services";
import { siteConfig } from "../data/site";
import { BUTTON_CLASSES } from "../utils/navigation";
import {
  calculateEstimate,
  formatUsd,
  getServicePriceSummary,
  PAGE_LIMITS,
  PRICING_CATALOG,
} from "../utils/pricing";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { ServiceArtwork } from "./ServiceArtwork";

function ServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const [pages, setPages] = useState("100");
  const [languageId, setLanguageId] = useState(
    PRICING_CATALOG.translationLanguages[0].id
  );
  const [coverId, setCoverId] = useState(PRICING_CATALOG.coverOptions[0].id);

  const priceSummary = getServicePriceSummary(service.id);
  const estimateResult = useMemo(
    () => calculateEstimate(service.id, { pages, languageId, coverId }),
    [service.id, pages, languageId, coverId]
  );

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Inquiry: ${service.title}`
  )}&body=${encodeURIComponent(
    `Hello,\n\nI would like to know more about ${service.title}.${
      estimateResult.ok ? `\n\nMy estimate: ${estimateResult.estimate.summary}` : ""
    }\n\nAbout my project:\n`
  )}`;

  const hasPagesInput =
    service.estimator === "pages" || service.estimator === "pages-language";
  const pagesInputId = `${service.id}-pages`;
  const pagesErrorId = `${service.id}-pages-error`;
  const pagesError =
    hasPagesInput &&
    !estimateResult.ok &&
    !estimateResult.error.startsWith("Choose")
      ? estimateResult.error
      : null;

  return (
    <Reveal delay={(index % 2) * 0.08} className="h-full">
      <article className="group flex h-full flex-col border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_40px_-22px_rgba(10,18,36,0.4)]">
        <ServiceArtwork id={service.id} />

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4 text-xs uppercase tracking-[0.18em] text-charcoal">
            <span className="font-semibold text-gold-deep">{service.index}</span>
            <span>{service.timeline}</span>
          </div>

          <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-navy-950">
            {service.title}
          </h3>
          <p className="mt-1 font-display text-lg italic text-gold-deep">
            {service.tagline}
          </p>

          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 border-y border-line py-3">
            <span className="text-xs uppercase tracking-[0.18em] text-charcoal">
              {priceSummary.label}
            </span>
            <span className="font-display text-3xl font-semibold text-navy-950">
              {priceSummary.amount}
            </span>
            <span className="text-xs text-charcoal">USD, excl. taxes</span>
          </p>

          <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal">
            {service.summary}
          </p>

          {service.clarification && (
            <p className="mt-4 border-l-2 border-gold bg-ivory px-4 py-3 text-sm leading-relaxed text-charcoal">
              {service.clarification}
            </p>
          )}

          <ul className="mt-5 space-y-2 text-sm text-ink">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-px w-4 shrink-0 bg-gold-deep"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {service.estimator !== "none" && (
            <div className="mt-6 border border-line bg-ivory p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                Estimate
              </p>

              {hasPagesInput && (
                <div className="mt-3">
                  <label
                    htmlFor={pagesInputId}
                    className="block text-sm font-medium text-ink"
                  >
                    Total page count
                  </label>
                  <input
                    id={pagesInputId}
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={pages}
                    onChange={(event) => setPages(event.target.value)}
                    aria-invalid={pagesError ? true : undefined}
                    aria-describedby={pagesError ? pagesErrorId : `${pagesInputId}-hint`}
                    className="mt-1.5 w-32 border border-line bg-paper px-3 py-2 text-base tabular-nums focus:border-gold-deep"
                  />
                  <p id={`${pagesInputId}-hint`} className="mt-1 text-xs text-charcoal">
                    {PAGE_LIMITS.min}&ndash;{PAGE_LIMITS.max.toLocaleString("en-US")}{" "}
                    pages. {formatUsd(PRICING_CATALOG.perHundredPagesUsd)} per{" "}
                    {PAGE_LIMITS.unit} pages, with a {PAGE_LIMITS.billableMinimum}-page
                    minimum.
                  </p>
                  {pagesError && (
                    <p
                      id={pagesErrorId}
                      className="mt-1 text-sm font-medium text-red-700"
                    >
                      {pagesError}
                    </p>
                  )}
                </div>
              )}

              {service.estimator === "pages-language" && (
                <fieldset className="mt-4">
                  <legend className="text-sm font-medium text-ink">
                    Target language
                  </legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {PRICING_CATALOG.translationLanguages.map((lang) => (
                      <label
                        key={lang.id}
                        className={`flex cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-sm transition-colors ${
                          languageId === lang.id
                            ? "border-gold-deep bg-paper"
                            : "border-line hover:border-gold"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`${service.id}-lang`}
                            value={lang.id}
                            checked={languageId === lang.id}
                            onChange={() => setLanguageId(lang.id)}
                            className="accent-[#8a6a2f]"
                          />
                          {lang.label}
                        </span>
                        <span className="tabular-nums text-charcoal">
                          {lang.priceUsd === null ? "Quote" : formatUsd(lang.priceUsd)}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {service.estimator === "cover" && (
                <fieldset className="mt-3">
                  <legend className="sr-only">Cover design option</legend>
                  <div className="grid gap-2">
                    {PRICING_CATALOG.coverOptions.map((option) => (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-sm transition-colors ${
                          coverId === option.id
                            ? "border-gold-deep bg-paper"
                            : "border-line hover:border-gold"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`${service.id}-cover`}
                            value={option.id}
                            checked={coverId === option.id}
                            onChange={() => setCoverId(option.id)}
                            className="accent-[#8a6a2f]"
                          />
                          {option.label}
                        </span>
                        <span className="tabular-nums text-charcoal">
                          {option.priceUsd === null
                            ? "Quote"
                            : formatUsd(option.priceUsd)}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div aria-live="polite" className="mt-4 border-t border-line pt-3 text-sm">
                {estimateResult.ok ? (
                  <>
                    <ul className="space-y-1">
                      {estimateResult.estimate.lines.map((line) => (
                        <li key={line.label} className="flex justify-between gap-4">
                          <span>{line.label}</span>
                          <span className="tabular-nums">
                            {line.amountUsd === null
                              ? "Custom quotation"
                              : formatUsd(line.amountUsd)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 flex justify-between gap-4 border-t border-line pt-2 font-semibold text-navy-950">
                      <span>
                        {estimateResult.estimate.customQuoteRequired
                          ? "Estimated so far"
                          : "Estimated total"}
                      </span>
                      <span className="tabular-nums">
                        {estimateResult.estimate.totalUsd === null
                          ? "\u2014"
                          : formatUsd(estimateResult.estimate.totalUsd)}
                      </span>
                    </p>
                    {estimateResult.estimate.customQuoteRequired && (
                      <p className="mt-1 text-xs text-charcoal">
                        The language fee is quoted separately for languages not listed.
                      </p>
                    )}
                  </>
                ) : (
                  !pagesError && (
                    <p className="text-charcoal">{estimateResult.error}</p>
                  )
                )}
                <p className="mt-2 text-xs text-charcoal">
                  Estimates are for guidance. Your written proposal confirms the final
                  price.
                </p>
              </div>
            </div>
          )}

          <details className="mt-5 border-t border-line pt-4 text-sm">
            <summary className="cursor-pointer font-semibold text-navy-950 hover:text-gold-deep">
              Not included, and what we need from you
            </summary>
            <div className="mt-3 space-y-3 text-charcoal">
              <div>
                <p className="font-semibold text-ink">Not included</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {service.notIncluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p>
                <span className="font-semibold text-ink">What we need: </span>
                {service.prerequisites}
              </p>
            </div>
          </details>

          <div className="mt-auto pt-6">
            <a href={mailtoHref} className={`${BUTTON_CLASSES.navy} w-full sm:w-auto`}>
              Inquire about {service.title}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Services
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-5xl">
            Six services, priced openly.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal">
            Each service lists its deliverables, typical timeline and starting
            price. Use the estimators to see a figure for your manuscript, then
            email us and we will confirm scope and price in writing.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
