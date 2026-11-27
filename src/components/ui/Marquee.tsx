import type { ReactNode } from "react";

type Props = { children: ReactNode; speed?: number; reverse?: boolean; className?: string; pauseOnHover?: boolean };

/** Infinite horizontal marquee (CSS-driven, duplicated track). */
export default function Marquee({ children, speed = 40, reverse = false, className = "", pauseOnHover = true }: Props) {
  return (
    <div className={`marquee ${pauseOnHover ? "marquee-pause" : ""} ${className}`} style={{ ["--dur" as string]: `${speed}s` }}>
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
