import { BUSINESS, REVIEWS } from "../data";
import { track } from "../lib/track";
import { GoogleG, StarIcon } from "./Icons";
import Marquee from "./ui/Marquee";
import Reveal from "./ui/Reveal";

function ReviewCard({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <blockquote className="glass mx-3 flex w-[20rem] flex-col rounded-2xl p-6 sm:w-[24rem]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-0.5 text-[#fbbc04]" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} className="h-4 w-4" />
          ))}
        </div>
        <GoogleG className="h-4 w-4 opacity-80" />
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">“{r.text}”</p>
      <footer className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-light font-bold text-white">
          {r.name[0]}
        </span>
        <div>
          <cite className="not-italic font-semibold text-white">{r.name}</cite>
          <p className="text-xs text-mut">{r.source}</p>
        </div>
      </footer>
    </blockquote>
  );
}

export default function Reviews() {
  const rowA = REVIEWS.slice(0, 3);
  const rowB = REVIEWS.slice(3);
  return (
    <section id="reviews" className="relative overflow-hidden py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(236,51,37,0.14), rgba(8,9,11,0))" }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What Atlanta drivers say</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              {BUSINESS.rating} on Google.
              <br />
              <span className="text-brand">{BUSINESS.reviewCount} reviews, all five stars.</span>
            </h2>
            <p className="mt-4 text-ink-soft">
              Notice how often the same name comes up. That’s because the person who answers your text is the
              person who details your car.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_reviews", { location: "reviews" })}
              className="btn btn-outline w-fit"
            >
              <GoogleG className="h-5 w-5" /> Read all reviews on Google
            </a>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-12 space-y-5" y={40}>
        <Marquee speed={55}>
          {rowA.map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
        </Marquee>
        <Marquee speed={62} reverse>
          {rowB.map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
        </Marquee>
      </Reveal>
      <p className="mt-6 text-center text-xs text-mut">Hover to pause · quotes shown as published on Google</p>
    </section>
  );
}
