import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import publishingImg from "../assets/publishing.webp";
import socialMediaImg from "../assets/social-media.webp";
import type { ServiceId } from "../data/services";

const EASE = [0.22, 1, 0.36, 1] as const;
const WORDS = ["Book", "Libro", "Livro", "Buch", "\u4E66"];

function ArtFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
      {children}
    </div>
  );
}

function PhotoArtwork({ src, alt }: { src: string; alt: string }) {
  return (
    <ArtFrame>
      <img
        src={src}
        alt={alt}
        width={960}
        height={717}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </ArtFrame>
  );
}

function TranslationArtwork() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [inView, reduced]);

  return (
    <div ref={ref}>
      <ArtFrame>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-ivory"
          aria-hidden="true"
        >
          <div className="flex h-24 items-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={WORDS[index]}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="font-display text-6xl font-semibold text-gold sm:text-7xl"
              >
                {WORDS[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex gap-4 text-[0.7rem] uppercase tracking-[0.2em] text-ivory/60">
            {WORDS.map((word, wordIndex) => (
              <span
                key={word}
                className={wordIndex === index ? "text-ivory" : ""}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </ArtFrame>
    </div>
  );
}

function DocumentArtwork() {
  const reduced = useReducedMotion();
  const strokeAnim = (delay: number) => ({
    initial: reduced ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 0.8, delay, ease: "easeInOut" as const },
  });

  return (
    <ArtFrame>
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect x="120" y="28" width="160" height="244" fill="#fffdf8" />
        {[62, 82, 102, 122, 142].map((yPos, idx) => (
          <motion.path
            key={yPos}
            d={`M142 ${yPos}H${idx === 4 ? 220 : 258}`}
            stroke="#b9ae97"
            strokeWidth="3"
            strokeLinecap="round"
            {...strokeAnim(0.1 + idx * 0.12)}
          />
        ))}
        <motion.path
          d="M146 220c12-30 22-30 26-6s12 20 24-8 20-16 30 6c5 10 14 4 22-8"
          stroke="#8a6a2f"
          strokeWidth="3"
          strokeLinecap="round"
          {...strokeAnim(0.9)}
        />
        <path d="M142 236H258" stroke="#3a4150" strokeWidth="1.5" />
      </svg>
    </ArtFrame>
  );
}

function WebsiteArtwork() {
  const reduced = useReducedMotion();
  const blockAnim = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay, ease: EASE },
  });

  return (
    <ArtFrame>
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <motion.g {...blockAnim(0)}>
          <rect x="50" y="36" width="300" height="228" fill="#fffdf8" />
          <rect x="50" y="36" width="300" height="24" fill="#e3dac7" />
          {[66, 78, 90].map((cx) => (
            <circle key={cx} cx={cx} cy="48" r="3.5" fill="#8a6a2f" />
          ))}
        </motion.g>
        <motion.rect
          x="66"
          y="74"
          width="268"
          height="70"
          fill="#0f1b34"
          {...blockAnim(0.2)}
        />
        <motion.rect
          x="82"
          y="94"
          width="110"
          height="10"
          fill="#c9a96a"
          {...blockAnim(0.35)}
        />
        <motion.rect
          x="82"
          y="112"
          width="160"
          height="6"
          fill="#ffffff"
          fillOpacity="0.55"
          {...blockAnim(0.45)}
        />
        {[66, 156, 246].map((xPos, idx) => (
          <motion.rect
            key={xPos}
            x={xPos}
            y="158"
            width="88"
            height="88"
            fill="#f7f2e8"
            stroke="#e3dac7"
            {...blockAnim(0.55 + idx * 0.12)}
          />
        ))}
      </svg>
    </ArtFrame>
  );
}

function CoverArtwork() {
  const reduced = useReducedMotion();
  const covers = [
    {
      x: 58,
      fill: "#25385e",
      accent: "#c9a96a",
      shape: (
        <circle
          cx="30"
          cy="62"
          r="18"
          fill="none"
          stroke="#c9a96a"
          strokeWidth="2"
        />
      ),
    },
    {
      x: 150,
      fill: "#8a6a2f",
      accent: "#fffdf8",
      shape: (
        <path
          d="M0 80 L30 40 L60 80Z"
          fill="none"
          stroke="#fffdf8"
          strokeWidth="2"
          transform="translate(0 6)"
        />
      ),
    },
    {
      x: 242,
      fill: "#0f1b34",
      accent: "#c9a96a",
      shape: (
        <rect
          x="12"
          y="46"
          width="36"
          height="36"
          fill="none"
          stroke="#c9a96a"
          strokeWidth="2"
          transform="rotate(12 30 64)"
        />
      ),
    },
  ];

  return (
    <ArtFrame>
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {covers.map((item, idx) => (
          <motion.g
            key={item.x}
            initial={reduced ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.15, ease: EASE }}
          >
            <g transform={`translate(${item.x} 52)`}>
              <rect width="100" height="196" fill={item.fill} />
              <rect
                x="0"
                width="8"
                height="196"
                fill="#000"
                fillOpacity="0.25"
              />
              <g transform="translate(20 20) scale(1.0)">{item.shape}</g>
              <rect
                x="22"
                y="136"
                width="56"
                height="5"
                fill={item.accent}
              />
              <rect
                x="22"
                y="148"
                width="38"
                height="3"
                fill={item.accent}
                fillOpacity="0.6"
              />
            </g>
          </motion.g>
        ))}
      </svg>
    </ArtFrame>
  );
}

export function ServiceArtwork({ id }: { id: ServiceId }) {
  switch (id) {
    case "publishing":
      return (
        <PhotoArtwork
          src={publishingImg}
          alt="Hardcover books and marked-up manuscript pages on a desk"
        />
      );
    case "translation-publication":
      return <TranslationArtwork />;
    case "document-endorsement":
      return <DocumentArtwork />;
    case "website-creation":
      return <WebsiteArtwork />;
    case "social-media-services":
      return (
        <PhotoArtwork
          src={socialMediaImg}
          alt="Brand stationery and a laptop showing a website design on a desk"
        />
      );
    case "custom-cover-art":
      return <CoverArtwork />;
  }
}
