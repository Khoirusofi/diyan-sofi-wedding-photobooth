"use client";

import { Camera, Sparkles } from "lucide-react";
import { WEDDING_BRANDING } from "@/lib/weddingConfig";

export default function Header({ onGoHome, onStartBooth, isEditing = false }) {
  return (
    <header
      className={`border-b border-[#E8DED0] bg-[#F7F3ED]/95 backdrop-blur-sm ${
        isEditing ? "relative z-0" : "relative z-20"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group text-left focus:outline-none"
        >
          <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
            {WEDDING_BRANDING.mainHeading}
          </span>
          <span className="font-serif-display text-xl font-semibold italic text-[#34302D] sm:text-2xl">
            {WEDDING_BRANDING.coupleNames}
          </span>
        </button>

        <div className="hidden items-center gap-6 text-xs text-[#756453] md:flex">
          <span>{WEDDING_BRANDING.weddingDate}</span>
          <span className="text-[#B9AA98]">•</span>
          <span className="font-medium text-[#34302D]">{WEDDING_BRANDING.hashtag}</span>
        </div>

        {/* <button
          type="button"
          onClick={onStartBooth}
          className="inline-flex items-center gap-2 rounded-full bg-[#34302D] px-4 py-2 text-xs font-medium text-[#F7F3ED] transition hover:bg-[#756453]"
        >
          <Camera className="h-3.5 w-3.5 text-[#B59A70]" />
          <span>Create Your Photo</span>
          <Sparkles className="hidden h-3 w-3 text-[#B59A70] sm:inline" />
        </button> */}
      </div>
    </header>
  );
}