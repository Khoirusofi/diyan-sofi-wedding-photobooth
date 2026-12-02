import { WEDDING_BRANDING } from "@/lib/weddingConfig";

export default function Footer() {
  return (
    <footer className="border-t border-[#E8DED0] bg-[#F1EADF] py-12 text-center">
      <div className="mx-auto max-w-4xl px-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
          {WEDDING_BRANDING.mainHeading}
        </p>
        <p className="font-serif-display mt-2 text-3xl italic font-semibold text-[#34302D]">
          {WEDDING_BRANDING.coupleNames}
        </p>
        <p className="mt-2 text-sm font-medium tracking-[0.14em] text-[#756453]">
          {WEDDING_BRANDING.weddingDate}
        </p>
        <p className="mt-3 text-xs font-semibold tracking-wider text-[#B59A70]">
          {WEDDING_BRANDING.hashtag}
        </p>
        <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-[#756453]">
          {WEDDING_BRANDING.privacyNotice}
        </p>
      </div>
    </footer>
  );
}
