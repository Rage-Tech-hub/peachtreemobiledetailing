import { FAQS } from "../data";
import { track } from "../lib/track";
import Reveal from "./ui/Reveal";

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
      <p className="eyebrow">Questions people ask before booking</p>
      <h2 className="display mt-3 text-4xl sm:text-5xl">
        Straight answers.
        <br />
        <span className="text-brand">Nothing hidden in the fine print.</span>
      </h2>
      </Reveal>

      <Reveal delay={0.1}>
      <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-panel">
        {FAQS.map((f) => (
          <details
            key={f.q}
            className="group px-5 sm:px-6"
            onToggle={(e) => {
              if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", { question: f.q });
            }}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-brand-light transition-transform group-open:rotate-45">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="pb-5 text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
