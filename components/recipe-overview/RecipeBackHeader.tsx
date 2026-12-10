import React from "react";
import { ArrowLeft } from "lucide-react";

interface RecipeBackHeaderProps {
  label: string;
  onBack: () => void;
}

export function RecipeBackHeader({ label, onBack }: RecipeBackHeaderProps) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="flex items-center gap-2.5 self-start group cursor-pointer"
    >
      <div className="w-11 h-11 bg-white rounded-[14px] border border-[#E8E1D8] group-hover:border-[#9B370D]/40 flex items-center justify-center text-[#27221D] transition">
        <ArrowLeft className="w-5 h-5" />
      </div>
      <span className="text-[#675F56] group-hover:text-[#27221D] text-sm font-semibold transition">
        {label}
      </span>
    </button>
  );
}