import { useRef } from "react";
import { terminalLines } from "./content";
import { gsap, motionOk, useGSAP } from "./lib";

/** Types itself out every time the monitor is switched on. */
export function Terminal({ on }: { on: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>(".t-line");
      if (!on) return;
      if (!motionOk()) {
        lines.at(-1)?.classList.add("is-live");
        return;
      }
      lines.forEach((l) => {
        l.textContent = "";
        l.classList.remove("is-live");
      });
      const tl = gsap.timeline({ delay: 0.75 });
      lines.forEach((line, i) => {
        const { text, kind } = terminalLines[i];
        const n = { c: 0 };
        tl.call(() => {
          lines.forEach((l) => l.classList.toggle("is-live", l === line));
        });
        tl.to(n, {
          c: text.length,
          duration: text.length * (kind === "cmd" ? 0.055 : 0.014),
          ease: "none",
          onUpdate: () => {
            line.textContent = text.slice(0, Math.round(n.c));
          },
        });
        tl.to({}, { duration: kind === "cmd" ? 0.35 : 0.12 });
      });
    },
    { scope: ref, dependencies: [on] },
  );

  return (
    <div className="term" ref={ref}>
      <p className="sr-only">{terminalLines.map((l) => l.text.replace(/^[>✔] /, "")).join(". ")}</p>
      <div aria-hidden="true">
        {terminalLines.map((l) => (
          <div key={l.text} className={`t-line t-${l.kind}`}>
            {l.text}
          </div>
        ))}
      </div>
    </div>
  );
}
