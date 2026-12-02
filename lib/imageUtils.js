export function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      reject(new Error("Missing image source"));
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = async () => {
      if (typeof img.decode === "function") {
        try {
          await img.decode();
        } catch {
          // Lanjut jika decode tidak didukung penuh pada format tertentu
        }
      }
      resolve(img);
    };
    img.onerror = (err) => reject(err || new Error("Failed to load image"));
    img.src = src;
  });
}

export function createSampleWeddingPhotoDataUrl(index = 0, label = "Diyan & Sofi") {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 900;
  const ctx = canvas.getContext("2d");

  const palettes = [
    ["#E8DED0", "#B59A70", "#756453"],
    ["#E6ECE3", "#6F826D", "#34302D"],
    ["#EADBC8", "#8C6A4A", "#34302D"],
  ];
  const [c1, c2, c3] = palettes[index % palettes.length];

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, c1);
  grad.addColorStop(0.55, "#F7F3ED");
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = c3;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  ctx.fillStyle = c3;
  ctx.font = "italic 38px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(label, canvas.width / 2, canvas.height / 2 - 12);

  ctx.font = "16px sans-serif";
  ctx.fillText(
    `Moment 0${index + 1} · 05.12.2026`,
    canvas.width / 2,
    canvas.height / 2 + 28
  );

  return canvas.toDataURL("image/jpeg", 0.9);
}

export function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(",");
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "image/png";
  const byteString = atob(parts[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i += 1) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mime });
}