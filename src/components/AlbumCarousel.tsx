import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Album {
  title: string;
  artist: string;
  year: string;
  gradient: string;
}

const ALBUMS: Album[] = [
  {
    title: "Midnight Oscillator",
    artist: "Lyra Voss",
    year: "'24",
    gradient: "linear-gradient(135deg, #ff006e 0%, #8338ec 60%, #3a86ff 100%)",
  },
  {
    title: "Halftone Dreams",
    artist: "Casiopea Drift",
    year: "'23",
    gradient: "linear-gradient(160deg, #3a86ff 0%, #8338ec 50%, #ff006e 100%)",
  },
  {
    title: "Bitter Sweet System",
    artist: "TANGENT",
    year: "'25",
    gradient: "linear-gradient(120deg, #c6ff3d 0%, #3a86ff 70%)",
  },
  {
    title: "Slow Static",
    artist: "Arzu Khan",
    year: "'22",
    gradient: "linear-gradient(140deg, #ff006e 0%, #c6ff3d 100%)",
  },
  {
    title: "Resonant Body",
    artist: "K. Mori",
    year: "'24",
    gradient: "linear-gradient(150deg, #8338ec 0%, #ff006e 50%, #f6f1e7 100%)",
  },
  {
    title: "Wavelength 808",
    artist: "Mile End",
    year: "'21",
    gradient: "linear-gradient(135deg, #3a86ff 0%, #ff006e 100%)",
  },
  {
    title: "Velvet Cassette",
    artist: "Nia Okafor",
    year: "'25",
    gradient: "linear-gradient(135deg, #8338ec 0%, #0d0d0d 100%)",
  },
  {
    title: "After-Hours Frequencies",
    artist: "Hideo Sato",
    year: "'23",
    gradient: "linear-gradient(140deg, #ff006e 0%, #c6ff3d 50%, #3a86ff 100%)",
  },
  {
    title: "Glassbox Romance",
    artist: "Iolanda",
    year: "'24",
    gradient: "linear-gradient(135deg, #f6f1e7 0%, #ff006e 50%, #8338ec 100%)",
  },
  {
    title: "Subwoofer Letters",
    artist: "Yves Calderón",
    year: "'22",
    gradient: "linear-gradient(120deg, #c6ff3d 0%, #ff006e 60%, #8338ec 100%)",
  },
];

export default function AlbumCarousel() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const track = el.querySelector<HTMLElement>("[data-track]");
      const cards = el.querySelectorAll<HTMLElement>("[data-album]");
      if (!track) return;

      gsap.set(cards, { rotateY: -6 });

      const tl = gsap.to(track, {
        xPercent: -50,
        duration: 38,
        ease: "none",
        repeat: -1,
      });

      cards.forEach((card) => {
        const onEnter = () => {
          gsap.to(tl, { timeScale: 0.18, duration: 0.4 });
          gsap.to(card, {
            scale: 1.1,
            rotateY: 0,
            duration: 0.45,
            ease: "power3.out",
          });
          cards.forEach((other) => {
            if (other !== card) {
              gsap.to(other, { opacity: 0.32, duration: 0.4 });
            }
          });
        };
        const onLeave = () => {
          gsap.to(tl, { timeScale: 1, duration: 0.45 });
          gsap.to(card, {
            scale: 1,
            rotateY: -6,
            duration: 0.45,
            ease: "power3.out",
          });
          cards.forEach((other) => {
            gsap.to(other, { opacity: 1, duration: 0.4 });
          });
        };
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const items = [...ALBUMS, ...ALBUMS];

  return (
    <div
      ref={root}
      className="overflow-hidden w-full"
      style={{ perspective: "1400px" }}
    >
      <div data-track className="flex gap-6 will-change-transform py-8">
        {items.map((album, i) => (
          <div
            key={i}
            data-album
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl flex-shrink-0 cursor-pointer overflow-hidden"
            style={{
              background: album.gradient,
              transformStyle: "preserve-3d",
              boxShadow:
                "0 28px 50px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.08)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35), transparent 45%)",
                mixBlendMode: "overlay",
              }}
            />
            <div className="absolute top-3 right-3 font-body text-[10px] tracking-[0.3em] text-cream/85 uppercase">
              {album.year}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="font-heading font-bold text-cream text-lg leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
                {album.title}
              </div>
              <div className="font-body text-cream/85 text-[11px] mt-1 uppercase tracking-[0.22em]">
                {album.artist}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
