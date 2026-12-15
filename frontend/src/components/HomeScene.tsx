import cat from "../assets/brand/listening-cat.svg";
import { MusicBox } from "./MusicBox";
import "./HomeScene.css";

export function HomeScene({ hasFile }: { hasFile: boolean }) {
  return <div className="sanctuary-art">
    <img src={cat} alt="" width="640" height="410" />
    <svg className="listening-notes" viewBox="0 0 640 410" fill="currentColor" aria-hidden="true">
      <path d="M64 110c-11-3-18 6-14 11 4 6 18 2 17-8l-1-24c8 2 11 6 11 10 5-12-9-13-13-21Z" />
      <path d="M106 52c-12-3-17 6-11 9 5 3 12-1 13-7l3-20 16-2-2 15c-10-2-16 5-11 9 6 4 12-1 13-6l4-26-22 4Z" />
      <path d="M425 51c-11-4-18 5-13 10s15 0 15-7l4-20q9 7 6 12c8-8-4-13-7-22Z" />
    </svg>
    {!hasFile && <MusicBox />}
  </div>;
}
