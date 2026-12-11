import React from "react";
import { Utensils, BookOpen } from "lucide-react";
import { InstallPwaButton } from "./InstallPwaButton";

interface BrandHeaderProps {
  brandName?: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
  savedCount?: number;
  onOpenSaved?: () => void;
}

export function BrandHeader({
  brandName = "CHEF",
  eyebrow = "ГОТВИ С НАЛИЧНОТО",
  title,
  subtitle,
  savedCount = 0,
  onOpenSaved,
}: BrandHeaderProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-11 h-11 bg-[#FCEADB] rounded-[14px] flex items-center justify-center text-[#9B370D]">
            <Utensils className="w-5 h-5" />
          </div>
          <span className="text-[#27221D] text-xl font-bold tracking-tight">
            {brandName}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <InstallPwaButton />

          {onOpenSaved && (
            <button
              type="button"
              onClick={onOpenSaved}
              className="h-10 px-3 bg-white hover:bg-[#FCEADB] rounded-[14px] border border-[#E8E1D8] flex items-center gap-1.5 text-[#27221D] text-xs font-bold transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#9B370D]" />
              <span>Рецепти</span>
              {savedCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#E85D04] text-[#27221D] text-[11px] font-bold">
                  {savedCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
          <span className="text-[#9B370D] text-[11px] font-bold tracking-[1.05px] uppercase">
            {eyebrow}
          </span>
        </div>
        <h1 className="text-[#27221D] text-4xl font-bold leading-[1.08]">
          {title}
        </h1>
        <p className="text-[#675F56] text-[15px] leading-[21px]">{subtitle}</p>
      </div>
    </>
  );
}