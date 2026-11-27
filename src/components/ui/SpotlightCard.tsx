import { useRef, type MouseEvent, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  glow?: string; // rgba color of the spotlight
  tilt?: boolean;
};

/**
 * Card with a mouse-tracking radial spotlight on the border/background and optional 3D tilt.
 * Pure CSS variables — no re-renders.
 */
export default function SpotlightCard({ children, className = "", glow = "rgba(236,51,37,0.35)", tilt = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt) {
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
    }
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ["--glow" as string]: glow }}
      className={`spot relative overflow-hidden rounded-2xl border border-white/8 bg-panel ${tilt ? "spot-tilt" : ""} ${className}`}
    >
      <div className="spot-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}
