import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import hero1376 from "../assets/hero-1376.webp";
import hero800 from "../assets/hero-800.webp";
import { BUTTON_CLASSES, isPlainLeftClick } from "../utils/navigation";
import { ArrowRightIcon } from "./Icons";

interface HeroProps {
  goSection: (id: "services" | "contact") => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE_LINES = [
  "Books, translations and brand work,",
  "produced to publishing standards.",
];

const HERO_PILLARS = [
  {
    title: "Published starting prices",
    text: "Rates for each service are listed openly, so you can plan before you ask.",
  },
  {
    title: "Written scope first",
    text: "Every project begins with a written proposal and service agreement.",
  },
  {
    title: "Rights in your agreement",
    text: "Ownership and licensing terms are set out in writing, not assumed.",
  },
];

function StackedBooksArtwork() {
  return (
    <svg
      viewBox="0 0 220 200"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#c9a96a" strokeWidth="1.5">
        <rect x="30" y="140" width="160" height="30" fill="#172846" />
        <path d="M46 140v30M52 140v30" />
        <rect
          x="42"
          y="106"
          width="140"
          height="30"
          fill="#25385e"
          transform="rotate(-2 112 121)"
        />
        <path d="M58 106v30M64 106v30" transform="rotate(-2 112 121)" />
        <rect
          x="52"
          y="72"
          width="120"
          height="30"
          fill="#0f1b34"
          transform="rotate(3 112 87)"
        />
        <path d="M68 72v30M74 72v30" transform="rotate(3 112 87)" />
      </g>
    </svg>
  );
}

export function Hero({ goSection }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "16%"]
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden bg-navy-950 text-ivory"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-[8%] -z-20 h-[116%]"
      >
        <img
          src={hero1376}
          srcSet={`${hero800} 800w, ${hero1376} 1376w`}
          sizes="100vw"
          width={1376}
          height={768}
          alt="A bright publishing studio with long worktables, bookshelves and manuscripts"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold"
            >
              Publishing &middot; Translation &middot; Design &middot; Marketing
            </motion.p>

            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + index * 0.14,
                      ease: EASE,
                    }}
                  >
                    {index === 1 ? (
                      <em className="font-medium text-gold not-italic sm:italic">
                        {line}
                      </em>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
            >
              Publishing and Marketing helps authors, independent imprints and
              organizations edit, publish, translate, design and promote their
              work: from interior production and submission materials to cover
              art, author websites and social media.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="/#services"
                onClick={(event) => {
                  if (isPlainLeftClick(event)) {
                    event.preventDefault();
                    goSection("services");
                  }
                }}
                className={BUTTON_CLASSES.gold}
              >
                Explore services <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="/#contact"
                onClick={(event) => {
                  if (isPlainLeftClick(event)) {
                    event.preventDefault();
                    goSection("contact");
                  }
                }}
                className={BUTTON_CLASSES.outlineIvory}
              >
                Request a proposal
              </a>
            </motion.div>
          </div>

          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
            <motion.div
              className="mx-auto h-64 w-64 opacity-90"
              initial={reduced ? false : { opacity: 0, y: 30 }}
              animate={
                reduced
                  ? { opacity: 0.9 }
                  : { opacity: 0.9, y: [0, -8, 0] }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      opacity: { duration: 1, delay: 0.9 },
                      y: {
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.2,
                      },
                    }
              }
            >
              <StackedBooksArtwork />
            </motion.div>
          </div>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden border border-gold/25 bg-gold/25 sm:grid-cols-3">
          {HERO_PILLARS.map((pillar, index) => (
            <motion.li
              key={pillar.title}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
              className="bg-navy-950/90 p-6"
            >
              <p className="font-display text-xl font-semibold text-gold">
                {pillar.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                {pillar.text}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
