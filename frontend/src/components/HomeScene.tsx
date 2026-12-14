import { useContext } from "react";
import { PresentationBoundary } from "./presentationContext";
import day from "../assets/brand/flying-book-day.webp";
import night from "../assets/brand/flying-book-night.webp";
import "./HomeScene.css";
import "./HomeHybrid.css";

// The two paintings share the same coordinates. Keep the water and the moving
// points of light in the artwork's frame, even when a phone crops the sky.
export function HomeScene() {
  const dark = useContext(PresentationBoundary)?.appearance === "dark";
  return <div className="sanctuary-art" aria-hidden="true">
    <img src={dark ? night : day} fetchPriority="high" alt="" width="1962" height="801" />
    <svg viewBox="0 0 1962 801" fill="none" preserveAspectRatio="none">
      <g className="book-water" stroke="#fffde1" strokeLinecap="round" strokeWidth="2" strokeDasharray="17 58 7 29">
        <path d="M1056 453Q981 471 980 488Q938 497 930 554L918 690M963 505Q919 520 924 557L908 694M1000 480Q947 514 947 555L936 688M948 491Q909 516 907 575L897 675" />
      </g>
      {[[931,192],[1129,297],[1290,526],[1595,434],[1395,174],[1743,278],[1863,106],[1351,268],[1060,509],[1176,622],[1548,385],[857,587],[1492,47],[1715,561],[1168,713],[769,382]].map(([x,y],i) =>
        <g key={x} transform={`translate(${x} ${y}) scale(${i % 3 === 1 ? 1 : .55})`}>
          <path className="book-glint" style={{ animationDelay: `-${i * 1.37}s` }} fill="#fffadc" d="M0-23Q1-1 15 0Q1 1 0 23Q-1 1-15 0Q-1-1 0-23" />
        </g>)}
      <g className="book-song" fill="#ffefae" stroke="#81400a" strokeWidth="1.5">
        {Array.from({ length: 10 }, (_, i) => <g key={i} style={{ animationDelay: `${i * .27}s` }}>
          <path d="M1780 155v-42l31-8v39a9 7-25 1 1-4-6v-23l-23 6v32a9 7-25 1 1-4 2" />
        </g>)}
      </g>
    </svg>
  </div>;
}
