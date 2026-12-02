import { ShieldCheck } from "lucide-react";
import { WEDDING_BRANDING } from "@/lib/weddingConfig";

export default function PrivacySection() {
  return (
    <section className="bg-[#F7F3ED] py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#B59A70]/60 bg-[#F1EADF] text-[#756453]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <h2 className="font-editorial mt-4 text-2xl text-[#34302D]">
          Private by Design
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#756453] sm:text-base">
          {WEDDING_BRANDING.privacyNotice}
        </p>
      </div>
    </section>
  );
}
