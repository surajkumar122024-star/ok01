export interface ExamPreset {
  id: string;
  group: "IBPS" | "SSC";
  label: string;
  widthPx: number;
  heightPx: number;
  minKB: number;
  maxKB: number;
  fileNamePrefix: string;
  /** Short, practical rule shown with the preset. */
  rule: string;
}

// Last checked: 8 December 2026, against several published summaries of the
// IBPS (PO/Clerk/RRB) and SSC CGL/CHSL 2026 notices. Notices change every
// cycle, so the page tells users to confirm with their own exam notice.
export const EXAM_PRESETS_CHECKED = "8 December 2026";

export const EXAM_PRESETS: ExamPreset[] = [
  {
    id: "ibps-photo",
    group: "IBPS",
    label: "Photo",
    widthPx: 200,
    heightPx: 230,
    minKB: 20,
    maxKB: 50,
    fileNamePrefix: "ibps_photo",
    rule: "Use a recent colour, passport-style photo with the face clearly visible.",
  },
  {
    id: "ibps-signature",
    group: "IBPS",
    label: "Signature",
    widthPx: 140,
    heightPx: 60,
    minKB: 10,
    maxKB: 20,
    fileNamePrefix: "ibps_signature",
    rule: "Sign with a black ink pen on plain white paper. Do not sign in capital letters.",
  },
  {
    id: "ibps-thumb",
    group: "IBPS",
    label: "Left thumb",
    widthPx: 240,
    heightPx: 240,
    minKB: 20,
    maxKB: 50,
    fileNamePrefix: "ibps_left_thumb",
    rule: "Left thumb impression in blue or black ink on plain white paper.",
  },
  {
    id: "ibps-declaration",
    group: "IBPS",
    label: "Handwritten declaration",
    widthPx: 800,
    heightPx: 400,
    minKB: 50,
    maxKB: 100,
    fileNamePrefix: "ibps_declaration",
    rule: "Write the declaration in English with a black pen on white paper, not in capital letters, and keep the whole text inside the frame.",
  },
  {
    id: "ssc-signature",
    group: "SSC",
    label: "CGL / CHSL signature",
    // The SSC notice gives centimetres only (about 6.0 cm x 2.0 cm).
    // 6 x 2 cm at 200 DPI = 472 x 157 px.
    widthPx: 472,
    heightPx: 157,
    minKB: 10,
    maxKB: 20,
    fileNamePrefix: "ssc_signature",
    rule: "The SSC notice gives the size in centimetres (about 6.0 x 2.0 cm), so this preset uses 6 x 2 cm at 200 DPI. Sign in black ink on white paper; signatures written entirely in capital letters are not accepted. The photo is captured live in the SSC form, so you do not upload a photo file.",
  },
];
