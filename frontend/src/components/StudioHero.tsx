import type { ReactNode } from "react";
import { HomeScene } from "./HomeScene";
import { MusicBox } from "./MusicBox";

export function StudioHero({ title, description, children, compact = false, hasFile }: { title: ReactNode; description: string; children?: ReactNode; compact?: boolean; hasFile: boolean }) {
  return <section className={`studio-hero flying-book${compact ? " studio-hero--compact" : ""}`}>
    <HomeScene />
    <div className="studio-hero-copy">
      {!hasFile && <MusicBox />}
      <h1>{title}</h1><p>{description}</p>
      {children}
    </div>
  </section>;
}
