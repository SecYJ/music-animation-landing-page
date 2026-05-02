import { useEffect, useRef } from "react";
import gsap from "gsap";

const BAR_COUNT = 56;

function colorAt(i: number, total: number): string {
  const dist = Math.abs(i - (total - 1) / 2) / ((total - 1) / 2);
  const center = [255, 0, 110];
  const edge = [40, 12, 70];
  const r = Math.round(center[0] * (1 - dist) + edge[0] * dist);
  const g = Math.round(center[1] * (1 - dist) + edge[1] * dist);
  const b = Math.round(center[2] * (1 - dist) + edge[2] * dist);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function WaveformBg() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const bars = el.querySelectorAll<HTMLElement>("[data-bar]");
      bars.forEach((bar) => {
        const minPct = 6 + Math.random() * 14;
        const maxPct = 55 + Math.random() * 45;
        gsap.set(bar, { height: `${minPct}%` });
        gsap.to(bar, {
          height: `${maxPct}%`,
          duration: 0.3 + Math.random() * 0.5,
          delay: Math.random() * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-[3px] h-72 md:h-[22rem] opacity-80 pointer-events-none mask-fade"
      style={{
        WebkitMaskImage:
          "linear-gradient(to top, black 30%, transparent 100%), linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskComposite: "source-in",
        maskImage:
          "linear-gradient(to top, black 30%, transparent 100%), linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        maskComposite: "intersect",
      }}
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const c = colorAt(i, BAR_COUNT);
        return (
          <span
            key={i}
            data-bar
            className="w-[3px] rounded-full"
            style={{
              background: c,
              boxShadow: `0 0 10px ${c}, 0 0 22px ${c}`,
            }}
          />
        );
      })}
    </div>
  );
}
