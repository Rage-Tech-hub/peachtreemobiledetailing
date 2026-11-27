import { useEffect, useState } from "react";
import { BUSINESS } from "../data";
import { track, scrollToQuote } from "../lib/track";
import { PhoneIcon } from "./Icons";

/** Mobile-only sticky bar: call + primary action. Hides while the quote form is on screen. */
export default function StickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("quote");
    if (!target || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.2 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-bg/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          onClick={() => track("click_call", { location: "sticky_bar" })}
          className="btn btn-outline !min-h-[50px]"
        >
          <PhoneIcon className="h-5 w-5 text-brand-light" /> Call now
        </a>
        <button type="button" onClick={() => scrollToQuote("sticky_bar")} className="btn btn-primary !min-h-[50px]">
          Get My Price
        </button>
      </div>
    </div>
  );
}
