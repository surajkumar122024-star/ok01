"use client";

import { useState } from "react";
import DocumentPhotoClient from "@/components/DocumentPhotoClient";
import { EXAM_PRESETS, EXAM_PRESETS_CHECKED } from "@/data/examPresets";

export default function ExamPhotoClient() {
  const [presetId, setPresetId] = useState(EXAM_PRESETS[0].id);
  const preset = EXAM_PRESETS.find((p) => p.id === presetId) ?? EXAM_PRESETS[0];

  const selector = (
    <div className="space-y-3">
      {(["IBPS", "SSC"] as const).map((group) => (
        <div key={group} className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {group === "IBPS" ? "IBPS (PO, Clerk, RRB)" : "SSC (CGL, CHSL)"}
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAM_PRESETS.filter((p) => p.group === group).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                aria-pressed={p.id === preset.id}
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  p.id === preset.id
                    ? "border-primary bg-primary/10 text-primary font-semibold"
                    : "border-muted-foreground/20 hover:border-primary/50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">
        Sizes last checked on {EXAM_PRESETS_CHECKED} against published summaries of the 2026 notices. Notices change
        every cycle, so confirm the numbers in your own exam notice (ibps.in or ssc.gov.in) before you upload.
      </p>
    </div>
  );

  return (
    <DocumentPhotoClient
      key={preset.id}
      toolTitle="Exam Photo, Signature & Thumb Resizer"
      toolDescription="Resize and compress your photo, signature, thumb impression or handwritten declaration to the pixel and KB limits used by IBPS and SSC forms. Everything runs in your browser."
      widthMM={0}
      heightMM={0}
      widthPx={preset.widthPx}
      heightPx={preset.heightPx}
      minSizeKB={preset.minKB}
      maxSizeKB={preset.maxKB}
      enforceSizeRange
      bgHint={preset.rule}
      fileNamePrefix={preset.fileNamePrefix}
      contentSlug="exam-photo"
      headerSlot={selector}
    />
  );
}
