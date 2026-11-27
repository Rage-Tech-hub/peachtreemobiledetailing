import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BUSINESS } from "../data";
import { track, scrollToQuote } from "../lib/track";
import { ArrowIcon, CheckIcon, PinIcon } from "./Icons";
import Reveal from "./ui/Reveal";

/**
 * Instant "do you come to me?" check.
 * City list is VERIFIED from the site. ZIP prefixes are [INFERRED] from the counties the site names
 * (Cobb, Cherokee, Fulton, Gwinnett ≈ 300xx/301xx/303xx). Anything unmatched returns a soft "ask us" —
 * never a hard no — matching the site's own "A little further out? Call and ask."
 */
const CITY_ALIASES: Record<string, string> = {
  atl: "Atlanta",
  buckhead: "Atlanta",
  midtown: "Atlanta",
  brookhaven: "Atlanta",
  dunwoody: "Sandy Springs",
  "east cobb": "Marietta",
  kennesaw: "Acworth",
  cumming: "Johns Creek",
  norcross: "Duluth",
  suwanee: "Duluth",
  "peachtree corners": "Duluth",
  smyrna: "Marietta",
  vinings: "Marietta",
  "holly springs": "Canton",
};

type Result = { kind: "yes"; city: string } | { kind: "maybe"; text: string } | null;

function check(input: string): Result {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  const city = BUSINESS.cities.find((c) => q.includes(c.toLowerCase()));
  if (city) return { kind: "yes", city };
  const alias = Object.keys(CITY_ALIASES).find((k) => q.includes(k));
  if (alias) return { kind: "yes", city: CITY_ALIASES[alias] };
  const zip = q.match(/\b(30\d{3})\b/);
  if (zip) {
    const z = Number(zip[1]);
    if ((z >= 30004 && z <= 30189) || (z >= 30305 && z <= 30350)) return { kind: "yes", city: `ZIP ${zip[1]}` };
    return { kind: "maybe", text: `ZIP ${zip[1]} is a little outside our usual loop — text us, we may still be able to fit you in.` };
  }
  return { kind: "maybe", text: "We didn’t recognize that spot. Text us the address — if it’s close to the north metro, we’ll try to make it work." };
}

export default function AreaCheck() {
  const [val, setVal] = useState("");
  const [res, setRes] = useState<Result>(null);

  const run = () => {
    const r = check(val);
    setRes(r);
    if (r) track("area_check", { result: r.kind, query: val.trim().slice(0, 40) });
    if (r?.kind === "yes") {
      const zip = document.getElementById("zip") as HTMLInputElement | null;
      if (zip && !zip.value) zip.value = val.trim();
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <p className="eyebrow">Where we work</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              Atlanta and the
              <br />
              <span className="text-brand">north metro.</span>
            </h2>
            <p className="mt-4 text-ink-soft">
              Home, office or job site — as long as the vehicle is parked and there’s room to work. Cobb, Cherokee,
              Fulton and Gwinnett counties.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {BUSINESS.cities.map((c, i) => (
                <motion.button
                  key={c}
                  type="button"
                  onClick={() => {
                    setVal(c);
                    setRes({ kind: "yes", city: c });
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-ink-soft transition hover:border-brand/60 hover:bg-brand/10 hover:text-white"
                >
                  {c}
                </motion.button>
              ))}
              <span className="rounded-full border border-dashed border-white/15 px-3.5 py-1.5 text-sm text-mut">&amp; ask</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass grain relative rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">Do you come to me?</h3>
                  <p className="text-sm text-mut">Type your city or ZIP for an instant answer.</p>
                </div>
              </div>
              <form
                className="mt-5 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  run();
                }}
              >
                <label htmlFor="area" className="sr-only">
                  City or ZIP code
                </label>
                <input
                  id="area"
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  className="field"
                  placeholder="e.g. Roswell or 30075"
                  autoComplete="postal-code"
                />
                <button type="submit" className="btn btn-primary flex-shrink-0 !px-5">
                  Check
                </button>
              </form>

              <AnimatePresence mode="wait">
                {res && (
                  <motion.div
                    key={res.kind + (res.kind === "yes" ? res.city : res.text)}
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -6, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    {res.kind === "yes" ? (
                      <div className="mt-5 rounded-xl border border-brand/40 bg-brand/10 p-4">
                        <p className="flex items-center gap-2 font-bold text-white">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          Yes — we detail in {res.city}.
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">Same-week slots are usually open. Lock in a price now.</p>
                        <button type="button" onClick={() => scrollToQuote("area_check")} className="btn btn-primary mt-4 w-full sm:w-auto">
                          Get my price <ArrowIcon className="h-5 w-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-5 rounded-xl border border-white/12 bg-white/5 p-4">
                        <p className="font-bold text-white">Maybe — let’s check.</p>
                        <p className="mt-1 text-sm text-ink-soft">{res.text}</p>
                        <a
                          href={`sms:${BUSINESS.phoneSms}?&body=${encodeURIComponent(`Hi Kion, do you come out to ${val.trim()}?`)}`}
                          onClick={() => track("click_sms", { location: "area_check" })}
                          className="btn btn-outline mt-4 w-full sm:w-auto"
                        >
                          Text us the address
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
