import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  title?: string;
  subtitle?: string;
}

export default function BounceTitle({
  title = "FEEL THE RHYTHM",
  subtitle = "Music intelligence for listeners who hear everything.",
}: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const letters = el.querySelectorAll<HTMLElement>("[data-letter]");
      const shocks = el.querySelectorAll<HTMLElement>("[data-shock]");
      const subEls = el.querySelectorAll<HTMLElement>("[data-sub-char]");

      gsap.set(shocks, { scaleX: 0, opacity: 0 });
      gsap.set(subEls, { opacity: 0 });

      const tl = gsap.timeline();
      tl.from(letters, {
        y: -180,
        opacity: 0,
        ease: "bounce.out",
        duration: 1.15,
        stagger: 0.06,
      });

      letters.forEach((_letter, i) => {
        const shock = shocks[i];
        if (!shock) return;
        const landAt = 0.06 * i + 0.78;
        tl.to(
          shock,
          { scaleX: 1.6, opacity: 0.95, duration: 0.18, ease: "power3.out" },
          landAt,
        );
        tl.to(
          shock,
          { scaleX: 0, opacity: 0, duration: 0.42, ease: "power3.in" },
          landAt + 0.18,
        );
      });

      tl.to(
        subEls,
        { opacity: 1, duration: 0.001, stagger: 0.022, ease: "none" },
        ">-0.2",
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const words = title.split(" ");
  const subChars = Array.from(subtitle);

  return (
    <div ref={root} className="text-center">
      <h1
        className="font-heading font-extrabold tracking-[-0.04em] uppercase text-cream leading-[0.88]"
        style={{ fontSize: "clamp(3.2rem, 11vw, 8rem)" }}
      >
        <span className="inline-flex flex-wrap justify-center gap-x-[0.28em]">
          {words.map((word, wi) => (
            <span
              key={wi}
              className="inline-flex"
              style={{ whiteSpace: "nowrap" }}
            >
              {Array.from(word).map((char, ci) => (
                <span
                  key={ci}
                  className="relative inline-block"
                  style={{ overflow: "visible" }}
                >
                  <span data-letter className="inline-block">
                    {char}
                  </span>
                  <span
                    data-shock
                    aria-hidden
                    className="absolute left-1/2 -bottom-2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-pink-neon"
                    style={{ boxShadow: "0 0 18px var(--color-pink-neon)" }}
                  />
                </span>
              ))}
            </span>
          ))}
        </span>
      </h1>

      <p className="mt-10 font-body text-xs md:text-sm tracking-[0.32em] uppercase text-cream/70">
        {subChars.map((c, i) => (
          <span key={i} data-sub-char className="inline-block">
            {c === " " ? " " : c}
          </span>
        ))}
        <span
          aria-hidden
          className="inline-block w-[0.55em] h-[1em] -mb-[0.15em] ml-1 bg-pink-neon align-middle"
          style={{ animation: "var(--animate-cursor-blink)" }}
        />
      </p>
    </div>
  );
}
