/**
 * Pain points mined from 1–3 star reviews of mobile detailers (BBB, Trustindex, Reddit r/AutoDetailing):
 *  1. No-shows / repeated reschedules / can't reach anyone after paying up front
 *  2. Surprise pricing — quoted one number, charged another, or "that's an add-on"
 *  3. Missed spots & rushed work, discovered after the detailer left
 * Each "how we handle it" line is drawn from VERIFIED Peachtree site copy.
 */
const PAINS = [
  {
    pain: "“They rescheduled three times, then ghosted me.”",
    label: "No-shows",
    fix: "You book with the owner, not a dispatcher.",
    detail:
      "Kion confirms your window by text himself. One van, one name, one phone number — the same one painted on the side of the van.",
  },
  {
    pain: "“The price doubled once he saw the car.”",
    label: "Surprise pricing",
    fix: "The number you get is the number you pay.",
    detail:
      "Starting prices are posted below. If size, condition or an add-on changes the price, we tell you before we start — never after.",
  },
  {
    pain: "“Looked fine until I checked the door jambs.”",
    label: "Missed spots",
    fix: "Walk around the car with us before you pay.",
    detail:
      "Payment happens once you’re completely happy. If something was missed, it gets fixed while we’re still in your driveway.",
  },
];

import Reveal, { Item, Stagger } from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

export default function PainSolution() {
  return (
    <section className="relative border-y border-white/8 bg-panel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Why people stop trusting mobile detailers</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Three things that go wrong.
            <br />
            <span className="text-brand">How we make sure they don’t.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Read the one-star reviews of any mobile detailer in Atlanta and the same three stories show up.
            Here’s what we do about each one.
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {PAINS.map((p) => (
            <Item key={p.label}>
            <SpotlightCard className="h-full">
            <article className="flex h-full flex-col p-6">
              <span className="w-fit rounded-full bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mut">
                {p.label}
              </span>
              <p className="mt-4 text-lg italic text-mut">{p.pain}</p>
              <div className="my-5 h-px w-full bg-gradient-to-r from-brand/70 to-transparent" />
              <h3 className="text-xl font-bold text-white">{p.fix}</h3>
              <p className="mt-2 text-ink-soft">{p.detail}</p>
            </article>
            </SpotlightCard>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
