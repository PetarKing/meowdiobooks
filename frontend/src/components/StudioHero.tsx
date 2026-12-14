import { useContext, type ReactNode } from "react";
import { PresentationBoundary } from "./presentationContext";
import { Ribbon } from "./StudioArtwork";
import sanctuaryNight from "../assets/brand/sanctuary-night.webp";
import { HomeScene } from "./HomeScene";
import sanctuary from "../assets/brand/matcha-kami-sanctuary.webp";

/** The scene frames the real import action; workflow state stays in the page. */
export function StudioHero({ title, description, children, compact = false }: { title: ReactNode; description: string; children?: ReactNode; compact?: boolean }) {
  const night = useContext(PresentationBoundary)?.appearance === "dark";
  return <section className={`studio-hero studio-hero--hybrid${compact ? " studio-hero--compact" : " studio-empty-layout"}`}>
    <div className={`studio-hero-copy${!compact ? " studio-empty-copy" : ""}`}>
      <Ribbon />
      <h1>{title}</h1><p>{description}</p>
      {children}
    </div>
    <div className="sanctuary-art" aria-hidden="true"><img src={night ? sanctuaryNight : sanctuary} alt="" fetchPriority="high" /></div>
    <HomeScene />
  </section>;
}
