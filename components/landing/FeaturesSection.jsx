import { Palette, Camera, Share2 } from "lucide-react";

const FEATURES = [
  {
    icon: Palette,
    title: "Choose Your Style.",
    description:
      "Select from single or multi-frame layouts and five curated wedding stationery designs crafted for 9:16 stories.",
  },
  {
    icon: Camera,
    title: "Capture Your Moments.",
    description:
      "Snap portraits directly from your phone or webcam with optional countdown timers, camera switching, and instant retakes.",
  },
  {
    icon: Share2,
    title: "Download & Share.",
    description:
      "Apply refined filters, export crisp 1080 × 1920 PNG or JPG keepsakes, and share to Instagram Stories, WhatsApp, or TikTok.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="border-b border-[#E8DED0] bg-[#F1EADF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
            Wedding Keepsake Studio
          </p>
          <h2 className="font-editorial mt-2 text-3xl text-[#34302D] sm:text-4xl">
            Designed for Effortless Celebration
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E8DED0] bg-[#F7F3ED] p-7 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#B59A70]/50 bg-[#F1EADF] text-[#756453]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-5 text-xl text-[#34302D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#756453]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
