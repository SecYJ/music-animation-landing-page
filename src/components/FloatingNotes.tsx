import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SYMBOLS = ["♪", "♫", "♬", "♩"] as const;
const COLORS = ["#ff006e", "#8338ec", "#3a86ff", "#c6ff3d"] as const;
const NOTE_COUNT = 28;

interface Note {
  symbol: string;
  color: string;
  side: "left" | "right";
  offsetVw: number;
  startVh: number;
  size: number;
  rotateStart: number;
  rotateEnd: number;
  drift: number;
}

function makeNotes(count: number): Note[] {
  const out: Note[] = [];
  let seed = 1;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < count; i++) {
    out.push({
      symbol: SYMBOLS[i % SYMBOLS.length],
      color: COLORS[i % COLORS.length],
      side: i % 2 === 0 ? "left" : "right",
      offsetVw: 1 + rand() * 16,
      startVh: 100 + rand() * 30,
      size: 1.1 + rand() * 2.6,
      rotateStart: -30 + rand() * 60,
      rotateEnd: -160 + rand() * 320,
      drift: -50 + rand() * 100,
    });
  }
  return out;
}

export default function FloatingNotes() {
  const root = useRef<HTMLDivElement>(null);
  const notes = useMemo(() => makeNotes(NOTE_COUNT), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const noteEls = el.querySelectorAll<HTMLElement>("[data-note]");
      noteEls.forEach((note) => {
        const drift = parseFloat(note.dataset.drift ?? "0");
        const rotEnd = parseFloat(note.dataset.rotEnd ?? "0");
        gsap.to(note, {
          y: "-130vh",
          x: drift,
          rotation: rotEnd,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {notes.map((n, i) => {
        const style: CSSProperties = {
          top: `${n.startVh}vh`,
          color: n.color,
          fontSize: `${n.size}rem`,
          opacity: 0.55,
          transform: `rotate(${n.rotateStart}deg)`,
          textShadow: `0 0 14px ${n.color}`,
        };
        if (n.side === "left") style.left = `${n.offsetVw}vw`;
        else style.right = `${n.offsetVw}vw`;
        return (
          <span
            key={i}
            data-note
            data-drift={n.drift}
            data-rot-end={n.rotateEnd}
            className="absolute font-heading select-none will-change-transform"
            style={style}
          >
            {n.symbol}
          </span>
        );
      })}
    </div>
  );
}
