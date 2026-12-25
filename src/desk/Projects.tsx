import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { OrderBook, WordNestArt } from "./art";
import { projects, type Project } from "./content";
import { CutLetters } from "./CutLetters";
import { gsap, MOTION_OK, useGSAP } from "./lib";

const Art = ({ id }: { id: Project["id"] }) => (id === "perps" ? <OrderBook /> : <WordNestArt />);

/** The opened file. A native dialog, so Escape and focus work by themselves. */
function OpenFile({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    d?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      d?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <motion.dialog
      ref={ref}
      className="file-dialog"
      aria-labelledby="file-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.article
        className="file-open"
        initial={{ y: 260, rotate: -9, scale: 0.8 }}
        animate={{ y: 0, rotate: -0.6, scale: 1 }}
        exit={{ y: 320, rotate: 7, scale: 0.85 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <button type="button" className="file-close" onClick={onClose}>close</button>
        <p className="file-no">file {project.no}</p>
        <h3 id="file-title">{project.name}</h3>
        <p className="file-what">{project.what}</p>
        <div className="file-art"><Art id={project.id} /></div>
        <ul className="file-points">{project.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="file-stack">{project.stack.join(" / ")}</p>
        {project.link && <a className="talk" href={project.link} target="_blank" rel="noreferrer">see it</a>}
        <p className="file-scribble">{project.scribble}</p>
      </motion.article>
    </motion.dialog>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Laptop: both files start stacked inside the folder and fan out as you scroll.
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ".files", start: "top 100%", end: "top 46%", scrub: 0.6 } })
          .from(".file-0", { xPercent: 52, y: 330, rotation: 5, ease: "power2.out" }, 0)
          .from(".file-1", { xPercent: -52, y: 370, rotation: -6, ease: "power2.out" }, 0.08);
      });
      mm.add(`${MOTION_OK} and (max-width: 899px)`, () => {
        gsap.utils.toArray<HTMLElement>(".file-slot").forEach((el, i) => {
          gsap.from(el, { y: 90, rotation: i ? 6 : -6, duration: 0.6, ease: "back.out(1.4)", scrollTrigger: { trigger: el, start: "top 90%" } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="projects mat" id="projects" ref={ref}>
      <div className="wrap">
        <h2><CutLetters text="PROJECTS" seed={41} /></h2>
        <p className="aside">the ones that made it out of localhost.</p>
        <div className="files">
          <div className="folder-back" aria-hidden="true" />
          {projects.map((p, i) => (
            <div className={`file-slot file-${i}`} key={p.id}>
              <motion.button
                type="button"
                className="file"
                initial={false}
                animate={{ rotate: i ? 2.2 : -2.4 }}
                whileHover={{ rotate: 0, y: -14 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                onClick={() => setOpen(p)}
              >
                <span className="file-no">file {p.no}</span>
                <span className="file-name">{p.name}</span>
                <span className="file-what">{p.what}</span>
                <span className="file-art"><Art id={p.id} /></span>
                <span className="file-stack">{p.stack.join(" / ")}</span>
                <span className="file-cta">open the file</span>
              </motion.button>
            </div>
          ))}
          <div className="folder-front" aria-hidden="true">
            <span>CONFIDENTIAL-ISH</span>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <OpenFile key={open.id} project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
