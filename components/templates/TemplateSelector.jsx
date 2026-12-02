"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { PHOTO_LAYOUTS, DESIGN_VARIATIONS } from "@/lib/templates";
import { renderWeddingComposition } from "@/lib/canvasRenderer";
import { createSampleWeddingPhotoDataUrl } from "@/lib/imageUtils";

export default function TemplateSelector({
  selectedLayoutId,
  selectedVariationId,
  onSelectLayout,
  onSelectVariation,
  onContinueToCamera,
}) {
  const previewCanvasRef = useRef(null);
  const [samples, setSamples] = useState([]);

  useEffect(() => {
    setSamples([
      createSampleWeddingPhotoDataUrl(0, "Diyan & Sofi"),
      createSampleWeddingPhotoDataUrl(1, "Together"),
      createSampleWeddingPhotoDataUrl(2, "05.12.2026"),
    ]);
  }, []);

  const activeLayout =
    PHOTO_LAYOUTS.find((l) => l.id === selectedLayoutId) || PHOTO_LAYOUTS[0];

  useEffect(() => {
    if (!previewCanvasRef.current || samples.length === 0) return;
    renderWeddingComposition({
      canvas: previewCanvasRef.current,
      layoutId: selectedLayoutId,
      variationId: selectedVariationId,
      photos: samples.slice(0, activeLayout.photoCount),
    }).catch(() => {});
  }, [selectedLayoutId, selectedVariationId, samples, activeLayout.photoCount]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
          Step 02 & Step 03
        </p>
        <h1 className="font-editorial mt-2 text-3xl text-[#34302D] sm:text-4xl">
          Choose Layout & Wedding Design
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E8DED0] bg-[#F1EADF] p-4 sm:p-5">
            <div className="mx-auto aspect-[9/16] max-w-[300px] overflow-hidden rounded-xl border border-[#E8DED0] bg-[#F7F3ED] shadow-sm">
              <canvas
                ref={previewCanvasRef}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#756453]">
              Requires{" "}
              <strong className="text-[#34302D]">{activeLayout.photoCount}</strong>{" "}
              {activeLayout.photoCount === 1 ? "photograph" : "photographs"} · 1080 × 1920
            </p>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-editorial text-xl text-[#34302D]">
              1. Select Photo Layout
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {PHOTO_LAYOUTS.map((layout) => {
                const selected = layout.id === selectedLayoutId;
                return (
                  <button
                    key={layout.id}
                    type="button"
                    onClick={() => onSelectLayout(layout.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-[#34302D] bg-[#F1EADF] ring-1 ring-[#34302D]"
                        : "border-[#E8DED0] bg-[#FAF8F5] hover:border-[#B59A70]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#E8DED0] px-2.5 py-0.5 text-[11px] font-semibold text-[#34302D]">
                          {layout.photoCount}{" "}
                          {layout.photoCount === 1 ? "Photo" : "Photos"}
                        </span>
                        {selected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#34302D] text-[#F7F3ED]">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial mt-3 text-lg text-[#34302D]">
                        {layout.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#756453]">
                        {layout.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-editorial text-xl text-[#34302D]">
              2. Select Wedding Design Style
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DESIGN_VARIATIONS.map((variation) => {
                const selected = variation.id === selectedVariationId;
                return (
                  <button
                    key={variation.id}
                    type="button"
                    onClick={() => onSelectVariation(variation.id)}
                    className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-[#34302D] bg-[#F1EADF] ring-1 ring-[#34302D]"
                        : "border-[#E8DED0] bg-[#FAF8F5] hover:border-[#B59A70]"
                    }`}
                  >
                    <div>
                      <p className="font-medium text-sm text-[#34302D]">
                        {variation.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#756453]">
                        {variation.subtitle}
                      </p>
                    </div>
                    <div className="ml-3 flex items-center gap-1.5">
                      {variation.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="h-4 w-4 rounded-full border border-[#34302D]/20"
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onContinueToCamera}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#34302D] px-7 py-3.5 text-sm font-medium text-[#F7F3ED] transition hover:bg-[#756453] sm:w-auto"
            >
              <span>Open Camera ({activeLayout.photoCount} {activeLayout.photoCount === 1 ? "Photo" : "Photos"})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
