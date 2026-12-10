import React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

interface StepNavigationFooterProps {
  canGoBack: boolean;
  isLastStep: boolean;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
}

export function StepNavigationFooter({
  canGoBack,
  isLastStep,
  onPrev,
  onNext,
  onFinish,
}: StepNavigationFooterProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canGoBack}
        className="w-[112px] h-14 bg-white rounded-2xl border border-[#E8E1D8] disabled:opacity-40 hover:border-[#9B370D]/40 flex items-center justify-center gap-2 text-[#27221D] text-base font-bold transition cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowLeft className="w-[18px] h-[18px]" />
        <span>Назад</span>
      </button>

      {!isLastStep ? (
        <button
          type="button"
          onClick={onNext}
          className="flex-1 h-14 bg-[#E85D04] hover:bg-[#d65403] rounded-2xl flex items-center justify-center gap-2 text-[#27221D] text-base font-bold transition cursor-pointer"
        >
          <span>Следваща стъпка</span>
          <ArrowRight className="w-[18px] h-[18px]" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onFinish}
          className="flex-1 h-14 bg-[#78927A] hover:bg-[#68816a] rounded-2xl flex items-center justify-center gap-2 text-white text-base font-bold transition cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Готово! Добър апетит</span>
        </button>
      )}
    </div>
  );
}