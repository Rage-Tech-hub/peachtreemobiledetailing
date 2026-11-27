import { useRef, useState } from "react";
import { track } from "../lib/track";
import Reveal, { Item, Stagger } from "./ui/Reveal";

/**
 * Real clips filmed by Peachtree on customer vehicles (hosted on the client's existing CDN —
 * URLs taken from peachtreemobiledetailing.com). Posters are local copies of their stills.
 * If a clip fails to load, the card gracefully shows the poster only.
 */
const CLIPS = [
  {
    title: "Interior detail",
    sub: "Inside the cabin, seat by seat",
    poster: "/images/p-cabin.jpg",
    src: "https://res.cloudinary.com/dlabhy9wn/video/upload/c_crop,ar_9:16,g_center/q_auto,vc_auto/v1789410793/bright-automations/leads/cmrym9o2r0nh9aiv1gozido3z/nv8kmgkg0sm0cxpfal4p.mp4",
  },
  {
    title: "More than a wash",
    sub: "Foam pre-soak, start to finish",
    poster: "/images/p-merc-foam.jpg",
    src: "https://res.cloudinary.com/dlabhy9wn/video/upload/c_crop,ar_9:16,g_center/q_auto,vc_auto/v1789410784/bright-automations/leads/cmrym9o2r0nh9aiv1gozido3z/cauxgiip4lwwq5a8l9ef.mp4",
  },
  {
    title: "We come to you",
    sub: "Van on site, sedan in the driveway",
    poster: "/images/how.jpg",
    src: "https://res.cloudinary.com/dlabhy9wn/video/upload/c_crop,ar_9:16,g_center/q_auto,vc_auto/v1789410272/bright-automations/leads/cmrym9o2r0nh9aiv1gozido3z/ilpmggqdby2flgoxkl8k.mp4",
  },
  {
    title: "Exterior detail",
    sub: "Glass and trim, silver SUV",
    poster: "/images/p-x5-white.jpg",
    src: "https://res.cloudinary.com/dlabhy9wn/video/upload/c_crop,ar_9:16,g_center/q_auto,vc_auto/v1789410273/bright-automations/leads/cmrym9o2r0nh9aiv1gozido3z/yshyzji6pqpfx5mecefg.mp4",
  },
];

function Clip({ c }: { c: (typeof CLIPS)[number] }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const el = v.current;
    if (!el || failed) return;
    if (el.paused) {
      el.play().then(() => {
        setPlaying(true);
        track("video_play", { clip: c.title });
      }).catch(() => setFailed(true));
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-panel">
      <video
        ref={v}
        poster={c.poster}
        preload="none"
        playsInline
        muted
        loop
        onError={() => setFailed(true)}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        aria-label={`${c.title} — ${c.sub}`}
      >
        {!failed && <source src={c.src} type="video/mp4" />}
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${c.title}` : `Play ${c.title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-bg shadow-xl transition duration-300 ${
              playing ? "scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100" : "group-hover:scale-110"
            }`}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            )}
          </span>
        </button>
      )}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
        <p className="font-bold text-white">{c.title}</p>
        <p className="text-xs text-ink-soft">{c.sub}</p>
      </figcaption>
    </figure>
  );
}

export default function Footage() {
  return (
    <section className="border-y border-white/8 bg-panel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Watch it happen</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Filmed on the job.
            <br />
            <span className="text-brand">Real cars, real driveways.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Every clip was shot by Peachtree on a real customer vehicle across the north metro. Tap to play.
          </p>
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
          {CLIPS.map((c) => (
            <Item key={c.title}>
              <Clip c={c} />
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
