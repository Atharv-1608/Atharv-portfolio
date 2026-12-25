import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, Draggable, MotionPathPlugin, ScrollTrigger);

export { gsap, useGSAP, Draggable, ScrollTrigger };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Laptop-ish: wide screen with a real pointer. Dragging only happens here. */
export const DESKTOP = "(min-width: 900px) and (pointer: fine)";

export const motionOk = () => window.matchMedia(MOTION_OK).matches;

/** Small seeded random so the "messy" shapes are the same on every render. */
export function seeded(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

type Edge = "top" | "bottom" | "left" | "right";

/** A clip-path with ragged edges, like ripped paper. */
export function torn(seed: number, edges: Edge[], depth = 12, steps = 34) {
  const r = seeded(seed);
  const bite = (e: Edge) => (edges.includes(e) ? (r() * depth).toFixed(1) : "0");
  const pts: string[] = [];
  const at = (i: number) => ((i / steps) * 100).toFixed(2);
  for (let i = 0; i <= steps; i++) pts.push(`${at(i)}% ${bite("top")}px`);
  for (let i = 1; i < steps; i++) pts.push(`calc(100% - ${bite("right")}px) ${at(i)}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${at(i)}% calc(100% - ${bite("bottom")}px)`);
  for (let i = steps - 1; i > 0; i--) pts.push(`${bite("left")}px ${at(i)}%`);
  return `polygon(${pts.join(",")})`;
}

export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: motionOk() ? "smooth" : "auto" });
  history.replaceState(null, "", `#${id}`);
}
