import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const GROUP_LABELS = ["62Hz", "250Hz", "1kHz", "4kHz", "16kHz"];
const BARS_PER_GROUP = 7;

export default function Equalizer() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let masterTl: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      masterTl = gsap.timeline({ paused: true });
      const groups = el.querySelectorAll<HTMLElement>("[data-eq-group]");
      groups.forEach((group, gi) => {
        const bars = group.querySelectorAll<HTMLElement>("[data-eq-bar]");
        bars.forEach((bar) => {
          gsap.set(bar, { height: `${12 + Math.random() * 20}%` });
        });
        const groupTl = gsap.timeline({ repeat: -1, yoyo: true });
        bars.forEach((bar, bi) => {
          const target = 35 + Math.random() * 60;
          groupTl.to(
            bar,
            {
              height: `${target}%`,
              duration: 0.4 + Math.random() * 0.45,
              ease: "sine.inOut",
            },
            bi * 0.05,
          );
        });
        masterTl?.add(groupTl, gi * 0.18);
      });

      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        end: "bottom 10%",
        onEnter: () => masterTl?.play(),
        onEnterBack: () => masterTl?.play(),
        onLeave: () => masterTl?.pause(),
        onLeaveBack: () => masterTl?.pause(),
      });
    }, el);
    return () => {
      masterTl?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="w-full max-w-5xl mx-auto">
      <div className="flex justify-between gap-4 md:gap-8">
        {GROUP_LABELS.map((label, gi) => (
          <div key={gi} className="flex-1 flex flex-col items-center">
            <div
              data-eq-group
              className="flex items-end justify-center gap-1 md:gap-1.5 h-56 md:h-72 w-full"
            >
              {Array.from({ length: BARS_PER_GROUP }, (_, bi) => (
                <span
                  key={bi}
                  data-eq-bar
                  className="w-2 md:w-3 rounded-sm eq-grad-high"
                  style={{ height: "20%" }}
                />
              ))}
            </div>
            <div className="mt-4 font-body text-[10px] md:text-xs tracking-[0.25em] text-cream/55 uppercase">
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
