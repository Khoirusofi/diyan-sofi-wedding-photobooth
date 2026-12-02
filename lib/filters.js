export const PHOTO_FILTERS = [
  {
    id: "original",
    name: "Original",
    cssFilter: "none",
    canvasFilter: "none",
    tintColor: null,
    tintAlpha: 0,
  },
  {
    id: "natural",
    name: "Natural",
    cssFilter: "contrast(1.03) saturate(1.06) brightness(1.02)",
    canvasFilter: "contrast(1.03) saturate(1.06) brightness(1.02)",
    tintColor: "#F7F3ED",
    tintAlpha: 0.04,
  },
  {
    id: "vintage",
    name: "Vintage",
    cssFilter: "sepia(0.32) contrast(0.95) brightness(1.02) saturate(0.88)",
    canvasFilter: "sepia(0.32) contrast(0.95) brightness(1.02) saturate(0.88)",
    tintColor: "#B59A70",
    tintAlpha: 0.08,
  },
  {
    id: "warm",
    name: "Warm",
    cssFilter: "sepia(0.18) saturate(1.18) brightness(1.04)",
    canvasFilter: "sepia(0.18) saturate(1.18) brightness(1.04)",
    tintColor: "#E8C396",
    tintAlpha: 0.08,
  },
  {
    id: "cool",
    name: "Cool",
    cssFilter: "hue-rotate(12deg) saturate(0.92) brightness(1.02) contrast(1.03)",
    canvasFilter: "hue-rotate(12deg) saturate(0.92) brightness(1.02) contrast(1.03)",
    tintColor: "#BFD4E6",
    tintAlpha: 0.07,
  },
  {
    id: "retro",
    name: "Retro",
    cssFilter: "sepia(0.42) contrast(1.08) brightness(0.97) saturate(1.12)",
    canvasFilter: "sepia(0.42) contrast(1.08) brightness(0.97) saturate(1.12)",
    tintColor: "#C78D5B",
    tintAlpha: 0.09,
  },
  {
    id: "bw",
    name: "Black & White",
    cssFilter: "grayscale(1) contrast(1.12) brightness(1.02)",
    canvasFilter: "grayscale(1) contrast(1.12) brightness(1.02)",
    tintColor: null,
    tintAlpha: 0,
  },
  {
    id: "soft",
    name: "Soft",
    cssFilter: "contrast(0.92) brightness(1.06) saturate(0.95)",
    canvasFilter: "contrast(0.92) brightness(1.06) saturate(0.95)",
    tintColor: "#F7F3ED",
    tintAlpha: 0.1,
  },
  {
    id: "film",
    name: "Film",
    cssFilter: "sepia(0.22) contrast(1.05) brightness(0.99) saturate(0.94)",
    canvasFilter: "sepia(0.22) contrast(1.05) brightness(0.99) saturate(0.94)",
    tintColor: "#756453",
    tintAlpha: 0.06,
  },
  {
    id: "bright",
    name: "Bright",
    cssFilter: "brightness(1.12) contrast(0.98) saturate(1.08)",
    canvasFilter: "brightness(1.12) contrast(0.98) saturate(1.08)",
    tintColor: "#FFFDF9",
    tintAlpha: 0.05,
  },
];

export function getFilterById(filterId) {
  return PHOTO_FILTERS.find((f) => f.id === filterId) || PHOTO_FILTERS[0];
}

export function buildCombinedFilterString(filterId, adjustments = {}) {
  const preset = getFilterById(filterId);
  const brightness = (adjustments.brightness ?? 100) / 100;
  const contrast = (adjustments.contrast ?? 100) / 100;
  const saturation = (adjustments.saturation ?? 100) / 100;
  const warmth = adjustments.warmth ?? 0;

  const parts = [];
  if (preset.canvasFilter && preset.canvasFilter !== "none") {
    parts.push(preset.canvasFilter);
  }

  parts.push(`brightness(${brightness.toFixed(3)})`);
  parts.push(`contrast(${contrast.toFixed(3)})`);
  parts.push(`saturate(${saturation.toFixed(3)})`);

  if (warmth > 0) {
    parts.push(`sepia(${(warmth / 100).toFixed(3)})`);
  } else if (warmth < 0) {
    parts.push(`hue-rotate(${(warmth * 0.6).toFixed(1)}deg)`);
  }

  return parts.join(" ");
}
