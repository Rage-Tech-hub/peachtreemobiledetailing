import { ShieldIcon } from "./Icons";
import Reveal from "./ui/Reveal";

/**
 * Risk reversal. The "walk-around, then pay" promise is VERIFIED wording from the site
 * ("Once you're completely happy, pay by card, cash or digital payment").
 * A formal written re-do/refund guarantee is [UNKNOWN] — the second card is an owner-approval placeholder.
 */
export default function Guarantee() {
  return (
    <section className="border-y border-white/8 bg-gradient-to-br from-brand/15 via-panel-2/60 to-panel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand text-white shadow-[0_20px_50px_-20px_rgba(236,51,37,0.9)]">
            <ShieldIcon className="h-10 w-10" />
          </div>
          <div>
            <p className="eyebrow">Our promise</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl">
              You don’t pay <span className="text-brand">until you’ve looked it over.</span>
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-ink-soft">
              Every detail ends with a walk-around. Open the doors, check the jambs, run a hand over the paint.
              Anything we missed gets fixed before we pack up — and payment happens only once you’re completely happy.
            </p>
            {/* [OWNER APPROVAL NEEDED] Replace with the real written guarantee, or delete this line. */}
            <p className="mt-3 inline-block rounded-md border border-dashed border-brand-light/50 px-3 py-1.5 text-sm text-brand-light">
              Placeholder — owner to confirm: “Notice something within 48 hours? Text us and we’ll come back and make it right.”
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
