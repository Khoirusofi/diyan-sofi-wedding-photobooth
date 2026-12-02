const STEPS = [
  {
    step: "01",
    title: "Pick Layout & Wedding Design",
    detail:
      "Choose Single Photo, Two Photo Grid, or Three Photo Grid alongside Classic Ivory, Champagne Romance, Botanical Wedding, Minimal Editorial, or Vintage Film.",
  },
  {
    step: "02",
    title: "Pose & Capture",
    detail:
      "Allow camera access, choose a 3s, 5s, or 10s countdown timer, and retake any shot until your set feels just right.",
  },
  {
    step: "03",
    title: "Polish & Save in 1080 × 1920",
    detail:
      "Fine-tune filters, brightness, contrast, saturation, warmth, and framing, then save your PNG or JPG souvenir.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-[#E8DED0] bg-[#F7F3ED] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
            How It Works
          </p>
          <h2 className="font-editorial mt-2 text-3xl text-[#34302D] sm:text-4xl">
            Three Simple Steps
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-[#E8DED0] bg-[#FAF8F5] p-6"
            >
              <span className="font-serif-display text-3xl font-semibold italic text-[#B59A70]">
                {s.step}
              </span>
              <h3 className="font-editorial mt-2 text-lg text-[#34302D]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#756453]">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
