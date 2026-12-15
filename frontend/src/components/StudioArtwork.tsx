import { identityHash } from "../workflow/speakerColor";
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

// Local jackets stay with the book across shelf reordering. Exports keep their own covers.
const jackets = [
  <>
    <path fill="#cf785a" d="M0 0h72v98H0z" />
    <path fill="#fee6bc" d="M8 98 72 8v22L26 98Zm27 0 37-54v19L48 98Z" />
  </>,
  <>
    <path fill="#303955" d="M0 0h72v98H0z" />
    <path fill="#fde0ab" d="M49 19c-31-10-44 37-9 40 14 1 24-11 24-23-18 17-34-7-15-17Z" />
    <path fill="#797ca4" d="M0 86 43 63l29 14v21H0Z" />
    <path fill="#c6a9ac" d="M0 78q34 9 72 3v17H0Z" />
  </>,
  <>
    <path fill="#cf9984" d="M0 0h72v98H0z" />
    <circle cx="57" cy="33" r="38" fill="#802f34" />
    <circle cx="20" cy="72" r="27" fill="#edcda7" />
    <path fill="#372f42" d="M46 69a38 38 0 0 1-25-24q22 1 25 24" />
  </>,
  <>
    <path fill="#335b70" d="M0 0h72v98H0z" />
    <path fill="#9ac8c7" d="M0 40 72 5v10L0 50Zm0 17 72-35v10L0 67Zm0 17 72-35v10L0 84Z" />
  </>,
  <>
    <path fill="#adc4a5" d="M0 0h72v98H0z" />
    <circle cx="47" cy="29" r="15" fill="#faeac1" />
    <path fill="#59806a" d="M0 78 72 43v55H0Z" />
    <path fill="#214642" d="M0 90q16-10 25-9C12 67 21 29 28 17c7 16 11 57 3 62l41-9v28H0Z" />
  </>,
  <>
    <path fill="#284c55" d="M0 0h72v98H0z" />
    <circle fill="#f3d9a8" cx="44" cy="31" r="16" />
    <path fill="#80aba4" d="M0 43q22-10 43 2t29-7v60H0Z" />
    <path fill="#447779" d="M0 70q36-29 72-20v48H0Z" />
    <path fill="#173541" d="M0 54q17 2 32 14t40 4v26H0Z" />
  </>,
  <>
    <path fill="#dbb89c" d="M0 0h72v98H0z" />
    <path fill="#b35132" d="M0 28h72v42H0z" />
    <circle cx="38" cy="49" r="14" fill="#f3dda6" />
  </>,
  <>
    <path fill="#edc378" d="M0 0h72v98H0z" />
    <circle fill="#c45a36" cx="24" cy="32" r="14" />
    <path fill="#ffefc2" d="M40 11 15 64h25Zm4 15v38h17Z" />
    <path fill="#254851" d="M0 70h72v28H0z" />
    <path fill="#ecbb6a" d="M19 74h41l-6 4H26Zm8 9h20l-7 2Z" />
  </>,
  <>
    <path fill="#a54537" d="M0 0h72v98H0z" />
    <path fill="#f9d1a2" d="M16 98V42a22 22 0 0 1 44 0v56Z" />
    <path fill="#d2693e" d="M16 98V50a16 16 0 0 1 32 0v48Z" />
    <path fill="#722e35" d="M16 98V63a9 9 0 0 1 18 0v35Z" />
  </>,
  <>
    <path fill="#2c5460" d="M0 0h72v98H0z" />
    <path fill="#c4d7d0" d="m0 65 24-42 14 21 17-11 17 32v33H0Z" />
    <path fill="#58918b" d="m0 82 44-37 28 22v31H0Z" />
  </>,
];

export function Manuscript({ bookId }: { bookId: string }) {
  return <svg className="manuscript" viewBox="0 0 72 98" aria-hidden="true">
    {jackets[identityHash(bookId) % jackets.length]}
    <path d="M0 0h5v98H0z" opacity=".17" />
    <path d="M6 0h1v98H6z" fill="#fff" opacity=".34" />
  </svg>;
}
