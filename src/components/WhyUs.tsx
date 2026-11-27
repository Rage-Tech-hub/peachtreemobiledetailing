import { ChatIcon, PinIcon, ShieldIcon, VanIcon } from "./Icons";
import Reveal, { Item, Stagger } from "./ui/Reveal";

/**
 * "Why choose us" — every point is drawn from VERIFIED Peachtree site/Yelp statements.
 * No competitor is named.
 */
const POINTS = [
  {
    icon: ChatIcon,
    title: "You deal with the owner",
    body: "Kion texts to confirm, shows up, and does the work. No call center, no random subcontractor in an unmarked car.",
  },
  {
    icon: VanIcon,
    title: "A full shop on wheels",
    body: "Water, power, foam cannon, steamer and hot-water extractor arrive in the van. You don’t need to provide anything but a parked car.",
  },
  {
    icon: ShieldIcon,
    title: "Price before, not after",
    body: "Starting prices are public. Any change for size, condition or add-ons is agreed before we touch the car.",
  },
  {
    icon: PinIcon,
    title: "Built for the north metro",
    body: "Serving Atlanta since 2023 — Woodstock, Roswell, Alpharetta, Johns Creek, Marietta, Sandy Springs, Duluth and the counties between.",
  },
];

const PHOTOS = [
  { src: "/images/p-merc-foam.jpg", alt: "Black Mercedes sedan covered in thick foam pre-soak in an office parking lot in north Atlanta" },
  { src: "/images/p-cabin.jpg", alt: "Interior detail in progress inside a customer's cabin" },
  { src: "/images/p-x5-white.jpg", alt: "Glass and trim being finished on a silver SUV during an exterior detail" },
];

export default function WhyUs() {
  return (
    <section className="border-y border-white/8 bg-panel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <Reveal>
            <p className="eyebrow">Why Peachtree</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              Detailing for people
              <br />
              <span className="text-brand">who don’t have an afternoon to lose.</span>
            </h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-6 sm:grid-cols-2">
              {POINTS.map(({ icon: Icon, title, body }) => (
                <Item key={title}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-1 text-[15px] text-ink-soft">{body}</p>
                </Item>
              ))}
            </Stagger>
          </div>

          <Stagger className="grid grid-cols-3 gap-3 self-center" stagger={0.12}>
            {PHOTOS.map((p, i) => (
              <Item key={p.src} className={i === 1 ? "translate-y-6" : ""}>
              <img
                src={p.src}
                alt={p.alt}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full rounded-2xl border border-white/10 object-cover transition duration-700 hover:scale-[1.03]"
              />
              </Item>
            ))}
            <p className="col-span-3 mt-4 text-center text-xs text-mut">Filmed and photographed by Peachtree on real customer vehicles.</p>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
