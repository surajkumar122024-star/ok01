# Round 2: exam-photo tool with IBPS / SSC presets

- src/data/examPresets.ts (new): presets IBPS photo 200x230 (20-50KB), signature 140x60 (10-20KB),
  left thumb 240x240 (20-50KB), handwritten declaration 800x400 (50-100KB); SSC CGL/CHSL signature
  (10-20KB, about 6x2 cm -> 472x157 px at 200 DPI). Checked 8 Dec 2026 against published summaries,
  NOT against the official PDFs. Verify before relying on them.
- src/app/tools/exam-photo/ExamPhotoClient.tsx: preset selector (IBPS / SSC).
- src/components/DocumentPhotoClient.tsx: optional pixel mode, KB-range mode (pads small JPEGs with
  comment data to reach the minimum), header slot. Other document-photo tools are unchanged.
- src/data/toolContent.ts: exam-photo text rewritten (removed the claim that SSC/Railways use 200x230).
- src/app/tools/exam-photo/page.tsx, src/app/tools/page.tsx, src/lib/related-tools.ts: titles/descriptions.
- src/app/blog/exam-photo-size-guide/page.tsx + src/app/blog/page.tsx: guide rewritten as an IBPS/SSC cheat sheet.

Tested: next build passes; padding algorithm tested offline (3.6KB JPEG -> 10.5KB, still opens).
Not tested: the canvas flow in a real browser. Try it after deploy.
