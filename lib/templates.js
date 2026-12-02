export const PHOTO_LAYOUTS = [
  {
    id: "single",
    name: "Single Photo",
    photoCount: 1,
    shortLabel: "1 Photo",
    description: "One generous portrait frame with editorial wedding typography.",
  },
  {
    id: "two-grid",
    name: "Two Photo Grid",
    photoCount: 2,
    shortLabel: "2 Photos",
    description: "Two stacked portrait frames with balanced spacing and captions.",
  },
  {
    id: "three-grid",
    name: "Three Photo Grid",
    photoCount: 3,
    shortLabel: "3 Photos",
    description: "Three vertical frames capturing a sequence of celebration moments.",
  },
];

export const DESIGN_VARIATIONS = [
  {
    id: "classic-ivory",
    name: "Classic Ivory",
    subtitle: "Timeless wedding invitation aesthetic",
    backgroundColor: "#F7F3ED",
    surfaceColor: "#EFE8DC",
    borderColor: "#B59A70",
    textPrimary: "#34302D",
    textSecondary: "#756453",
    accentColor: "#B59A70",
    headingFont: "Cormorant Garamond",
    bodyFont: "DM Sans",
    motif: "double-frame",
    swatches: ["#F7F3ED", "#34302D", "#B59A70"],
  },
  {
    id: "champagne-romance",
    name: "Champagne Romance",
    subtitle: "Champagne beige with muted gold accents",
    backgroundColor: "#E8DED0",
    surfaceColor: "#F4EDE3",
    borderColor: "#B59A70",
    textPrimary: "#34302D",
    textSecondary: "#756453",
    accentColor: "#B59A70",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
    motif: "champagne-rule",
    swatches: ["#E8DED0", "#B59A70", "#756453"],
  },
  {
    id: "botanical-wedding",
    name: "Botanical Wedding",
    subtitle: "Natural cream & sage botanical details",
    backgroundColor: "#F1EADF",
    surfaceColor: "#E6ECE3",
    borderColor: "#7D8F7B",
    textPrimary: "#2F382E",
    textSecondary: "#5E6E5C",
    accentColor: "#6F826D",
    headingFont: "Cormorant Garamond",
    bodyFont: "DM Sans",
    motif: "botanical-sprig",
    swatches: ["#F1EADF", "#6F826D", "#2F382E"],
  },
  {
    id: "minimal-editorial",
    name: "Minimal Editorial",
    subtitle: "Clean magazine spacing & refined alignment",
    backgroundColor: "#FAF8F5",
    surfaceColor: "#F1EADF",
    borderColor: "#34302D",
    textPrimary: "#34302D",
    textSecondary: "#756453",
    accentColor: "#34302D",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
    motif: "editorial-grid",
    swatches: ["#FAF8F5", "#34302D", "#B9AA98"],
  },
  {
    id: "vintage-film",
    name: "Vintage Film",
    subtitle: "Warm analog tones & nostalgic border",
    backgroundColor: "#EADBC8",
    surfaceColor: "#DFCCB5",
    borderColor: "#756453",
    textPrimary: "#2D241E",
    textSecondary: "#6E5847",
    accentColor: "#8C6A4A",
    headingFont: "Cormorant Garamond",
    bodyFont: "Playfair Display",
    motif: "film-frame",
    swatches: ["#EADBC8", "#8C6A4A", "#2D241E"],
  },
];

export const BACKGROUND_SWATCHES = [
  { label: "Warm Ivory", value: "#F7F3ED" },
  { label: "Cream", value: "#F1EADF" },
  { label: "Champagne Beige", value: "#E8DED0" },
  { label: "Sage Cream", value: "#E6ECE3" },
  { label: "Warm Sand", value: "#EADBC8" },
  { label: "Soft Charcoal", value: "#34302D" },
];

export function getLayoutById(layoutId) {
  return PHOTO_LAYOUTS.find((l) => l.id === layoutId) || PHOTO_LAYOUTS[0];
}

export function getVariationById(variationId) {
  return (
    DESIGN_VARIATIONS.find((v) => v.id === variationId) || DESIGN_VARIATIONS[0]
  );
}
