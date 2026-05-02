import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function VinylDisc() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const disc = el.querySelector<HTMLElement>("[data-disc]");
      const arm = el.querySelector<HTMLElement>("[data-arm]");
      if (!disc) return;

      gsap.set(disc, { scale: 0.3, opacity: 0, rotation: 0 });
      if (arm) gsap.set(arm, { rotation: -38, transformOrigin: "85% 15%" });

      ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        once: true,
        onEnter: () => {
          gsap.to(disc, {
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
          });
          gsap.to(disc, {
            rotation: "+=360",
            duration: 4,
            repeat: -1,
            ease: "none",
            delay: 0.2,
          });
          if (arm) {
            gsap.to(arm, {
              rotation: -8,
              duration: 1.1,
              ease: "power3.inOut",
              delay: 0.6,
            });
          }
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative flex items-center justify-center">
      <div
        data-disc
        className="vinyl-grooves relative w-64 h-64 md:w-80 md:h-80 rounded-full mx-auto"
        style={{
          boxShadow:
            "0 0 60px rgba(255,0,110,0.45), 0 0 140px rgba(131,56,236,0.28), inset 0 0 40px rgba(0,0,0,0.7)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 65%, rgba(255,255,255,0.06) 100%)",
            mixBlendMode: "screen",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-1/3 h-1/3 rounded-full flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--color-pink-neon), var(--color-purple-neon))",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.5)",
            }}
          >
            <div className="font-heading font-extrabold text-cream text-xs tracking-[0.2em] -rotate-12">
              SIDE A
            </div>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-bg-deeper border border-cream/20" />
        </div>
      </div>

      <div
        data-arm
        aria-hidden
        className="absolute right-2 top-2 md:right-6 md:top-4 origin-[85%_15%] pointer-events-none"
      >
        <div className="relative w-40 md:w-56 h-2">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cream/80" />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 h-[3px] w-full bg-gradient-to-l from-cream/80 to-cream/30 rounded-full" />
          <div className="absolute left-0 -bottom-1 w-4 h-4 rounded-sm bg-cream/80" />
        </div>
      </div>
    </div>
  );
}
