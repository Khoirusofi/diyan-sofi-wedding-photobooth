"use client";

const STEPS = [
  { id: "templates", label: "Layout & Style" },
  { id: "camera", label: "Camera" },
  { id: "editor", label: "Edit" },
  { id: "complete", label: "Download" },
];

export default function ProgressIndicator({ currentStage, onSelectStage }) {
  const activeIndex = STEPS.findIndex((s) => s.id === currentStage);

  return (
    <nav
      aria-label="Photo booth progress"
      className="border-b border-[#E8DED0] bg-[#F7F3ED]"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {STEPS.map((step, idx) => {
          const isCurrent = step.id === currentStage;
          const isCompleted = activeIndex > idx;
          const canJump = isCompleted && typeof onSelectStage === "function";

          return (
            <button
              key={step.id}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && onSelectStage(step.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                isCurrent
                  ? "bg-[#34302D] text-[#F7F3ED]"
                  : isCompleted
                  ? "bg-[#E8DED0] text-[#34302D] hover:bg-[#B9AA98]/40 cursor-pointer"
                  : "bg-transparent text-[#B9AA98] cursor-default"
              }`}
            >
              <span className="text-[11px]">{idx + 1}.</span>
              <span className="truncate">{step.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
