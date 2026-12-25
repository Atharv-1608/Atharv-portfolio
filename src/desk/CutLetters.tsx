import { useRef } from "react";
import { gsap, MOTION_OK, seeded, useGSAP } from "./lib";

const CUTS = [
  { bg: "#f3ecd9", fg: "#17150f", font: "var(--f-black)" },
  { bg: "#e2402a", fg: "#fff6e4", font: "var(--f-slab)" },
  { bg: "#17150f", fg: "#f3ecd9", font: "var(--f-mono)" },
  { bg: "#ffd91a", fg: "#17150f", font: "var(--f-serif)" },
  { bg: "#2f7fd0", fg: "#fff6e4", font: "var(--f-black)" },
  { bg: "#fffdf6", fg: "#e2402a", font: "var(--f-slab)" },
  { bg: "#d9c7a0", fg: "#17150f", font: "var(--f-type)" },
  { bg: "#f0689f", fg: "#17150f", font: "var(--f-black)" },
];

/** Ransom-note heading. Letters are laid down one after another when scrolled to. */
export function CutLetters({
  text,
  seed = 1,
  animate = true,
}: {
  text: string;
  seed?: number;
  animate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!animate) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".cut", {
          y: 18,
          rotation: () => gsap.utils.random(-5, 5),
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        });
      });
    },
    { scope: ref },
  );

  const r = seeded(seed);
  let last = -1;
  return (
    <span className="cuts" ref={ref}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, w) => (
        <span className="cut-word" aria-hidden="true" key={w}>
          {[...word].map((ch, i) => {
            let k = Math.floor(r() * CUTS.length);
            if (k === last) k = (k + 3) % CUTS.length;
            last = k;
            const c = CUTS[k];
            const j = () => (r() * 9).toFixed(1);
            return (
              <span className="cut" key={i}>
                <span
                  className="cut-face"
                  style={{
                    backgroundColor: c.bg,
                    color: c.fg,
                    fontFamily: c.font,
                    rotate: `${(r() * 12 - 6).toFixed(1)}deg`,
                    translate: `0 ${(r() * 0.12 - 0.06).toFixed(3)}em`,
                    clipPath: `polygon(${j()}% ${j()}%, ${100 - +j()}% ${j()}%, ${100 - +j()}% ${100 - +j()}%, ${j()}% ${100 - +j()}%)`,
                  }}
                >
                  {ch}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
