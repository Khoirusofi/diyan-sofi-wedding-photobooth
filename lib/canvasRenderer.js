import { CANVAS_SPEC, WEDDING_BRANDING } from "./weddingConfig";
import { getVariationById, getLayoutById } from "./templates";
import { buildCombinedFilterString, getFilterById } from "./filters";
import { loadImageElement } from "./imageUtils";

export async function renderWeddingComposition({
  canvas,
  layoutId = "single",
  variationId = "classic-ivory",
  photos = [],
  photoTransforms = [],
  filterId = "original",
  adjustments = { brightness: 100, contrast: 100, saturation: 100, warmth: 0 },
  composition = {},
}) {
  if (!canvas) {
    throw new Error("Target canvas element is required");
  }

  let coupleFontFamily = '"Cormorant Garamond", Georgia, serif';

  if (typeof document !== "undefined") {
    const sampleEl = document.querySelector(".font-serif-display");
    if (sampleEl) {
      const computedFont = window.getComputedStyle(sampleEl).fontFamily;
      if (computedFont) {
        coupleFontFamily = computedFont;
      }
    }

    if (document.fonts) {
      try {
        await Promise.all([
          document.fonts.load(`italic 500 84px ${coupleFontFamily}`),
          document.fonts.load(`italic 600 84px ${coupleFontFamily}`),
          document.fonts.ready,
        ]);
      } catch {
        // Continue with fallback fonts if font loading promise rejects
      }
    }
  }

  const width = CANVAS_SPEC.width;
  const height = CANVAS_SPEC.height;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D rendering context");
  }

  const layout = getLayoutById(layoutId);
  const variation = getVariationById(variationId);
  const preset = getFilterById(filterId);

  const bgColor = composition.backgroundColor || variation.backgroundColor;
  const borderThickness =
    typeof composition.borderThickness === "number" ? composition.borderThickness : 4;
  const gridSpacing =
    typeof composition.gridSpacing === "number" ? composition.gridSpacing : 24;
  const photoOffsetY =
    typeof composition.photoOffsetY === "number" ? composition.photoOffsetY : 0;

  ctx.save();
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  drawTemplateDecorations(ctx, width, height, variation, borderThickness);

  const headerTop = 92;
  ctx.textAlign = "center";
  ctx.fillStyle = variation.textSecondary;
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.fillText(WEDDING_BRANDING.mainHeading, width / 2, headerTop);

  ctx.fillStyle = variation.textPrimary;
  ctx.font = `italic 500 84px ${coupleFontFamily}`;
  ctx.fillText(WEDDING_BRANDING.coupleNames, width / 2, headerTop + 82);

  ctx.strokeStyle = variation.accentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 72, headerTop + 108);
  ctx.lineTo(width / 2 + 72, headerTop + 108);
  ctx.stroke();

  const footerHeight = 195;
  const photoAreaTop = headerTop + 136;
  const photoAreaBottom = height - footerHeight;
  const photoAreaHeight = photoAreaBottom - photoAreaTop;
  const sideMargin = 84;
  const slotWidth = width - sideMargin * 2;

  const count = layout.photoCount;
  const totalGap = gridSpacing * Math.max(0, count - 1);
  const slotHeight = (photoAreaHeight - totalGap) / count;

  const loadedImages = await Promise.all(
    Array.from({ length: count }, async (_, idx) => {
      const src = photos[idx];
      if (!src) return null;
      try {
        return await loadImageElement(src);
      } catch {
        return null;
      }
    })
  );

  const combinedFilter = buildCombinedFilterString(filterId, adjustments);

  for (let i = 0; i < count; i += 1) {
    const slotX = sideMargin;
    const slotY = photoAreaTop + i * (slotHeight + gridSpacing);

    drawPhotoSlot({
      ctx,
      img: loadedImages[i],
      x: slotX,
      y: slotY,
      w: slotWidth,
      h: slotHeight,
      borderThickness,
      variation,
      filterString: combinedFilter,
      tintColor: preset.tintColor,
      tintAlpha: preset.tintAlpha,
      transform: photoTransforms[i] || { zoom: 1, panX: 0, panY: 0 },
      globalOffsetY: photoOffsetY,
      slotIndex: i,
    });
  }

  const footerCenterY = photoAreaBottom + 64;
  ctx.textAlign = "center";
  ctx.fillStyle = variation.textPrimary;
  ctx.font = `600 34px "${variation.headingFont}", Georgia, serif`;
  ctx.fillText(WEDDING_BRANDING.weddingDate, width / 2, footerCenterY);

  ctx.fillStyle = variation.textSecondary;
  ctx.font = '500 24px "DM Sans", sans-serif';
  ctx.fillText(WEDDING_BRANDING.hashtag, width / 2, footerCenterY + 46);

  ctx.restore();
}

function drawTemplateDecorations(ctx, width, height, variation, borderThickness) {
  const outerInset = 36;
  ctx.save();

  if (variation.motif === "double-frame") {
    ctx.strokeStyle = variation.borderColor;
    ctx.lineWidth = Math.max(1.5, Math.min(8, borderThickness * 0.5));
    ctx.strokeRect(
      outerInset,
      outerInset,
      width - outerInset * 2,
      height - outerInset * 2
    );
    ctx.lineWidth = 1;
    ctx.strokeRect(
      outerInset + 12,
      outerInset + 12,
      width - (outerInset + 12) * 2,
      height - (outerInset + 12) * 2
    );
  } else if (variation.motif === "champagne-rule") {
    ctx.strokeStyle = variation.accentColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(
      outerInset + 8,
      outerInset + 8,
      width - (outerInset + 8) * 2,
      height - (outerInset + 8) * 2
    );
  } else if (variation.motif === "botanical-sprig") {
    drawBotanicalCorner(ctx, 64, 64, 1, 1, variation.accentColor);
    drawBotanicalCorner(ctx, width - 64, height - 64, -1, -1, variation.accentColor);
  } else if (variation.motif === "film-frame") {
    ctx.strokeStyle = variation.borderColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, width - 56, height - 56);
  }

  ctx.restore();
}

function drawBotanicalCorner(ctx, x, y, sx, sy, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(38, 8, 68, 42);
  ctx.stroke();

  for (let i = 1; i <= 3; i += 1) {
    const lx = i * 18;
    const ly = i * 10;
    ctx.beginPath();
    ctx.ellipse(lx + 6, ly - 4, 10, 4.5, -0.4, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawPhotoSlot({
  ctx,
  img,
  x,
  y,
  w,
  h,
  borderThickness,
  variation,
  filterString,
  tintColor,
  tintAlpha,
  transform,
  globalOffsetY,
  slotIndex,
}) {
  ctx.save();

  ctx.fillStyle = variation.surfaceColor;
  ctx.fillRect(x, y, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  if (img) {
    const imgRatio = img.width / img.height;
    const slotRatio = w / h;
    const zoom = Math.max(0.5, Math.min(3, transform.zoom || 1));

    let drawW;
    let drawH;
    if (imgRatio > slotRatio) {
      drawH = h * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = w * zoom;
      drawH = drawW / imgRatio;
    }

    const panX = (transform.panX || 0) * (w * 0.35);
    const panY = ((transform.panY || 0) + (globalOffsetY || 0) * 0.25) * (h * 0.35);

    const drawX = x + (w - drawW) / 2 + panX;
    const drawY = y + (h - drawH) / 2 + panY;

    ctx.filter = filterString || "none";
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.filter = "none";

    if (tintColor && tintAlpha > 0) {
      ctx.globalAlpha = tintAlpha;
      ctx.fillStyle = tintColor;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
    }
  } else {
    ctx.fillStyle = variation.textSecondary;
    ctx.font = '500 22px "DM Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`Photo Frame ${slotIndex + 1}`, x + w / 2, y + h / 2);
  }

  ctx.restore();

  if (borderThickness > 0) {
    ctx.strokeStyle = variation.borderColor;
    ctx.lineWidth = Math.max(1, Math.min(16, borderThickness));
    ctx.strokeRect(x, y, w, h);
  }

  ctx.restore();
}

export function exportCanvasToBlob(canvas, format = "png", quality = 0.94) {
  return new Promise((resolve, reject) => {
    if (!canvas || typeof canvas.toBlob !== "function") {
      reject(new Error("Canvas toBlob is not supported"));
      return;
    }
    const mimeType = format === "jpg" || format === "jpeg" ? "image/jpeg" : "image/png";
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to generate image blob"));
          return;
        }
        resolve(blob);
      },
      mimeType,
      mimeType === "image/jpeg" ? quality : undefined
    );
  });
}