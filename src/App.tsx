import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { ClientWork } from "./components/ClientWork";
import { Company } from "./components/Company";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Legal } from "./components/Legal";
import { Services } from "./components/Services";
import type { LegalTabId } from "./data/legal";
import { homeSections } from "./data/site";
import { isPlainLeftClick, prefersReducedMotion } from "./utils/navigation";

const HOME_TITLE =
  "Publishing and Marketing | Book Publishing, Translation, Cover Design & Web";
const SECTION_IDS = homeSections.map((section) => section.id);

type RoutePath = "/" | "/client-work";
type ScrollTarget = "top" | "services" | "company" | "legal" | "contact";

function scrollToTarget(target: ScrollTarget) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (target === "top") {
    window.scrollTo({ top: 0, behavior });
  } else {
    document.getElementById(target)?.scrollIntoView({ behavior });
  }
}

let currentRoute: RoutePath = "/";
function setVirtualRoute(nextPath: string) {
  currentRoute = nextPath === "/client-work" ? "/client-work" : "/";
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => currentRoute);
  const [activeSection, setActiveSection] = useState("");
  const [legalTab, setLegalTab] = useState<LegalTabId>("terms");
  const pendingScrollRef = useRef<ScrollTarget | null>(null);

  const isHome = route === "/";
  const isClientWork = route === "/client-work";

  useEffect(() => {
    const handlePopState = () => setRoute(currentRoute);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = isClientWork
      ? "Client Work | Publishing and Marketing"
      : isHome
        ? HOME_TITLE
        : "Page not found | Publishing and Marketing";
  }, [isHome, isClientWork]);

  useEffect(() => {
    const pending = pendingScrollRef.current;
    pendingScrollRef.current = null;
    if (pending) {
      requestAnimationFrame(() => scrollToTarget(pending));
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [route]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const goSection = useCallback((target: ScrollTarget) => {
    if (currentRoute !== "/") {
      pendingScrollRef.current = target;
      setVirtualRoute(target === "top" ? "/" : `/#${target}`);
      setRoute("/");
      return;
    }
    setVirtualRoute(target === "top" ? "/" : `/#${target}`);
    scrollToTarget(target);
  }, []);

  const goClientWork = useCallback(() => {
    setVirtualRoute("/client-work");
    setRoute("/client-work");
  }, []);

  const openLegal = useCallback(
    (tab: LegalTabId) => {
      setLegalTab(tab);
      goSection("legal");
    },
    [goSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>

      <Header
        isHome={isHome}
        active={activeSection}
        goSection={goSection}
        goClientWork={goClientWork}
        openLegal={openLegal}
      />

      <main id="main" tabIndex={-1} className="outline-none">
        {isHome && (
          <>
            <Hero goSection={goSection} />
            <Services />
            <Company />
            <Legal activeTab={legalTab} onTabChange={setLegalTab} />
            <Contact />
          </>
        )}

        {isClientWork && (
          <ClientWork onRequestProposal={() => goSection("contact")} />
        )}

        {!isHome && !isClientWork && (
          <section className="flex min-h-[80vh] flex-col items-center justify-center bg-ivory px-5 pt-24 text-center">
            <h1 className="text-5xl font-semibold text-navy-950">
              Page not found
            </h1>
            <p className="mt-3 text-charcoal">
              The page you are looking for does not exist.
            </p>
            <a
              href="/"
              onClick={(event) => {
                if (isPlainLeftClick(event)) {
                  event.preventDefault();
                  goSection("top");
                }
              }}
              className="mt-6 font-semibold text-gold-deep underline underline-offset-4"
            >
              Return to the homepage
            </a>
          </section>
        )}
      </main>

      <Footer
        goSection={goSection}
        goClientWork={goClientWork}
        openLegal={openLegal}
      />
    </MotionConfig>
  );
}
