import { BUSINESS } from "../data";
import { scrollToQuote } from "../lib/track";
import { ArrowIcon } from "./Icons";
import Reveal, { Item, Stagger } from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

const STEPS = [
  {
    n: "1",
    title: "Tell us the car and where it sits",
    body: `Thirty seconds on the form below, or text ${BUSINESS.phoneDisplay}. Kion replies with a straight price and the next open window.`,
  },
  {
    n: "2",
    title: "We pull up fully equipped",
    body: "Home, office or job site. We bring water, power and every tool. You hand over the keys and get on with your day.",
  },
  {
    n: "3",
    title: "Walk around, then pay",
    body: "When the car is done you check it over with us. Happy? Pay by card, cash or digital. Not happy with a spot? We fix it right there.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">How it works</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">
          Three steps.
          <br />
          <span className="text-brand">Zero driving, zero waiting rooms.</span>
        </h2>
      </Reveal>

      <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.14}>
        {STEPS.map((s) => (
          <Item key={s.n}>
          <SpotlightCard className="h-full !overflow-visible">
          <div className="relative p-6 pt-8">
            <span className="display absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-2xl text-white">
              {s.n}
            </span>
            <h3 className="text-xl font-bold text-white">{s.title}</h3>
            <p className="mt-2 text-ink-soft">{s.body}</p>
          </div>
          </SpotlightCard>
          </Item>
        ))}
      </Stagger>

      <Reveal className="mt-8">
        <button type="button" onClick={() => scrollToQuote("how_it_works")} className="btn btn-primary">
          Start step one <ArrowIcon className="h-5 w-5" />
        </button>
      </Reveal>
    </section>
  );
}
