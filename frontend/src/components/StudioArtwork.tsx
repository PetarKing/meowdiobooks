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

/** Gilt tooling for the local shelf. Export covers always come from the book. */
export function Manuscript({ edition }: { edition: number }) {
  return <svg className="manuscript" viewBox="0 0 84 100" fill="none" stroke="currentColor" aria-hidden="true">
    <g strokeWidth=".8">
      <path d="M3 50C3-4 81-4 81 50S3 104 3 50Zm4 0C7 0 77 0 77 50S7 100 7 50Z" />
      {Array.from({ length: 32 }, (_, i) =>
        <path key={i} d={i % 4 ? "M42 13v4" : "M42 13v7"} transform={`rotate(${i * 11.25} 42 50)`} />)}
      <path d="M15 13Q36 15 42 1q6 14 27 12M15 87q21-2 27 12 6-14 27-12" />
    </g>
    <g fill="currentColor" stroke="none">
      <path d="m42 1 4 6-4 6-4-6zm0 86 4 6-4 6-4-6zM0 50l5-4 5 4-5 4zm74 0 5-4 5 4-5 4z" />
      {edition === 0 && <path d="M51 25c-24 8-20 41 13 34C49 86 9 63 23 37q10-15 28-12Zm2 5 2 9 8 3-8 2-2 9-3-9-8-2 8-3Z" />}
      {edition === 1 && <path d="M42 21c0 11-13 16-13 27 0 19 26 19 26 0 0-11-13-16-13-27ZM28 41C12 28 11 63 36 63 25 57 23 51 20 40ZM56 41C72 28 73 63 48 63 59 57 61 51 64 40ZM41 64h2v15h-2Z" />}
      {edition === 2 && <path d="M43 20 24 56l19-4Zm3 9 15 27-15-4ZM19 59l24-4 22 4-9 10H30Zm6 13h34l-7 3H32Z" />}
    </g>
  </svg>;
}
