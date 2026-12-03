"use client";

import { useState, useEffect, useRef } from "react";
import { Download, Share2, ZoomIn, ZoomOut, RotateCcw, Camera } from "lucide-react";
import {
  PHOTO_LAYOUTS,
  DESIGN_VARIATIONS,
  BACKGROUND_SWATCHES,
} from "@/lib/templates";
import { PHOTO_FILTERS } from "@/lib/filters";
import { renderWeddingComposition, exportCanvasToBlob } from "@/lib/canvasRenderer";
import { buildExportFilename } from "@/lib/weddingConfig";

export default function PhotoEditor({
  layoutId,
  variationId,
  photos,
  onChangeLayout,
  onChangeVariation,
  onUpdatePhotos,
  onRetakePhotos,
}) {
  const canvasRef = useRef(null);
  const [activeTab, setActiveTab] = useState("filters");
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [filterId, setFilterId] = useState("original");

  const [adjustments, setAdjustments] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    warmth: 0,
  });

  const [photoTransforms, setPhotoTransforms] = useState([
    { zoom: 1, panX: 0, panY: 0 },
    { zoom: 1, panX: 0, panY: 0 },
    { zoom: 1, panX: 0, panY: 0 },
  ]);

  const [composition, setComposition] = useState({
    backgroundColor: "",
    borderThickness: 4,
    gridSpacing: 24,
    photoOffsetY: 0,
  });

  const [exportFormat, setExportFormat] = useState("png");
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [exportError, setExportError] = useState("");

  useEffect(() => {
    setComposition((prev) => ({ ...prev, backgroundColor: "" }));
  }, [variationId]);

  useEffect(() => {
    let cancelled = false;

    async function drawPreview() {
      if (!canvasRef.current) return;
      try {
        await renderWeddingComposition({
          canvas: canvasRef.current,
          layoutId,
          variationId,
          photos,
          photoTransforms,
          filterId,
          adjustments,
          composition,
        });
      } catch {
        // Ignore cancelled renders during fast state updates
      }
    }

    if (!cancelled) {
      drawPreview();
    }

    return () => {
      cancelled = true;
    };
  }, [
    layoutId,
    variationId,
    photos,
    photoTransforms,
    filterId,
    adjustments,
    composition,
  ]);

  const updateTransform = (patch) => {
    setPhotoTransforms((prev) => {
      const next = [...prev];
      const current = next[selectedSlot] || { zoom: 1, panX: 0, panY: 0 };
      next[selectedSlot] = { ...current, ...patch };
      return next;
    });
  };

  const resetTransform = () => {
    updateTransform({ zoom: 1, panX: 0, panY: 0 });
    setComposition((prev) => ({ ...prev, photoOffsetY: 0 }));
  };

  const handleReplacePhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const next = [...photos];
      next[selectedSlot] = reader.result;
      onUpdatePhotos(next);
    };
    reader.readAsDataURL(file);
  };

  const buildRenderedAsset = async () => {
    await renderWeddingComposition({
      canvas: canvasRef.current,
      layoutId,
      variationId,
      photos,
      photoTransforms,
      filterId,
      adjustments,
      composition,
    });

    const blob = await exportCanvasToBlob(canvasRef.current, exportFormat, 0.94);
    const filename = buildExportFilename(exportFormat, 1);

    return { blob, filename };
  };

  const triggerDownload = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleExport = async () => {
    if (!canvasRef.current || isExporting || isSharing) return;
    setIsExporting(true);
    setExportError("");
    setStatusMessage("");

    try {
      const { blob, filename } = await buildRenderedAsset();
      triggerDownload(blob, filename);
      setStatusMessage(`Downloaded ${filename}`);
    } catch {
      setExportError("Could not export the image. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    if (!canvasRef.current || isExporting || isSharing) return;
    setIsSharing(true);
    setExportError("");
    setStatusMessage("");

    try {
      const { blob, filename } = await buildRenderedAsset();
      const mimeType = exportFormat === "jpg" ? "image/jpeg" : "image/png";
      const file = new File([blob], filename, { type: mimeType });

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        (!navigator.canShare || navigator.canShare({ files: [file] }))
      ) {
        await navigator.share({
          files: [file],
          title: filename,
        });
        setStatusMessage("Shared successfully.");
      } else {
        triggerDownload(blob, filename);
        setStatusMessage(
          `Direct share is unavailable here; downloaded ${filename} instead.`
        );
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        setExportError("Could not share the image. Please try Download instead.");
      }
    } finally {
      setIsSharing(false);
    }
  };

  const activeTransform = photoTransforms[selectedSlot] || {
    zoom: 1,
    panX: 0,
    panY: 0,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
            Photo Editor (1080 × 1920)
          </p>
          <h1 className="font-editorial mt-1 text-2xl text-[#34302D] sm:text-3xl">
            Customize Your Composition
          </h1>
        </div>

        <button
          type="button"
          onClick={onRetakePhotos}
          className="inline-flex items-center gap-2 rounded-full border border-[#34302D] px-4 py-2 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
        >
          <Camera className="h-3.5 w-3.5" />
          <span>Retake Photos</span>
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E8DED0] bg-[#F1EADF] p-4">
            <div className="mx-auto aspect-[9/16] max-w-[320px] overflow-hidden rounded-xl border border-[#E8DED0] bg-[#F7F3ED] shadow-sm">
              <canvas
                ref={canvasRef}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[#E8DED0] bg-[#FAF8F5] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-lg text-[#34302D]">
                Photo Framing & Position
              </h2>
              <div className="flex items-center gap-2">
                {photos.map((src, idx) =>
                  src ? (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSlot(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        selectedSlot === idx
                          ? "bg-[#34302D] text-[#F7F3ED]"
                          : "bg-[#E8DED0] text-[#34302D]"
                      }`}
                    >
                      Photo {idx + 1}
                    </button>
                  ) : null
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updateTransform({
                    zoom: Math.min(2.5, +(activeTransform.zoom + 0.15).toFixed(2)),
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-[#F1EADF] px-3.5 py-1.5 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Zoom In</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateTransform({
                    zoom: Math.max(0.75, +(activeTransform.zoom - 0.15).toFixed(2)),
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-[#F1EADF] px-3.5 py-1.5 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
              >
                <ZoomOut className="h-3.5 w-3.5" />
                <span>Zoom Out</span>
              </button>
              <button
                type="button"
                onClick={resetTransform}
                className="inline-flex items-center gap-1 rounded-full bg-[#F1EADF] px-3.5 py-1.5 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#B59A70] bg-[#F7F3ED] px-3.5 py-1.5 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]">
                <span>Replace Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleReplacePhoto}
                  className="hidden"
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-xs text-[#756453]">
                Horizontal Position ({activeTransform.panX.toFixed(2)})
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.05"
                  value={activeTransform.panX}
                  onChange={(e) =>
                    updateTransform({ panX: parseFloat(e.target.value) })
                  }
                  className="mt-1.5 w-full accent-[#34302D]"
                />
              </label>
              <label className="block text-xs text-[#756453]">
                Vertical Position ({activeTransform.panY.toFixed(2)})
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.05"
                  value={activeTransform.panY}
                  onChange={(e) =>
                    updateTransform({ panY: parseFloat(e.target.value) })
                  }
                  className="mt-1.5 w-full accent-[#34302D]"
                />
              </label>
            </div>
          </div>

          <div className="flex gap-2 border-b border-[#E8DED0] pb-3">
            {[
              { id: "filters", label: "Filters" },
              { id: "adjust", label: "Adjustments" },
              { id: "compose", label: "Composition & Style" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  activeTab === tab.id
                    ? "bg-[#34302D] text-[#F7F3ED]"
                    : "bg-[#F1EADF] text-[#34302D] hover:bg-[#E8DED0]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "filters" && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {PHOTO_FILTERS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setFilterId(preset.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                    filterId === preset.id
                      ? "border-[#34302D] bg-[#34302D] text-[#F7F3ED]"
                      : "border-[#E8DED0] bg-[#FAF8F5] text-[#34302D] hover:border-[#B59A70]"
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          )}

          {activeTab === "adjust" && (
            <div className="grid gap-4 rounded-2xl border border-[#E8DED0] bg-[#FAF8F5] p-5 sm:grid-cols-2">
              {[
                { key: "brightness", label: "Brightness", min: 70, max: 130, step: 1 },
                { key: "contrast", label: "Contrast", min: 70, max: 135, step: 1 },
                { key: "saturation", label: "Saturation", min: 50, max: 150, step: 1 },
                { key: "warmth", label: "Warmth", min: -30, max: 30, step: 1 },
              ].map((ctrl) => (
                <label key={ctrl.key} className="block text-xs text-[#756453]">
                  {ctrl.label}:{" "}
                  <span className="font-semibold text-[#34302D]">
                    {adjustments[ctrl.key]}
                  </span>
                  <input
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={ctrl.step}
                    value={adjustments[ctrl.key]}
                    onChange={(e) =>
                      setAdjustments((prev) => ({
                        ...prev,
                        [ctrl.key]: parseFloat(e.target.value),
                      }))
                    }
                    className="mt-1.5 w-full accent-[#34302D]"
                  />
                </label>
              ))}
            </div>
          )}

          {activeTab === "compose" && (
            <div className="space-y-5 rounded-2xl border border-[#E8DED0] bg-[#FAF8F5] p-5">
              <div>
                <p className="text-xs font-medium text-[#34302D]">
                  Design Variation
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DESIGN_VARIATIONS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onChangeVariation(v.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                        variationId === v.id
                          ? "bg-[#34302D] text-[#F7F3ED]"
                          : "bg-[#F1EADF] text-[#34302D]"
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* <div>
                <p className="text-xs font-medium text-[#34302D]">Layout</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PHOTO_LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onChangeLayout(l.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                        layoutId === l.id
                          ? "bg-[#34302D] text-[#F7F3ED]"
                          : "bg-[#F1EADF] text-[#34302D]"
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div> */}

              <div>
                <p className="text-xs font-medium text-[#34302D]">
                  Background Color
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  {BACKGROUND_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.value}
                      type="button"
                      title={swatch.label}
                      onClick={() =>
                        setComposition((prev) => ({
                          ...prev,
                          backgroundColor: swatch.value,
                        }))
                      }
                      style={{ backgroundColor: swatch.value }}
                      className={`h-7 w-7 rounded-full border ${
                        composition.backgroundColor === swatch.value
                          ? "border-[#34302D] ring-2 ring-[#34302D]"
                          : "border-[#34302D]/25"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs text-[#756453]">
                  Border Thickness ({composition.borderThickness}px)
                  <input
                    type="range"
                    min="0"
                    max="14"
                    step="1"
                    value={composition.borderThickness}
                    onChange={(e) =>
                      setComposition((prev) => ({
                        ...prev,
                        borderThickness: parseInt(e.target.value, 10),
                      }))
                    }
                    className="mt-1.5 w-full accent-[#34302D]"
                  />
                </label>

                <label className="block text-xs text-[#756453]">
                  Grid Spacing ({composition.gridSpacing}px)
                  <input
                    type="range"
                    min="8"
                    max="48"
                    step="2"
                    value={composition.gridSpacing}
                    onChange={(e) =>
                      setComposition((prev) => ({
                        ...prev,
                        gridSpacing: parseInt(e.target.value, 10),
                      }))
                    }
                    className="mt-1.5 w-full accent-[#34302D]"
                  />
                </label>
              </div>
            </div>
          )}

          <div className="space-y-2.5 rounded-2xl border border-[#E8DED0] bg-[#F1EADF] p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#34302D]">Format:</span>
                {["png", "jpg"].map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setExportFormat(fmt)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase ${
                      exportFormat === fmt
                        ? "bg-[#34302D] text-[#F7F3ED]"
                        : "bg-[#F7F3ED] text-[#34302D]"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  disabled={isExporting || isSharing}
                  className="inline-flex items-center gap-2 rounded-full border border-[#34302D] bg-[#F7F3ED] px-5 py-3 text-sm font-medium text-[#34302D] transition hover:bg-[#E8DED0] disabled:opacity-50"
                >
                  <Share2 className="h-4 w-4 text-[#756453]" />
                  <span>{isSharing ? "Sharing…" : "Share"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExport}
                  disabled={isExporting || isSharing}
                  className="inline-flex items-center gap-2 rounded-full bg-[#34302D] px-6 py-3 text-sm font-medium text-[#F7F3ED] transition hover:bg-[#756453] disabled:opacity-50"
                >
                  <Download className="h-4 w-4 text-[#B59A70]" />
                  <span>
                    {isExporting
                      ? "Exporting…"
                      : `Download ${exportFormat.toUpperCase()}`}
                  </span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <p className="text-xs font-medium text-[#34302D]">{statusMessage}</p>
            )}
            {exportError && (
              <p className="text-xs font-medium text-[#756453]">{exportError}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}