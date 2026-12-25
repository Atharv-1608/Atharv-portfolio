import type { ReactNode } from "react";

/** A real, cut-out photo from public/desk, with optional writing on top of it. */
export function Photo({ name, w, h, children }: { name: string; w: number; h: number; children?: ReactNode }) {
  return (
    <span className={`photo ph-${name}`}>
      <img src={`/desk/${name}.webp`} width={w} height={h} alt="" draggable={false} decoding="async" />
      {children}
    </span>
  );
}
