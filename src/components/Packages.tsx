import { PACKAGES } from "../data";
import { track } from "../lib/track";
import { CheckIcon } from "./Icons";
import Reveal, { Item, Stagger } from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

export function selectPackage(id: string, location: string) {
  track("package_select", { package: id, location });
  const sel = document.getElementById("pkg") as HTMLSelectElement | null;
  if (sel) sel.value = id;
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Packages() {
  return (
    <section id="packages" className="relative border-y border-white/8 bg-panel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Packages &amp; starting prices</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Real starting prices.
            <br />
            <span className="text-brand">No “call for a quote” games.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Prices are the real starting prices from our booking sheet. Final price depends on vehicle size,
            condition and add-ons — and we confirm it with you before we start.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.12}>
          {PACKAGES.map((p) => (
            <Item key={p.id} className={p.popular ? "lg:-translate-y-3" : ""}>
              <SpotlightCard
                tilt
                className={`h-full ${p.popular ? "gradient-ring shadow-[0_30px_80px_-30px_rgba(236,51,37,0.6)]" : ""}`}
                glow={p.popular ? "rgba(255,122,82,0.4)" : "rgba(236,51,37,0.28)"}
              >
                <div className="flex h-full flex-col p-6 sm:p-7">
                  {p.popular && (
                    <span className="mb-3 w-fit rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="display text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-mut">{p.tagline}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-sm text-mut">Starting at</span>
                    <span className="display text-5xl leading-none text-white">{p.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-brand-light">{p.time}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 text-[15px] text-ink-soft">
                    {p.includes.map((i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-1 h-4 w-4 flex-shrink-0 text-brand" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => selectPackage(p.id, "packages")}
                    className={`btn mt-7 w-full ${p.popular ? "btn-primary" : "btn-outline"}`}
                  >
                    Get my {p.name.split(" ")[0]} price
                  </button>
                </div>
              </SpotlightCard>
            </Item>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-mut">
            Also available: interior-only details, ceramic coating, paint correction, monthly maintenance plans and
            fleet detailing. Ask when you request your price.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
