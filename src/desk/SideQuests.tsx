import { useRef } from "react";
import { motion } from "motion/react";
import { running } from "./content";
import { CutLetters } from "./CutLetters";
import { gsap, MOTION_OK, useGSAP } from "./lib";
import { Photo } from "./Photo";

const HILLS = "M6 128C40 122 52 92 86 88s40 26 70 20 34-66 74-70 44 52 78 56 40-22 86-30";

const toSeconds = (t: string) => t.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);

/** Same shape as the finished time ("22:15" or "1:44:23"), so the digits don't jump about while counting. */
const clock = (s: number, like: string) => {
  const two = (n: number) => String(n).padStart(2, "0");
  const m = Math.floor(s / 60);
  return like.split(":").length === 3 ? `${Math.floor(m / 60)}:${two(m % 60)}:${two(s % 60)}` : `${two(m)}:${two(s % 60)}`;
};

export function SideQuests() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The notebook cover opens as you scroll in.
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        gsap.fromTo(
          ".leaf",
          { rotationY: 180 },
          { rotationY: 0, ease: "power1.inOut", scrollTrigger: { trigger: ".book", start: "top 100%", end: "top 50%", scrub: 0.5 } },
        );
      });
      mm.add(MOTION_OK, () => {
        const run = { trigger: ".run", start: "top 85%", end: "top 25%", scrub: 0.8 };
        gsap.fromTo(".hill-line", { strokeDashoffset: 100 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: run });
        gsap.to(".runner", {
          motionPath: { path: ".hill-line", align: ".hill-line", alignOrigin: [0.5, 1] },
          ease: "none",
          immediateRender: true,
          scrollTrigger: run,
        });
        gsap.to(".leg-a", { rotation: 50, svgOrigin: "0 -20", duration: 0.22, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(".leg-b", { rotation: -50, svgOrigin: "0 -20", duration: 0.22, yoyo: true, repeat: -1, ease: "sine.inOut" });
        // Stopwatch: each time counts up and stops on the real one.
        gsap.utils.toArray<HTMLElement>("[data-time]").forEach((el, i) => {
          const time = el.dataset.time!;
          const n = { s: 0 };
          gsap.to(n, {
            s: toSeconds(time),
            duration: 1.5 + i * 0.35,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = clock(Math.round(n.s), time);
            },
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
        });
        gsap.from(".quest-junk", { y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".book", start: "top 55%" } });
      });
    },
    { scope: ref },
  );

  return (
    <section className="quests mat" id="sidequests" ref={ref}>
      <div className="wrap">
        <h2><CutLetters text="sideQuests" seed={67} /></h2>
        <p className="aside">no xp. no loot. still doing it.</p>
        <div className="book">
          <div className="page page-right">
            <p className="pb-head">personal bests</p>
            <dl>
              {running.bests.map((b) => (
                <div className="pb" key={b.race}>
                  <dt>{b.race}</dt>
                  <dd className="pb-time"><span className="sr-only">{b.time}</span><span aria-hidden="true" data-time={b.time}>{b.time}</span></dd>
                  <dd className="pb-note">{b.note}</dd>
                </div>
              ))}
              <div className="pb pb-next">
                <dt>{running.next.race}</dt>
                <dd className="pb-time"><span className="sr-only">no time yet</span><span aria-hidden="true">{running.next.time}</span></dd>
                <dd className="pb-note">{running.next.note}</dd>
              </div>
            </dl>
          </div>
          <div className="leaf">
            <div className="page page-left">
              <h3>Running</h3>
              <p className="q-text">{running.intro}</p>
              <svg className="run" viewBox="0 0 400 150" role="img" aria-label="Doodle of a runner going over some hills">
                <path className="hill-shadow" d={HILLS} />
                <path className="hill-line" pathLength="100" d={HILLS} />
                <g className="runner">
                  <circle cx="3" cy="-46" r="6" />
                  <path d="M1-39 0-20M1-35l10 7 7-5M1-35l-9 8-7-3" />
                  <path className="leg-a" d="M0-20-9-10-7 0" />
                  <path className="leg-b" d="M0-20 10-11 9 0" />
                </g>
              </svg>
              <p className="q-story">{running.story}</p>
            </div>
            <div className="cover" aria-hidden="true"><span>do not read</span></div>
          </div>
          <div className="rings" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
        </div>
        <motion.div className="quest-cam" whileHover={{ rotate: -4, scale: 1.05 }} initial={false} animate={{ rotate: 9 }} aria-hidden="true">
          <div className="quest-junk"><Photo name="camera" w={620} h={502} /></div>
        </motion.div>
      </div>
    </section>
  );
}
