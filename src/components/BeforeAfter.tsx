import { useRef, useState } from "react";
import Reveal from "./ui/Reveal";

/**
 * Before/after slider. Photos are the client's own (real customer AMG wheel, same angle,
 * one visit apart) — taken from peachtreemobiledetailing.com.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = (x: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100));
    setPos(pct);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow">Real customer vehicle</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            The part a tunnel wash
            <br />
            <span className="text-brand">never touches.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Brake dust bakes onto wheel faces in Atlanta heat. This is the same AMG wheel, same driveway,
            one visit apart. Barrels, spokes and lug pockets — all of it.
          </p>
          <ul className="mt-6 space-y-3 text-ink-soft">
            {[
              "Foam pre-soak and hand wash — no swirl-inducing brushes",
              "Wheels, barrels and tires cleaned separately from paint",
              "Steam, shampoo and hot-water extraction inside",
              "Clay bar and decontamination on Signature and up",
            ].map((t) => (
              <li key={t} className="check flex items-center gap-3">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mut">Every photo on this page is real Peachtree work.</p>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.1} y={40}>
          <div
            ref={ref}
            className="relative aspect-[3/4] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-white/10 touch-pan-y"
            onPointerDown={(e) => {
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              setFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) setFromClientX(e.clientX);
            }}
            role="group"
            aria-label="Before and after comparison of a wheel cleaned by Peachtree Mobile Detail"
          >
            <img
              src="/images/ba-after.jpg"
              alt="Mercedes AMG wheel after Peachtree Mobile Detail: bright, clean spokes and barrel"
              width={900}
              height={1200}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <img
              src="/images/ba-before.jpg"
              alt="The same Mercedes AMG wheel before: caked in brown brake dust"
              width={900}
              height={1200}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              draggable={false}
            />
            {/* handle */}
            <div className="absolute inset-y-0" style={{ left: `calc(${pos}% - 1px)` }}>
              <div className="h-full w-0.5 bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.4)]" />
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                </svg>
              </div>
            </div>
            <span className="absolute top-4 left-4 rounded-md bg-black/70 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Before
            </span>
            <span className="absolute top-4 right-4 rounded-md bg-brand px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              After
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Drag to compare before and after"
              className="sr-only"
            />
          </div>
          <p className="mt-3 text-center text-sm text-mut">Drag the handle to compare.</p>
        </Reveal>
      </div>
    </section>
  );
}
