import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import "@fontsource/archivo-black";
import "@fontsource/alfa-slab-one";
import "@fontsource/dm-serif-display";
import "@fontsource/rubik-mono-one";
import "@fontsource/special-elite";
import "@fontsource/gochi-hand";
import "@fontsource/vt323";
import "@fontsource/gloock";
import "@fontsource-variable/archivo";
import "./desk.css";
import { About } from "./About";
import { ArtDefs } from "./art";
import { Hero } from "./Hero";
import { jumpTo, ScrollTrigger } from "./lib";
import { Projects } from "./Projects";
import { SayHi } from "./SayHi";
import { SideQuests } from "./SideQuests";

export default function DeskApp() {
  const [night, setNight] = useState(false);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const t = ScrollTrigger.create({
      trigger: "#desk",
      start: "bottom 55%",
      onEnter: () => setAway(true),
      onLeaveBack: () => setAway(false),
    });
    // Fonts change heights, so measure again once they are in, then honour /#projects style links.
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      const id = location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView();
    });
    return () => t.kill();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site" data-night={night}>
        <ArtDefs />
        <Hero night={night} onLamp={() => setNight((v) => !v)} />
        <main>
          <About />
          <Projects />
          <SideQuests />
          <SayHi />
        </main>
        <AnimatePresence>
          {away && (
            <motion.a
              href="#desk"
              className="back"
              initial={{ y: 90, rotate: 14 }}
              animate={{ y: 0, rotate: -4 }}
              exit={{ y: 90, rotate: 14 }}
              whileHover={{ rotate: 2, scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.preventDefault();
                jumpTo("desk");
              }}
            >
              back to desk
            </motion.a>
          )}
        </AnimatePresence>
        <div className="grain" aria-hidden="true" />
      </div>
    </MotionConfig>
  );
}
