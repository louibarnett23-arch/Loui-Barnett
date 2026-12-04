import { useState } from "react";
import { BUTTON_CLASSES } from "../utils/navigation";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface PortfolioItem {
  id: string;
  status: "published" | "sample";
  kind: "result" | "website" | "social";
  clientName: string;
  metric?: string;
  title: string;
  summary: string;
  url?: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [];

function getVisiblePortfolioItems(publishedOnly = true): PortfolioItem[] {
  return PORTFOLIO_ITEMS.filter(
    (item) => item.status === "published" || !publishedOnly
  );
}

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "result", label: "Results" },
  { id: "website", label: "Websites" },
  { id: "social", label: "Social media" },
] as const;

interface ClientWorkProps {
  onRequestProposal: () => void;
}

export function ClientWork({ onRequestProposal }: ClientWorkProps) {
  const items = getVisiblePortfolioItems();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const filteredItems = items.filter(
    (item) => filter === "all" || item.kind === filter
  );

  return (
    <section className="min-h-[80vh] bg-ivory pb-24 pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Client Work
          </p>
          <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-6xl">
            Work we are proud to show.
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-charcoal">
            Published projects appear here, with the client&rsquo;s permission,
            alongside verifiable results.
          </p>
        </Reveal>

        {items.length > 0 && (
          <div
            role="group"
            aria-label="Filter client work"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === item.id
                    ? "border-navy-950 bg-navy-950 text-ivory"
                    : "border-line text-charcoal hover:border-gold-deep"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {items.length === 0 ? (
          <Reveal>
            <div className="mt-12 border border-dashed border-gold-deep/60 bg-paper px-6 py-16 text-center">
              <h2 className="text-3xl font-semibold text-navy-950">
                Our portfolio is being assembled.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-charcoal">
                We publish a project here only when it is real and the client
                has agreed. In the meantime, the services page lists exactly
                what we deliver and what it costs.
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <li key={item.id}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <div className="group h-full border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_40px_-22px_rgba(10,18,36,0.4)]">
                    {item.status === "sample" && (
                      <p className="mb-3 inline-block bg-red-700 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                        Sample: not a real client
                      </p>
                    )}
                    <p className="text-xs uppercase tracking-[0.16em] text-charcoal">
                      {item.clientName}
                    </p>
                    {item.metric && (
                      <p className="mt-2 font-display text-4xl font-semibold text-navy-950">
                        {item.metric}
                      </p>
                    )}
                    <h2 className="mt-2 text-2xl font-semibold text-navy-950">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal">
                      {item.summary}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-deep hover:underline"
                      >
                        Visit <ArrowUpRightIcon className="h-4 w-4" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border border-line bg-paper p-8">
            <div>
              <h2 className="text-3xl font-semibold text-navy-950">
                Have a project in mind?
              </h2>
              <p className="mt-1 text-charcoal">
                Tell us what you need and we will reply with a written proposal.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestProposal}
              className={BUTTON_CLASSES.navy}
            >
              Request a proposal
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
