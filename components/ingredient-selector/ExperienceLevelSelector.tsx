import React from "react";
import { CookingLevel } from "@/lib/validations/recipe";

const LEVEL_OPTIONS: { value: CookingLevel; label: string }[] = [
  { value: "beginner", label: "Начинаещ" },
  { value: "intermediate", label: "С опит" },
  { value: "advanced", label: "Напреднал" },
];

interface ExperienceLevelSelectorProps {
  value: CookingLevel;
  onChange: (level: CookingLevel) => void;
}

export function ExperienceLevelSelector({
  value,
  onChange,
}: ExperienceLevelSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[#27221D] text-sm font-bold">Опит в кухнята</span>
      <div className="p-1 bg-[#F3EFE9] rounded-[14px] grid grid-cols-3 gap-1">
        {LEVEL_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`h-10 rounded-[10px] text-[13px] transition cursor-pointer ${
                isSelected
                  ? "bg-white text-[#27221D] font-bold shadow-xs"
                  : "text-[#675F56] hover:text-[#27221D] font-medium"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}