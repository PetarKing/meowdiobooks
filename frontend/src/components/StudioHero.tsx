import type { ReactNode } from "react";
import { HomeScene } from "./HomeScene";
import "./HomeHybrid.css";

export function StudioHero({ title, description, children, compact = false, hasFile }: { title: ReactNode; description: string; children?: ReactNode; compact?: boolean; hasFile: boolean }) {
  return <section className={`studio-hero reading-room${compact ? " studio-hero--compact" : ""}`}>
    <div className="studio-hero-copy">
      <h1>{title}</h1><p>{description}</p>
      {children}
    </div>
    <HomeScene hasFile={hasFile} />
  </section>;
}
