import { useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { gsap, motionOk, useGSAP } from "./lib";

/** The beige monitor. The power button really works. */
export function Crt({
  on,
  onPower,
  tone = "green",
  children,
}: {
  on: boolean;
  onPower: () => void;
  tone?: "green" | "blue";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionOk()) {
        gsap.set(".crt-picture", { autoAlpha: on ? 1 : 0 });
        return;
      }
      if (on) {
        // An old tube warms up: a dim glow first, then the picture.
        gsap
          .timeline()
          .set(".crt-picture", { autoAlpha: 0, scaleX: 1, scaleY: 1, filter: "brightness(2.4) blur(6px)" })
          .to(".crt-picture", { autoAlpha: 0.35, duration: 0.5, ease: "power1.in" })
          .to(".crt-picture", { autoAlpha: 1, filter: "brightness(1) blur(0px)", duration: 0.7, ease: "power2.out" });
      } else {
        gsap
          .timeline()
          .to(".crt-picture", { scaleY: 0.006, filter: "brightness(4) blur(0px)", duration: 0.16, ease: "power3.in" })
          .to(".crt-picture", { scaleX: 0, duration: 0.2, ease: "power2.in" })
          .set(".crt-picture", { autoAlpha: 0 });
      }
    },
    { scope: ref, dependencies: [on] },
  );

  return (
    <div className={`crt crt-${tone}`} ref={ref}>
      <div className="crt-shell">
        <div className="crt-bevel">
          <div className="crt-glass">
            <div className="crt-picture">{children}</div>
            <div className="crt-lines" />
            <div className="crt-shine" />
          </div>
        </div>
        <div className="crt-chin">
          <span className="crt-brand">AD-1608</span>
          <span className={on ? "crt-led is-on" : "crt-led"} />
          <motion.button
            type="button"
            className="crt-power"
            aria-label={on ? "Turn the monitor off" : "Turn the monitor on"}
            whileTap={{ scale: 0.94 }}
            onClick={onPower}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v8M7.5 7a7 7 0 1 0 9 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.button>
        </div>
      </div>
      <div className="crt-neck" />
      <div className="crt-foot" />
    </div>
  );
}
