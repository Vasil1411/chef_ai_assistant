import React from "react";
import { CRAVING_OPTIONS, MoodOption } from "@/data/catalog";

interface CravingGridProps {
  selectedCraving: string;
  onSelectCraving: (craving: string) => void;
  options?: MoodOption[];
}

export function CravingGrid({
  selectedCraving,
  onSelectCraving,
  options = CRAVING_OPTIONS,
}: CravingGridProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 className="text-[#27221D] text-xl font-bold leading-[26px]">
          Какво ти се яде?
        </h2>
        <span className="text-xs text-[#675F56]">по избор</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedCraving === option.label;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onSelectCraving(isSelected ? "" : option.label)}
              className={`h-[52px] px-2.5 rounded-2xl flex items-center gap-2 text-left transition cursor-pointer shadow-[0_3px_10px_rgba(69,38,18,0.05)] ${
                isSelected
                  ? "bg-[#FCEADB] border-2 border-[#E85D04]"
                  : "bg-white border border-[#E8E1D8] hover:border-[#9B370D]/40"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${option.iconBg} ${option.iconColor}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[#27221D] text-[13px] font-semibold leading-[17px]">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}