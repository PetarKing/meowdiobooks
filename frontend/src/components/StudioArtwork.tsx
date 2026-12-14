import type { WizardStep } from "../workflow/navigation";

// Each glyph shares the same stroke and optical size. Text remains the label.
const glyphs = {
  import: "M3 9v11h18V9M12 15V2m-5 5 5-5 5 5M7 17h1m8 0h1",
  extract: "M3 7V3h4m10 0h4v4M3 17v4h4m10 0h4v-4M7 8h10M7 12h10M7 16h6",
  dialogue: "M3 3h13v11H8l-5 4ZM7 7h5M7 10h3m9-3h2v14l-5-4h-5",
  review: "M10 4H4v16h16v-6M8 16l1-4L19 2l3 3-10 10ZM17 4l3 3",
  cast: "M7 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm-6 8a6 6 0 0 1 12 0m1-15a4 4 0 1 1 0 7m2 3a6 6 0 0 1 6 5",
  generate: "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6",
  export: "M5 3h13v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 16q0-2 2-2h13M8 3v14m5-9h9m-3-3 3 3-3 3",
} satisfies Record<WizardStep | "import", string>;

export function StudioGlyph({ name }: { name: keyof typeof glyphs }) {
  return <svg className="studio-glyph" width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={glyphs[name]} />
  </svg>;
}

export function Ribbon() {
  return <svg className="studio-ribbon" width="56" height="24" viewBox="0 0 56 24" aria-hidden="true">
    <path fill="currentColor" d="M1 2h13v20l-6.5-5L1 22Z" />
    <path fill="none" stroke="var(--action-ink)" strokeWidth="1.5" d="M4 10h2l1.5-4L9 12l1-2h4" />
    <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      d="M14 10h6l2-4 3 9 3-13 3 17 3-13 3 8 2-4h14" />
  </svg>;
}

/** A clothbound placeholder for unfinished books. Never written into an export. */
export function Manuscript() {
  return <svg className="manuscript" viewBox="0 0 72 96" width="72" height="96" aria-hidden="true">
    <rect x="1" y="1" width="70" height="94" rx="4" fill="currentColor" />
    <path d="M9 1v94" stroke="#000" opacity=".22" strokeWidth="3" />
    <g fill="none" stroke="#f8dda0" strokeWidth="1.2">
      <path d="M2 11h6m-6 4h6M2 82h6m-6 4h6M16 8h48v80H16Z" opacity=".76" />
      <path d="M16 16q8 0 8-8m32 0q0 8 8 8M16 80q8 0 8 8m32 0q0-8 8-8" />
      <ellipse cx="40" cy="48" rx="18" ry="22" />
      <path d="M25 48h6l2-4 3 9 4-16 3 21 3-14 3 4h6" strokeLinejoin="round" strokeWidth="1.8" />
    </g>
    <path fill="#f8dda0" d="m40 15 1.5 4.5L46 21l-4.5 1.5L40 27l-1.5-4.5L34 21l4.5-1.5ZM32 78h16v1H32z" />
  </svg>;
}
