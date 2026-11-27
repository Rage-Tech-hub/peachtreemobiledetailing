import { useState, type FormEvent } from "react";
import { BUSINESS, PACKAGES } from "../data";
import { track } from "../lib/track";
import { ChatIcon, CheckIcon, ClockIcon, PhoneIcon, PinIcon } from "./Icons";
import Reveal from "./ui/Reveal";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Primary conversion: quote/booking request. 4 fields max.
 * If BUSINESS.formEndpoint is empty, the submit builds a pre-filled SMS to the shop
 * (works on mobile — the traffic source is Google Maps, which is ~mobile-dominant).
 */
export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [started, setStarted] = useState(false);

  const onStart = () => {
    if (!started) {
      setStarted(true);
      track("quote_form_start");
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const pkgName = PACKAGES.find((p) => p.id === data.pkg)?.name ?? data.pkg;

    if (BUSINESS.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(BUSINESS.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, source: "landing-page" }),
        });
        if (!res.ok) throw new Error(String(res.status));
        track("quote_form_submit", { package: data.pkg, method: "endpoint" });
        setStatus("done");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    // SMS fallback — no backend required.
    const msg = `Hi Kion, I'd like a price for a ${pkgName}. Vehicle: ${data.vehicle}. Location: ${data.zip}. — ${data.name}`;
    track("quote_form_submit", { package: data.pkg, method: "sms" });
    setStatus("done");
    window.location.href = `sms:${BUSINESS.phoneSms}?&body=${encodeURIComponent(msg)}`;
  }

  return (
    <section id="quote" className="border-t border-white/8 bg-panel-2/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-24">
        <Reveal>
          <p className="eyebrow">Get your price</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Tell us the car.
            <br />
            <span className="text-brand">We’ll text you a number.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Four quick fields. Kion replies with a straight price and the next open window — usually the same
            week. No deposit to request a quote.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-light" />
              <div>
                <p className="text-sm text-mut">Prefer to talk or text?</p>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  onClick={() => track("click_call", { location: "quote_section" })}
                  className="text-xl font-bold text-white hover:text-brand-light"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <ClockIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-light" />
              <div>
                <p className="text-sm text-mut">Hours</p>
                <p className="font-semibold text-white">{BUSINESS.hours}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <PinIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-light" />
              <div>
                <p className="text-sm text-mut">Where we work</p>
                <p className="font-semibold text-white">Atlanta &amp; the north metro</p>
                <p className="mt-1 text-sm text-ink-soft">{BUSINESS.cities.join(" · ")} · a little further out? Ask.</p>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} y={40}>
        <div className="glass grain relative rounded-3xl p-6 sm:p-8">
          {status === "done" ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
                <CheckIcon className="h-8 w-8" />
              </span>
              <h3 className="display mt-5 text-3xl">Got it.</h3>
              <p className="mt-2 max-w-sm text-ink-soft">
                {BUSINESS.formEndpoint
                  ? "Kion will text you back with a price and the next open window."
                  : "Your messaging app should open with your request filled in — just hit send. If it didn’t, text us directly:"}
              </p>
              {!BUSINESS.formEndpoint && (
                <a
                  href={`sms:${BUSINESS.phoneSms}`}
                  onClick={() => track("click_sms", { location: "form_done" })}
                  className="btn btn-outline mt-5"
                >
                  <ChatIcon className="h-5 w-5 text-brand-light" /> Text {BUSINESS.phoneDisplay}
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} onFocusCapture={onStart} noValidate={false} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink-soft">
                  First name
                </label>
                <input id="name" name="name" required autoComplete="given-name" className="field" placeholder="Jordan" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink-soft">
                  Mobile number <span className="font-normal text-mut">(we text, we don’t spam)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  className="field"
                  placeholder="(404) 555-0123"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vehicle" className="mb-1.5 block text-sm font-semibold text-ink-soft">
                    Vehicle
                  </label>
                  <input id="vehicle" name="vehicle" required className="field" placeholder="2021 Honda Pilot" />
                </div>
                <div>
                  <label htmlFor="zip" className="mb-1.5 block text-sm font-semibold text-ink-soft">
                    City or ZIP
                  </label>
                  <input id="zip" name="zip" required inputMode="numeric" autoComplete="postal-code" className="field" placeholder="Alpharetta / 30009" />
                </div>
              </div>
              <div>
                <label htmlFor="pkg" className="mb-1.5 block text-sm font-semibold text-ink-soft">
                  What are you thinking?
                </label>
                <select id="pkg" name="pkg" defaultValue="signature" className="field appearance-none">
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — from {p.price}
                    </option>
                  ))}
                  <option value="interior">Interior only</option>
                  <option value="coating">Ceramic coating / paint correction</option>
                  <option value="plan">Monthly plan or fleet</option>
                  <option value="unsure">Not sure — recommend something</option>
                </select>
              </div>

              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full text-lg disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Text Me My Price"}
              </button>
              {status === "error" && (
                <p className="text-sm text-brand-light">
                  Something went wrong. Please call or text {BUSINESS.phoneDisplay}.
                </p>
              )}
              <p className="text-center text-xs text-mut">
                Replies come from Kion at {BUSINESS.phoneDisplay}. No deposit required to get a price.
              </p>
            </form>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
