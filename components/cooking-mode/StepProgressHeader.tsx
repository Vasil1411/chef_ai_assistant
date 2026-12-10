import React from "react";
import { X } from "lucide-react";

interface StepProgressHeaderProps {
  currentStepIndex: number;
  totalSteps: number;
  onClose: () => void;
}

export function StepProgressHeader({
  currentStepIndex,
  totalSteps,
  onClose,
}: StepProgressHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[#27221D] text-base font-bold">
          Стъпка {currentStepIndex + 1} от {totalSteps}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="w-11 h-11 bg-white rounded-[14px] border border-[#E8E1D8] hover:border-[#9B370D]/40 flex items-center justify-center text-[#27221D] transition cursor-pointer"
          title="Изход от режима"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          let barColor = "bg-[#E8E1D8]";
          if (idx < currentStepIndex) barColor = "bg-[#78927A]";
          if (idx === currentStepIndex) barColor = "bg-[#E85D04]";

          return (
            <div
              key={idx}
              className={`flex-1 h-1.5 rounded-full transition-colors duration-300 ${barColor}`}
            />
          );
        })}
      </div>
    </div>
  );
}