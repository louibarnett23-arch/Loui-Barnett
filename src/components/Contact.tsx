import { siteConfig } from "../data/site";
import { BUTTON_CLASSES } from "../utils/navigation";
import { MailIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="bg-navy-950 py-20 text-ivory lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Contact
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Tell us about your project.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ivory/80">
            Email us the service you are interested in and a short description
            of your project, and we will reply with next steps and a written
            proposal.
          </p>
          <a href={`mailto:${siteConfig.email}`} className={`${BUTTON_CLASSES.gold} mt-7`}>
            <MailIcon className="h-4 w-4" /> Email us
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-12 grid gap-8 border-t border-gold/25 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                Email
              </dt>
              <dd className="mt-1 break-all">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link-underline hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>

            {siteConfig.phoneDisplay && (
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                  Telephone
                </dt>
                <dd className="mt-1">
                  {siteConfig.phoneE164 ? (
                    <a
                      href={`tel:${siteConfig.phoneE164}`}
                      className="link-underline hover:text-gold"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  ) : (
                    siteConfig.phoneDisplay
                  )}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                Address
              </dt>
              <dd className="mt-1">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
              </dd>
            </div>

            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                Hours
              </dt>
              <dd className="mt-1">{siteConfig.officeHours}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
