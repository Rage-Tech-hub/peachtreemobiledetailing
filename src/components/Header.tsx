import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { BUSINESS } from "../data";
import { track, scrollToQuote } from "../lib/track";
import { PhoneIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur border-b border-white/8" : "bg-transparent"
      }`}
    >
      {/* scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-brand via-brand-light to-[#ffd27a]"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex items-center gap-3" aria-label={`${BUSINESS.name} home`}>
          <img
            src="/images/logo.png"
            alt={`${BUSINESS.name} logo`}
            width={800}
            height={491}
            className="h-11 w-auto sm:h-14"
            fetchPriority="high"
          />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink-soft md:flex" aria-label="Page sections">
          <a href="#packages" className="hover:text-white">Packages</a>
          <a href="#reviews" className="hover:text-white">Reviews</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            onClick={() => track("click_call", { location: "header" })}
            className="hidden items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm font-bold text-ink hover:bg-white/10 sm:inline-flex"
          >
            <PhoneIcon className="h-4 w-4 text-brand-light" />
            {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => scrollToQuote("header")}
            className="btn btn-primary !min-h-[44px] !px-4 !text-sm"
          >
            Get My Price
          </button>
        </div>
      </div>
    </header>
  );
}
