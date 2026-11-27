import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PACKAGES } from "../data";
import { track } from "../lib/track";
import { ArrowIcon, CheckIcon } from "./Icons";
import { selectPackage } from "./Packages";
import Reveal from "./ui/Reveal";

type Q = { id: string; question: string; options: { label: string; hint: string; score: number }[] };

/**
 * 3-question recommender. Scores map to the three VERIFIED packages.
 * The logic only uses what each package publicly includes (e.g. shampoo/extraction = Signature,
 * machine polish = Executive). No prices or inclusions are invented.
 */
const QUESTIONS: Q[] = [
  {
    id: "inside",
    question: "How’s the inside?",
    options: [
      { label: "Pretty tidy", hint: "Dust, crumbs, a vacuum away from fine", score: 0 },
      { label: "Lived-in", hint: "Kids, coffee rings, pet hair, a spill or two", score: 2 },
      { label: "Rough", hint: "Set-in stains, odor, “don’t look in the back”", score: 3 },
    ],
  },
  {
    id: "paint",
    question: "And the paint?",
    options: [
      { label: "Just dirty", hint: "Pollen, road film, brake dust", score: 0 },
      { label: "Feels gritty", hint: "Rough to the touch, tar specks, bugs", score: 2 },
      { label: "Swirled & dull", hint: "Light scratches, faded shine, oxidation", score: 4 },
    ],
  },
  {
    id: "goal",
    question: "What’s the goal?",
    options: [
      { label: "Keep it clean", hint: "Regular upkeep", score: 0 },
      { label: "Reset it", hint: "Deep clean after a long stretch", score: 2 },
      { label: "Wow factor", hint: "Selling it, showing it, or just want it perfect", score: 3 },
    ],
  },
];

function recommend(score: number) {
  if (score >= 7) return PACKAGES[2];
  if (score >= 2) return PACKAGES[1];
  return PACKAGES[0];
}

export default function PackageFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= QUESTIONS.length;
  const total = answers.reduce((a, b) => a + b, 0);
  const pick = recommend(total);

  const choose = (score: number) => {
    const next = [...answers, score];
    setAnswers(next);
    setStep(step + 1);
    if (step + 1 >= QUESTIONS.length) {
      track("finder_complete", { package: recommend(next.reduce((a, b) => a + b, 0)).id });
    }
  };
  const reset = () => {
    setStep(0);
    setAnswers([]);
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow">Not sure which one?</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Three taps.
            <br />
            <span className="text-brand">We’ll point you to the right detail.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Answer honestly — nobody’s judging the back seat. You’ll get the package that fits, and the quote form
            fills itself in.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-mut">
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-brand" /> 20 seconds</li>
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-brand" /> No email required</li>
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-brand" /> Kion confirms the final price by text</li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass grain relative overflow-hidden rounded-3xl p-6 sm:p-8">
            {/* progress */}
            <div className="mb-6 flex items-center gap-2">
              {QUESTIONS.map((q, i) => (
                <span
                  key={q.id}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                    i < step || done ? "bg-brand" : i === step ? "bg-brand/50" : "bg-white/10"
                  }`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div
                  key={QUESTIONS[step].id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-sm text-mut">
                    Question {step + 1} of {QUESTIONS.length}
                  </p>
                  <h3 className="display mt-1 text-3xl text-white">{QUESTIONS[step].question}</h3>
                  <div className="mt-6 grid gap-3">
                    {QUESTIONS[step].options.map((o) => (
                      <button
                        key={o.label}
                        type="button"
                        onClick={() => choose(o.score)}
                        className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-left transition hover:border-brand/60 hover:bg-brand/10"
                      >
                        <span>
                          <span className="block font-bold text-white">{o.label}</span>
                          <span className="block text-sm text-mut">{o.hint}</span>
                        </span>
                        <ArrowIcon className="h-5 w-5 flex-shrink-0 text-mut transition group-hover:translate-x-1 group-hover:text-brand-light" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-sm text-brand-light">Our recommendation</p>
                  <h3 className="display mt-1 text-4xl text-white">{pick.name}</h3>
                  <p className="mt-1 text-mut">{pick.tagline}</p>
                  <div className="mt-5 flex items-end gap-2">
                    <span className="text-sm text-mut">Starting at</span>
                    <span className="display text-5xl leading-none text-white">{pick.price}</span>
                  </div>
                  <p className="text-sm text-brand-light">{pick.time}</p>
                  <ul className="mt-5 grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
                    {pick.includes.map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={() => selectPackage(pick.id, "finder")} className="btn btn-primary flex-1">
                      Get my {pick.name.split(" ")[0]} price <ArrowIcon className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={reset} className="btn btn-outline">
                      Start over
                    </button>
                  </div>
                  <p className="mt-4 text-xs text-mut">
                    Final price depends on vehicle size and condition — confirmed before we start.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
