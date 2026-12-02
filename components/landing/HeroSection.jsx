"use client";

import { WEDDING_BRANDING } from "@/lib/weddingConfig";

export default function HeroSection({ onCreatePhoto, onExploreTemplates }) {
  return (
    <section className="relative overflow-hidden border-b border-[#E8DED0] bg-[#F7F3ED] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="mx-auto mb-6 h-px w-20 bg-[#B59A70]" />

        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#756453]">
          {WEDDING_BRANDING.mainHeading}
        </p>

        <h1 className="font-serif-display mt-3 text-5xl font-semibold italic leading-[1.05] text-[#34302D] sm:text-7xl">
          {WEDDING_BRANDING.coupleNames}
        </h1>

        <p className="mt-4 text-base font-medium tracking-[0.2em] text-[#756453] sm:text-lg">
          {WEDDING_BRANDING.weddingDate}
        </p>

        <p className="mt-2 text-xs font-semibold tracking-[0.12em] text-[#B59A70] sm:text-sm">
          {WEDDING_BRANDING.hashtag}
        </p>

        <p className="font-editorial mx-auto mt-8 max-w-xl text-xl italic text-[#34302D] sm:text-2xl">
          Capture a moment. Keep it forever.
        </p>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#756453] sm:text-base">
          Celebrate with us and create your own wedding photo souvenir.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          {/* <button
            type="button"
            onClick={onCreatePhoto}
            className="w-full rounded-full bg-[#34302D] px-8 py-3.5 text-sm font-medium text-[#F7F3ED] shadow-sm transition hover:bg-[#756453] sm:w-auto"
          >
            Create Your Photo
          </button>

          <button
            type="button"
            onClick={onExploreTemplates}
            className="w-full rounded-full border border-[#B59A70] bg-[#F1EADF] px-8 py-3.5 text-sm font-medium text-[#34302D] transition hover:bg-[#E8DED0] sm:w-auto"
          >
            Explore Templates
          </button> */}
        </div>
      </div>
    </section>
  );
}
