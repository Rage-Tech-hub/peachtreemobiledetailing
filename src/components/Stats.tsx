import { BUSINESS } from "../data";
import Counter from "./ui/Counter";
import Reveal from "./ui/Reveal";

/** All figures VERIFIED from the client's site / Yelp. */
const STATS = [
  { value: 5, decimals: 1, suffix: "", label: "Google rating", sub: "every review is 5 stars" },
  { value: 50, suffix: "+", label: "Five-star reviews", sub: "as shown on Google" },
  { value: BUSINESS.cities.length, suffix: "", label: "Cities served", sub: "Woodstock to Duluth" },
  { value: 2023, suffix: "", label: "Serving Atlanta since", sub: "owner-operated" },
];

export default function Stats() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-bg px-5 py-7 text-center">
              <dd className="display text-4xl text-white sm:text-5xl">
                <Counter to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
              </dd>
              <dt className="mt-1 text-sm font-semibold text-ink-soft">{s.label}</dt>
              <p className="text-xs text-mut">{s.sub}</p>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
