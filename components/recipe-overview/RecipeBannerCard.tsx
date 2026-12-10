import React from "react";
import { ChefHat, Sparkles } from "lucide-react";

interface RecipeBannerCardProps {
  description: string;
  fromCache?: boolean;
  matchPercent?: number;
}

export function RecipeBannerCard({
  description,
  fromCache,
  matchPercent,
}: RecipeBannerCardProps) {
  return (
    <div className="w-full h-[116px] bg-[#FCEADB] rounded-2xl px-5 flex items-center justify-between overflow-hidden relative">
      <div className="space-y-1 max-w-[70%] z-10">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#9B370D]">
          {fromCache ? (
            <>
              <Sparkles className="w-3 h-3" />
              <span>От базата ({matchPercent ?? 100}% съвпадение)</span>
            </>
          ) : (
            "Готова рецепта"
          )}
        </span>
        <p className="text-xs text-[#675F56] leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
      <div className="w-16 h-16 rounded-2xl bg-[#FFF3DF] border border-[#E85D04]/20 flex items-center justify-center text-[#E85D04] shrink-0">
        <ChefHat className="w-8 h-8" />
      </div>
    </div>
  );
}