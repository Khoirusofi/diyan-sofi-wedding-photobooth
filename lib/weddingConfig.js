export const WEDDING_BRANDING = Object.freeze({
  appName: "DIYAN & SOFI — WEDDING PHOTO BOOTH",
  mainHeading: "THE WEDDING OF",
  coupleNames: "Diyan & Sofi",
  weddingDate: "05.12.2026",
  hashtag: "#SOhapPIneswithDIYAN",
  privacyNotice:
    "Your photographs stay yours. All photo processing happens directly in your browser. We do not upload or store your photographs on our servers.",
  completionHeadline: "Your memories are ready.",
  completionSubheadline: "Thank you for celebrating with Diyan & Sofi.",
});

export const PALETTE = Object.freeze({
  warmIvory: "#F7F3ED",
  cream: "#F1EADF",
  champagneBeige: "#E8DED0",
  mutedTaupe: "#B9AA98",
  softBrown: "#756453",
  charcoal: "#34302D",
  champagneGold: "#B59A70",
});

export const CANVAS_SPEC = Object.freeze({
  width: 1080,
  height: 1920,
  aspectRatioLabel: "9:16",
});

export function buildExportFilename(extension = "png", index = 1) {
  const safeExt = extension === "jpg" || extension === "jpeg" ? "jpg" : "png";
  const padded = String(index).padStart(2, "0");
  return `diyan-sofi-wedding-photobooth-${padded}.${safeExt}`;
}
