import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Face } from "./art";
import { person, toolbox } from "./content";
import { CutLetters } from "./CutLetters";
import { Photo } from "./Photo";
import { DESKTOP, Draggable, gsap, jumpTo, MOTION_OK, seeded, torn, useGSAP } from "./lib";

const LOOKS = ["st-ink", "st-yellow", "st-blue", "st-cream", "st-red", "st-green", "st-pink"];

/** Hangs from the top. Pull it and it swings back. All Motion, no GSAP. */
function HangingBadge() {
  const x = useMotionValue(0);
  const swing = useSpring(useTransform(x, [-200, 200], [16, -16]), { stiffness: 90, damping: 5 });
  return (
    <motion.div className="hang" style={{ rotate: swing }}>
      <span className="hang-tape" />
      <motion.div
        className="hang-card"
        style={{ x }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.35}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
        whileTap={{ cursor: "grabbing" }}
      >
        <Photo name="badge" w={560} h={1420}>
          <span className="badge-card">
            <svg viewBox="0 0 144 126" aria-hidden="true"><Face x={0} y={0} w={144} h={126} /></svg>
            <b>{person.name}</b>
            <span>Mumbai</span>
            <em>access level: root (at home)</em>
          </span>
        </Photo>
      </motion.div>
    </motion.div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".say > *").forEach((el) => {
          gsap.from(el, { y: 46, rotation: 1.6, autoAlpha: 0, duration: 0.55, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        gsap.fromTo(
          ".marker",
          { backgroundSize: "0% 100%" },
          { backgroundSize: "100% 100%", ease: "none", scrollTrigger: { trigger: ".marker", start: "top 78%", end: "top 48%", scrub: 0.4 } },
        );
        gsap.fromTo(
          ".strike path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", scrollTrigger: { trigger: ".strike", start: "top 70%" } },
        );
        gsap.from(".sticker", {
          scale: 2.1,
          autoAlpha: 0,
          rotation: () => gsap.utils.random(-50, 50),
          duration: 0.3,
          ease: "power4.in",
          stagger: 0.06,
          scrollTrigger: { trigger: ".stickers", start: "top 82%" },
        });
      });
      mm.add(DESKTOP, () => {
        const made = Draggable.create(gsap.utils.toArray<HTMLElement>(".sticker", ref.current), {
          bounds: ref.current,
          cursor: "grab",
          activeCursor: "grabbing",
        });
        return () => made.forEach((d) => d.kill());
      });
    },
    { scope: ref },
  );

  const r = seeded(5);
  return (
    <section className="about" id="about" ref={ref}>
      <div className="about-paper" style={{ clipPath: torn(3, ["top", "bottom"], 20, 60) }} />
      <div className="wrap about-grid">
        <HangingBadge />
        <div>
          <h2><CutLetters text="ABOUT ME" seed={23} /></h2>
          <div className="say">
            <p>Engineer surrounded by 0's and 1's.</p>
            <p>I build trading engines, blogging platforms and whatever else keeps me up.</p>
            <p>
              My code <span className="marker">sometimes works first try.</span>{" "}
              <span className="strike">
                We don't talk about the other times.
                <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="100" d="M2 7C40 2 60 11 100 6s70-3 100 1 60-4 98-1" />
                </svg>
              </span>
            </p>
            <p>Off the keyboard I run, because apparently debugging wasn't painful enough.</p>
            <p>
              <motion.a
                className="talk"
                href="#hi"
                initial={false}
                animate={{ rotate: -1.5 }}
                whileHover={{ rotate: 1, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo("hi");
                }}
              >
                Building cool things? We should talk.
              </motion.a>
            </p>
          </div>
        </div>
      </div>

      <div className="wrap toolbox">
        <h3 className="tape">things I claim to know</h3>
        <ul className="stickers">
          {toolbox.map((t, i) => (
            <li className="sticker" key={t}>
              <motion.span
                className={`st ${LOOKS[i % LOOKS.length]} shape-${i % 4}`}
                initial={false}
                animate={{ rotate: Math.round(r() * 18 - 9) }}
                whileHover={{ rotate: 0, scale: 1.12 }}
                transition={{ type: "spring", stiffness: 500, damping: 12 }}
              >
                {t}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
