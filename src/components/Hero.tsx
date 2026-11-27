import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { BUSINESS } from "../data";
import { track, scrollToQuote } from "../lib/track";
import { ChatIcon, CheckIcon, ClockIcon, GoogleG, PhoneIcon, PinIcon, StarIcon, VanIcon } from "./Icons";
import Marquee from "./ui/Marquee";

const TAGS = [
  "We come to you",
  "Express to Executive",
  "Interior shampoo & extraction",
  "Clay bar & decontamination",
  "One-step paint correction",
  "Ceramic coating",
  "Monthly maintenance plans",
  "Fleet detailing",
  "Atlanta & the north metro",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const glowO = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-24 sm:pt-32">
      {/* backdrop */}
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowO }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(236,51,37,0.35), rgba(8,9,11,0))" }}
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(255,122,82,0.18), rgba(8,9,11,0))" }}
        />
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-16">
        <motion.div style={{ y: textY }}>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow flex items-center gap-2"
          >
            <PinIcon className="h-4 w-4" /> Mobile car detailing · Atlanta &amp; the north metro
          </motion.p>

          <h1 className="display mt-4 text-[2.7rem] leading-[0.94] sm:text-6xl lg:text-[4.6rem]">
            {["A showroom-clean car,", "in your own driveway."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 1 ? "text-brand text-glow" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
            className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl"
          >
            Kion comes to your home or office anywhere from Woodstock to Johns Creek. You get a straight
            price <strong className="text-white">before</strong> we start, a text when we’re on the way, and
            you don’t pay until you’ve walked around the car and you’re happy.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button type="button" onClick={() => scrollToQuote("hero")} className="btn btn-primary text-lg">
              Get My Price in Minutes
            </button>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              onClick={() => track("click_call", { location: "hero" })}
              className="btn btn-outline"
            >
              <PhoneIcon className="h-5 w-5 text-brand-light" />
              Call or text {BUSINESS.phoneDisplay}
            </a>
          </motion.div>

          {/* Trust line — as published on peachtreemobiledetailing.com; confirm against live GBP */}
          <motion.a
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            href={BUSINESS.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("click_reviews", { location: "hero" })}
            className="glass mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-4 py-3 text-sm transition hover:border-white/25"
          >
            <GoogleG className="h-5 w-5" />
            <span className="flex items-center gap-0.5 text-[#fbbc04]">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </span>
            <span className="font-bold text-white">{BUSINESS.rating}</span>
            <span className="text-ink-soft">on Google · {BUSINESS.reviewCount} reviews, every one 5 stars</span>
          </motion.a>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 grid grid-cols-1 gap-2 text-sm text-ink-soft sm:grid-cols-3"
          >
            <li className="flex items-center gap-2">
              <VanIcon className="h-5 w-5 text-brand-light" /> We bring water, power &amp; tools
            </li>
            <li className="flex items-center gap-2">
              <ClockIcon className="h-5 w-5 text-brand-light" /> {BUSINESS.hours}
            </li>
            <li className="flex items-center gap-2">
              <ChatIcon className="h-5 w-5 text-brand-light" /> Same-week slots usually open
            </li>
          </motion.ul>
        </motion.div>

        {/* Real client photo with parallax + floating glass cards */}
        <motion.figure
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_100px_-30px_rgba(236,51,37,0.5)]">
            <motion.img
              style={{ y: imgY, scale: 1.12 }}
              src="/images/how.jpg"
              alt="The red Peachtree Mobile Detail van parked in a north Atlanta driveway with equipment set up beside a black sedan"
              width={1100}
              height={1467}
              className="aspect-[4/5] w-full object-cover lg:aspect-[3/4]"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 pt-20">
              <p className="text-xs uppercase tracking-widest text-brand-light">Real job · north Atlanta</p>
              <p className="mt-1 font-semibold text-white">
                Kion’s fully equipped van, your driveway, your car back by the end of the afternoon.
              </p>
            </div>
          </div>

          {/* floating cards */}
          <div className="glass float-y absolute -left-3 top-8 hidden rounded-2xl px-4 py-3 sm:block lg:-left-10">
            <p className="text-xs text-mut">Starting at</p>
            <p className="display text-3xl leading-none text-white">$125</p>
            <p className="text-xs text-brand-light">Express · about 2 hrs</p>
          </div>
          <div className="glass float-y-2 absolute -right-3 bottom-24 hidden rounded-2xl px-4 py-3 sm:block lg:-right-8">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Price confirmed first</p>
                <p className="text-xs text-mut">Never a surprise after</p>
              </div>
            </div>
          </div>
          <figcaption className="sr-only">Photo of a real Peachtree Mobile Detail appointment.</figcaption>
        </motion.figure>
      </div>

      {/* service marquee */}
      <div className="relative border-y border-white/8 bg-black/40 py-3">
        <Marquee speed={38}>
          {TAGS.map((t) => (
            <span key={t} className="mx-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {t}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
