import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { links } from "./content";
import { Crt } from "./Crt";
import { CutLetters } from "./CutLetters";
import { Photo } from "./Photo";
import { gsap, MOTION_OK, ScrollTrigger, torn, useGSAP } from "./lib";

export function SayHi() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: ".hi-crt", start: "top 65%", once: true, onEnter: () => setOn(true) });
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".hi-paper", { x: 70, rotation: 5, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".hi-paper", start: "top 88%" } });
        gsap.from(".stamp", { scale: 3.2, autoAlpha: 0, duration: 0.28, ease: "power4.in", delay: 0.5, scrollTrigger: { trigger: ".stamp", start: "top 96%" } });
      });
    },
    { scope: ref },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links[0].value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = links[0].href;
    }
  };

  return (
    <section className="hi" id="hi" ref={ref}>
      <div className="wrap hi-grid">
        <h2><CutLetters text="SAY HI" seed={90} /></h2>
        <div className="hi-crt">
          <Crt tone="blue" on={on} onPower={() => setOn((v) => !v)}>
            <p className="poster-line">Building cool things? We should talk.</p>
          </Crt>
        </div>
        <div className="hi-paper">
          <div className="hi-sheet" style={{ clipPath: torn(8, ["bottom", "left"], 11, 26) }}>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <span>{l.label}</span>
                  <motion.a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {l.value}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.button type="button" className="copy" onClick={copy} whileHover={{ rotate: -2 }} whileTap={{ scale: 0.92 }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={String(copied)} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.12 }}>
                  {copied ? "copied. no excuses now." : "copy my email"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
          <span className="hi-clip"><Photo name="paperclip" w={90} h={348} /></span>
        </div>
        <div className="stamp" aria-hidden="true"><b>MADE IN MUMBAI</b><i>on very little sleep</i></div>
      </div>
      <footer>© {new Date().getFullYear()} Atharv Deorukhkar. No cookies, no newsletter.</footer>
    </section>
  );
}
