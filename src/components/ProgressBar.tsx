"use client";

interface ProgressBarProps {
  currentStep: number;
  totalSteps?: number;
}

const STEP_LABELS = ["ZIP", "Age", "Medicare", "Coverage", "Contact"];

export default function ProgressBar({ currentStep, totalSteps = 5 }: ProgressBarProps) {
  const pct = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-base font-bold text-[#1a1a1a]">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-semibold text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full">
          {currentStep === totalSteps ? "Almost done!" : `${Math.round(pct)}% complete`}
        </span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #43A047, #2E7D32)",
          }}
        />
      </div>
      <div className="flex justify-between mt-2">
        {STEP_LABELS.map((label, i) => (
          <span
            key={label}
            className={`text-xs font-medium ${
              i + 1 <= currentStep ? "text-[#2E7D32]" : "text-gray-400"
            }`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
