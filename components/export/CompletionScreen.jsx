"use client";

import { useState } from "react";
import { Download, Share2, PlusCircle, Info } from "lucide-react";
import { WEDDING_BRANDING, buildExportFilename } from "@/lib/weddingConfig";

export default function CompletionScreen({ exportedResult, onCreateAnother }) {
  const [shareNote, setShareNote] = useState("");

  const handleDownloadAgain = () => {
    if (!exportedResult?.dataUrl) return;
    const link = document.createElement("a");
    link.href = exportedResult.dataUrl;
    link.download =
      exportedResult.filename || buildExportFilename(exportedResult.format || "png", 1);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    setShareNote("");
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      exportedResult?.blob
    ) {
      try {
        const file = new File(
          [exportedResult.blob],
          exportedResult.filename || "diyan-sofi-wedding-photobooth-01.png",
          { type: exportedResult.blob.type || "image/png" }
        );

        const sharePayload = {
          title: `${WEDDING_BRANDING.coupleNames} — ${WEDDING_BRANDING.weddingDate}`,
          text: `${WEDDING_BRANDING.mainHeading} ${WEDDING_BRANDING.coupleNames} ${WEDDING_BRANDING.hashtag}`,
          files: [file],
        };

        if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
          await navigator.share(sharePayload);
          return;
        }
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    handleDownloadAgain();
    setShareNote(
      "Saved to your device. Open Instagram Stories, WhatsApp Status, or TikTok and select the downloaded photo from your gallery."
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
        Step 07 & Step 08 · Keepsake Ready
      </p>

      <h1 className="font-editorial mt-2 text-3xl text-[#34302D] sm:text-4xl">
        {WEDDING_BRANDING.completionHeadline}
      </h1>

      <p className="mt-2 text-sm text-[#756453] sm:text-base">
        {WEDDING_BRANDING.completionSubheadline}
      </p>

      <p className="mt-1 text-xs font-semibold tracking-wider text-[#B59A70]">
        {WEDDING_BRANDING.hashtag}
      </p>

      {exportedResult?.dataUrl && (
        <div className="mx-auto mt-7 aspect-[9/16] max-w-[290px] overflow-hidden rounded-2xl border border-[#E8DED0] bg-[#F1EADF] shadow-sm">
          <img
            src={exportedResult.dataUrl}
            alt="Exported wedding photo booth composition"
            className="h-full w-full object-contain"
          />
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleDownloadAgain}
          className="inline-flex items-center gap-2 rounded-full bg-[#34302D] px-6 py-3 text-sm font-medium text-[#F7F3ED] transition hover:bg-[#756453]"
        >
          <Download className="h-4 w-4 text-[#B59A70]" />
          <span>Download Again</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-full border border-[#B59A70] bg-[#F1EADF] px-6 py-3 text-sm font-medium text-[#34302D] transition hover:bg-[#E8DED0]"
        >
          <Share2 className="h-4 w-4" />
          <span>Share Photo</span>
        </button>

        <button
          type="button"
          onClick={onCreateAnother}
          className="inline-flex items-center gap-2 rounded-full border border-[#34302D] bg-[#F7F3ED] px-6 py-3 text-sm font-medium text-[#34302D] transition hover:bg-[#E8DED0]"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Create Another Photo</span>
        </button>
      </div>

      {shareNote && (
        <div className="mx-auto mt-6 flex max-w-lg items-start gap-2.5 rounded-xl border border-[#E8DED0] bg-[#F1EADF] p-4 text-left text-xs leading-relaxed text-[#756453]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B59A70]" />
          <span>{shareNote}</span>
        </div>
      )}
    </div>
  );
}
