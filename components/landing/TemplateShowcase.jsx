"use client";

import { useEffect, useRef, useState } from "react";
import { PHOTO_LAYOUTS, DESIGN_VARIATIONS } from "@/lib/templates";
import { renderWeddingComposition } from "@/lib/canvasRenderer";
import { createSampleWeddingPhotoDataUrl } from "@/lib/imageUtils";

function ShowcaseThumb({ layoutId, variationId, samples, onSelect }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let active = true;
    const layout = PHOTO_LAYOUTS.find((l) => l.id === layoutId) || PHOTO_LAYOUTS[0];
    const photos = samples.slice(0, layout.photoCount);

    if (canvasRef.current && photos.length > 0) {
      renderWeddingComposition({
        canvas: canvasRef.current,
        layoutId,
        variationId,
        photos,
      }).catch(() => {
        if (active) {
          // Safe fallback if canvas fails
        }
      });
    }

    return () => {
      active = false;
    };
  }, [layoutId, variationId, samples]);

  const layout = PHOTO_LAYOUTS.find((l) => l.id === layoutId) || PHOTO_LAYOUTS[0];
  const variation =
    DESIGN_VARIATIONS.find((v) => v.id === variationId) || DESIGN_VARIATIONS[0];

  return (
    <button
      type="button"
      onClick={() => onSelect(layoutId, variationId)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DED0] bg-[#F7F3ED] text-left transition hover:-translate-y-0.5 hover:border-[#B59A70]"
    >
      <div className="aspect-[9/16] w-full overflow-hidden bg-[#F1EADF]">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.01]"
        />
      </div>
      <div className="p-3.5">
        <p className="text-xs font-semibold text-[#34302D]">{variation.name}</p>
        <p className="mt-0.5 text-[11px] text-[#756453]">
          {layout.name} · {layout.photoCount} {layout.photoCount === 1 ? "Photo" : "Photos"}
        </p>
      </div>
    </button>
  );
}

export default function TemplateShowcase({ onChooseCombination }) {
  const [samples, setSamples] = useState([]);

  useEffect(() => {
    setSamples([
      createSampleWeddingPhotoDataUrl(0, "Diyan & Sofi"),
      createSampleWeddingPhotoDataUrl(1, "Celebration"),
      createSampleWeddingPhotoDataUrl(2, "05.12.2026"),
    ]);
  }, []);

  const featuredCards = [
    { layoutId: "single", variationId: "classic-ivory" },
    { layoutId: "two-grid", variationId: "champagne-romance" },
    { layoutId: "three-grid", variationId: "botanical-wedding" },
    { layoutId: "single", variationId: "minimal-editorial" },
    { layoutId: "two-grid", variationId: "vintage-film" },
  ];

  return (
    <section
      id="template-showcase"
      className="border-b border-[#E8DED0] bg-[#F1EADF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
              Template Previews · 15 Combinations
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-[#34302D] sm:text-4xl">
              Curated Wedding Compositions
            </h2>
          </div>
          <p className="text-xs text-[#756453]">
            Every template exports at 1080 × 1920 (9:16) with wedding branding included.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {featuredCards.map((card) => (
            <ShowcaseThumb
              key={`${card.layoutId}-${card.variationId}`}
              layoutId={card.layoutId}
              variationId={card.variationId}
              samples={samples}
              onSelect={onChooseCombination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
