// Small drawings. The objects on the desk are photos, see Photo.tsx and public/desk.
import { useRef } from "react";
import { gsap, motionOk, useGSAP } from "./lib";

/** Rough ink edge for the rubber stamps. Rendered once. */
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" />
        </filter>
      </defs>
    </svg>
  );
}

const ROWS: [string, number, string][][] = [
  [["Backquote", 1, "`"], ...[..."1234567890"].map((d): [string, number, string] => [`Digit${d}`, 1, d]), ["Minus", 1, "-"], ["Equal", 1, "="], ["Backspace", 2, "oops"]],
  [["Tab", 1.5, "tab"], ...[..."QWERTYUIOP"].map((d): [string, number, string] => [`Key${d}`, 1, d]), ["BracketLeft", 1, "["], ["BracketRight", 1, "]"], ["Backslash", 1.5, "\\"]],
  [["CapsLock", 1.75, "CAPS"], ...[..."ASDFGHJKL"].map((d): [string, number, string] => [`Key${d}`, 1, d]), ["Semicolon", 1, ";"], ["Quote", 1, "'"], ["Enter", 2.25, "ship it"]],
  [["ShiftLeft", 2.25, "shift"], ...[..."ZXCVBNM"].map((d): [string, number, string] => [`Key${d}`, 1, d]), ["Comma", 1, ","], ["Period", 1, "."], ["Slash", 1, "/"], ["ShiftRight", 2.75, "shift"]],
  [["ControlLeft", 1.5, "ctrl"], ["AltLeft", 1.25, "alt"], ["MetaLeft", 1.25, "cmd"], ["Space", 6.75, ""], ["MetaRight", 1.25, "cmd"], ["AltRight", 1.25, "alt"], ["ControlRight", 1.75, "ctrl"]],
];

/** Type on your real keyboard and these keys go down too. */
export function Keyboard() {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    (_, contextSafe) => {
      if (!motionOk() || !contextSafe) return;
      const press = contextSafe((e: KeyboardEvent) => {
        const key = ref.current?.querySelector(`[data-key="${CSS.escape(e.code)}"]`);
        if (key) gsap.to(key, { y: 4, duration: 0.05, yoyo: true, repeat: 1, overwrite: true });
      });
      window.addEventListener("keydown", press);
      return () => window.removeEventListener("keydown", press);
    },
    { scope: ref },
  );
  const U = 40;
  return (
    <svg ref={ref} viewBox="0 0 640 262" aria-hidden="true">
      <rect x="2" y="8" width="636" height="252" rx="14" fill="#8d8267" />
      <rect x="2" y="2" width="636" height="250" rx="14" fill="#d8cdb0" />
      <rect x="12" y="14" width="616" height="224" rx="7" fill="#6f664f" />
      {ROWS.map((row, y) => {
        let x = 20;
        return row.map(([code, w, label]) => {
          const kx = x;
          x += w * U;
          const dark = w > 1 && code !== "Space";
          const ky = 20 + y * 43;
          return (
            <g key={code} data-key={code}>
              <rect x={kx + 1} y={ky} width={w * U - 2} height="40" rx="5" fill={dark ? "#837a65" : "#a99e82"} />
              <rect x={kx + 5} y={ky + 1} width={w * U - 10} height="31" rx="5" fill={code === "Enter" ? "#d9472f" : dark ? "#a89e86" : "#eee5cd"} />
              <text x={kx + 10} y={ky + 17} fontSize="12" fontFamily="var(--f-body)" fontWeight="600" fill={code === "Enter" ? "#fff3df" : "#3a3427"}>
                {label}
              </text>
            </g>
          );
        });
      })}
    </svg>
  );
}

/** Scribbled stand-in until there is a real photo. */
export function Face({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 144 126" preserveAspectRatio="xMidYMid slice">
      <rect width="144" height="126" fill="#2f7fd0" />
      <g fill="none" stroke="#fff6e4" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 58c-2-30 14-42 30-41 20 1 28 17 25 42-2 24-13 34-27 34S46 80 44 58Z" />
        <path d="M43 50c4-8 0-14 9-20 5 6 9 1 14-3 4 6 10 3 15-1 3 6 9 6 13 4 4 7 3 13 6 19M40 38c-1-16 14-29 33-29 20 0 32 12 30 29" />
        <path d="M50 57h16v11H50zM76 57h16v11H76zM66 61h10M63 81c6 5 13 5 19-1" />
        <path d="M20 128c3-22 18-28 38-31M124 128c-3-22-17-28-36-31M58 97c8 10 20 10 29 0" />
      </g>
    </svg>
  );
}

/** Fake order book. The bars keep trading while it is on screen. */
export function OrderBook() {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      if (!motionOk()) return;
      gsap.set(".bid", { transformOrigin: "100% 50%" });
      gsap.set(".ask", { transformOrigin: "0% 50%" });
      const tl = gsap.timeline({
        repeat: -1,
        repeatRefresh: true,
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
      });
      tl.to(".bar", {
        scaleX: () => gsap.utils.random(0.25, 1),
        duration: 0.45,
        ease: "steps(5)",
        stagger: { each: 0.05, from: "random" },
      });
    },
    { scope: ref },
  );
  const w = [150, 96, 128, 60, 84];
  return (
    <svg ref={ref} viewBox="0 0 400 200" aria-hidden="true">
      <g stroke="#17150f" strokeOpacity=".18">{[40, 80, 120, 160].map((y) => <path key={y} d={`M0 ${y}h400`} />)}</g>
      {w.map((v, i) => (
        <g key={i}>
          <rect className="bar bid" x={196 - v} y={8 + i * 38} width={v} height="26" fill="#1f8a55" />
          <rect className="bar ask" x="204" y={8 + i * 38} width={w[4 - i]} height="26" fill="#e2402a" />
        </g>
      ))}
      <path d="M200 0v200" stroke="#17150f" strokeWidth="2.500" strokeDasharray="7 5" />
    </svg>
  );
}

/** A nest made of the thing it holds: words. */
export function WordNestArt() {
  return (
    <svg viewBox="0 0 400 200" aria-hidden="true">
      <g fontFamily="var(--f-type)" fill="#17150f">
        <text x="98" y="70" fontSize="26" transform="rotate(-12 98 70)">draft</text>
        <text x="206" y="48" fontSize="32" transform="rotate(7 206 48)" fill="#e2402a">post</text>
        <text x="164" y="94" fontSize="22" transform="rotate(4 164 94)" fill="#1d4f9c">untitled(4)</text>
      </g>
      <g fill="none" stroke="#7a4a17" strokeWidth="5" strokeLinecap="round">
        <path d="M72 100c30 76 226 78 262-4M64 112c60 78 220 76 276-8M84 96c60 44 180 44 238-2M88 140c70 50 170 44 226-10M104 158c60 34 140 32 190 0" />
        <path d="m70 96-22-14M336 92l26-16M92 150l-24 14M312 144l22 16M150 168l-10 18M240 172l12 16" strokeWidth="4" />
        <path d="M76 108c80 50 190 46 252-14M110 122l40 44M170 130l-20 40M230 128l24 42M286 118l-36 48" stroke="#c08f48" strokeWidth="3.500" />
      </g>
    </svg>
  );
}
