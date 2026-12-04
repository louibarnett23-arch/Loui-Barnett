import { siteConfig } from "../data/site";
import { Reveal } from "./Reveal";

const PRINCIPLES = [
  {
    title: "Written scope before work begins",
    text: "Every project starts with a proposal and a service agreement that name the deliverables, revisions and fees.",
  },
  {
    title: "Prices you can check",
    text: "Starting prices are published on this site. Your proposal confirms the final figure, and anything extra needs a written change order.",
  },
  {
    title: "Clear terms for rights",
    text: "Ownership and licensing for finished work are set out in your agreement, including how third-party and AI-assisted material is handled.",
  },
];

export function Company() {
  const details: Array<[string, string]> = [
    ["Business name", siteConfig.legalName],
    ["Address", `${siteConfig.address.line1}, ${siteConfig.address.line2}`],
    ["Email", siteConfig.email],
    ...(siteConfig.phoneDisplay
      ? ([["Telephone", siteConfig.phoneDisplay]] as Array<[string, string]>)
      : []),
    ["Hours", siteConfig.officeHours],
    ...(siteConfig.registrationNumber
      ? ([["Registration no.", siteConfig.registrationNumber]] as Array<
          [string, string]
        >)
      : []),
    ...(siteConfig.taxId
      ? ([["Tax ID", siteConfig.taxId]] as Array<[string, string]>)
      : []),
  ];

  return (
    <section id="company" className="bg-navy-950 py-20 text-ivory lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Company
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              How we work with you.
            </h2>
          </Reveal>

          <ol className="mt-10 space-y-8">
            {PRINCIPLES.map((item, index) => (
              <li key={item.title} className="border-t border-gold/25 pt-6">
                <Reveal delay={index * 0.08}>
                  <div className="flex gap-5">
                    <span className="font-display text-3xl font-semibold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold">{item.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-ivory/75">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="border border-gold/30 bg-navy-900 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-gold">
              Business details
            </h3>
            <dl className="mt-5 divide-y divide-gold/15 text-sm">
              {details.map(([term, value]) => (
                <div key={term} className="py-3">
                  <dt className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                    {term}
                  </dt>
                  <dd className="mt-0.5 break-words text-ivory">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
