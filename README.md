# DIYAN & SOFI — WEDDING PHOTO BOOTH

A browser-based wedding photo booth web application for **Diyan & Sofi** (`05.12.2026`, `#SOhapPIneswithDIYAN`) built with Next.js App Router, React, Tailwind CSS, and HTML5 Canvas (`1080 × 1920`, `9:16`).

## Technology Stack

- **Framework:** Next.js (App Router, JavaScript JSX)
- **Styling:** Tailwind CSS v3 + PostCSS + `next/font/google` (`Cormorant Garamond`, `Playfair Display`, `DM Sans`)
- **Icons:** `lucide-react`
- **Imaging & Capture:** HTML5 Canvas API, `navigator.mediaDevices.getUserMedia()`, `canvas.toBlob()`, Web Share API

## Installation & Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

## Vercel Deployment

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project into Vercel (Free plan compatible—no database or paid services required).
3. Deploy using default Next.js build settings (`npm run build`).

## Camera Requirements

- Requires a secure **HTTPS** context (or `localhost` during local development) for `navigator.mediaDevices.getUserMedia()`.
- Guests can also choose or upload an image file if camera permission is denied or unavailable.

## Privacy Architecture

All photograph capture, filtering, adjustments, and `1080 × 1920` Canvas composition happen locally in the guest's browser. Photographs are not uploaded to or stored on a server.
