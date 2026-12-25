import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Face, Keyboard } from "./art";
import { person } from "./content";
import { Crt } from "./Crt";
import { CutLetters } from "./CutLetters";
import { DESKTOP, Draggable, gsap, jumpTo, MOTION_OK, motionOk, useGSAP } from "./lib";
import { Photo } from "./Photo";
import { Terminal } from "./Terminal";

const settle = { type: "spring", stiffness: 180, damping: 26 } as const;

/** Outer div belongs to GSAP (dragging). Inner link belongs to Motion (hover, press). */
function DeskLink({ to, label, cls, tilt, children }: { to: string; label: string; cls: string; tilt: number; children: ReactNode }) {
  return (
    <div className={`obj ${cls}`} data-drag>
      <motion.a
        href={`#${to}`}
        aria-label={label}
        draggable={false}
        initial={false}
        animate={{ rotate: tilt }}
        whileHover={{ y: -7, scale: 1.02 }}
        whileTap={{ y: 0, scale: 0.995 }}
        transition={settle}
        onClick={(e) => {
          e.preventDefault();
          jumpTo(to);
        }}
      >
        {children}
      </motion.a>
    </div>
  );
}

function Prop({ cls, tilt, children }: { cls: string; tilt: number; children: ReactNode }) {
  return (
    <div className={`obj prop ${cls}`} data-drag aria-hidden="true">
      <motion.div initial={false} animate={{ rotate: tilt }} whileHover={{ y: -4 }} transition={settle}>
        {children}
      </motion.div>
    </div>
  );
}

function Sticky({ cls, photo, children }: { cls: string; photo: "sticky-orange" | "sticky-lime"; children: ReactNode }) {
  return (
    <div className={`obj sticky ${cls}`} data-drag>
      <div>
        <Photo name={photo} w={300} h={photo === "sticky-lime" ? 323 : 267}>
          <span className="sticky-text">{children}</span>
        </Photo>
      </div>
    </div>
  );
}

export function Hero({ night, onLamp }: { night: boolean; onLamp: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  const [lit, setLit] = useState(false);

  // Keep the room dark until the photos are in (3s at most), so nothing pops in with the lights on.
  useEffect(() => {
    let live = true;
    const ready = () => live && setLit(true);
    const photos = [...(ref.current?.querySelectorAll("img") ?? [])].map((img) => img.decode().catch(() => {}));
    const cap = setTimeout(ready, 3000);
    Promise.all(photos).then(ready);
    return () => {
      live = false;
      clearTimeout(cap);
    };
  }, []);

  useEffect(() => {
    if (!lit) return;
    const t = setTimeout(() => setOn(true), motionOk() ? 1300 : 0);
    return () => clearTimeout(t);
  }, [lit]);

  useGSAP(
    () => {
      if (!lit) return;
      const mm = gsap.matchMedia();
      // Opening: a dark room, the lamp catches, the view settles onto the desk. Nothing drops or bounces.
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .to(".dark", { opacity: 0.6, duration: 0.05, delay: 0.2 })
          .to(".dark", { opacity: 0.93, duration: 0.12 })
          .to(".dark", { opacity: 0.45, duration: 0.05, delay: 0.16 })
          .to(".dark", { opacity: 0, duration: 1.5, ease: "power2.out" });
        gsap.from(".stage", { scale: 1.075, transformOrigin: "50% 45%", duration: 2.8, ease: "power3.out", clearProps: "transform" });
      });
    },
    { scope: ref, dependencies: [lit] },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const made = Draggable.create(gsap.utils.toArray<HTMLElement>("[data-drag]", ref.current), {
          type: "x,y",
          bounds: ref.current,
          edgeResistance: 0.8,
          dragClickables: true,
          minimumMovement: 5,
          cursor: "grab",
          activeCursor: "grabbing",
        });
        return () => made.forEach((d) => d.kill());
      });
    },
    { scope: ref },
  );

  return (
    <header className="hero" id="desk" ref={ref}>
      <div className="stage">
        <h1 className="hero-name">
          <CutLetters text={person.first} seed={11} animate={false} />
        </h1>

        <div className="obj o-badge">
          <motion.a
            href="#about"
            aria-label="About me"
            draggable={false}
            initial={false}
            whileHover={{ rotate: 1.6 }}
            transition={{ type: "spring", stiffness: 60, damping: 7 }}
            style={{ originX: 0.4, originY: 0 }}
            onClick={(e) => {
              e.preventDefault();
              jumpTo("about");
            }}
          >
            <Photo name="badge" w={560} h={1420}>
              <span className="badge-card">
                <b>ABOUT ME</b>
                <svg viewBox="0 0 144 126" aria-hidden="true"><Face x={0} y={0} w={144} h={126} /></svg>
                <em>photo pending. i exist.</em>
              </span>
            </Photo>
          </motion.a>
        </div>

        <div className="kb-wrap"><Keyboard /></div>

        <DeskLink to="projects" label="Projects" cls="o-folder" tilt={4}>
          <Photo name="envelope" w={800} h={671}>
            <span className="env-card"><b>PROJECTS</b><em>perps, wordnest</em></span>
          </Photo>
        </DeskLink>
        <DeskLink to="sidequests" label="sideQuests" cls="o-notebook" tilt={-6}>
          <Photo name="notebook" w={640} h={741}><span className="nb-label">sideQuests</span></Photo>
        </DeskLink>
        <DeskLink to="hi" label="Say hi" cls="o-note" tilt={3}>
          <Photo name="note" w={620} h={638}>
            <span className="note-text"><b>Say hi</b><em>i reply. eventually.</em></span>
          </Photo>
        </DeskLink>

        <Prop cls="o-pencil" tilt={14}><Photo name="pencil" w={90} h={1271} /></Prop>
        <Prop cls="o-clip1" tilt={52}><Photo name="paperclip" w={90} h={348} /></Prop>
        <Prop cls="o-clip2" tilt={-24}><Photo name="paperclip" w={90} h={348} /></Prop>
        <div className="obj prop o-ear" aria-hidden="true"><Photo name="earphones" w={520} h={710} /></div>

        <Sticky cls="s-yellow" photo="sticky-orange">works on my machine</Sticky>
        <Sticky cls="s-pink" photo="sticky-orange">drag stuff. it's a desk.</Sticky>
        <Sticky cls="s-green" photo="sticky-lime">fix this later <s>2024</s> <s>2025</s></Sticky>

        <div className="sun" aria-hidden="true" />
        <div className="night-wash" aria-hidden="true" />

        <div className="crt-wrap">
          <Crt on={on} onPower={() => setOn((v) => !v)}>
            <Terminal on={on} />
          </Crt>
        </div>

        <button type="button" className="lamp" aria-pressed={night} aria-label="Desk lamp" onClick={onLamp}>
          <Photo name="lamp" w={720} h={397} />
          <i className="lamp-bulb" />
          <span className="lamp-tag">{night ? "ok, morning" : "pull an all-nighter"}</span>
        </button>
      </div>
      <div className="dark" aria-hidden="true" />
    </header>
  );
}
