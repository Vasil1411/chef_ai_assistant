import React from "react";
import { Clock, Flame } from "lucide-react";

interface RecipeTitleHeaderProps {
  title: string;
  prepTimeMinutes: number;
  difficulty: string;
}

export function RecipeTitleHeader({
  title,
  prepTimeMinutes,
  difficulty,
}: RecipeTitleHeaderProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <h1 className="text-[#27221D] text-[28px] font-bold leading-[1.15]">
        {title}
      </h1>

      <div className="flex items-center gap-2">
        <span className="h-[29px] px-2.5 bg-[#FCEADB] rounded-full inline-flex items-center gap-1.5 text-[#9B370D] text-xs font-bold">
          <Clock className="w-3.5 h-3.5" />
          <span>{prepTimeMinutes} мин</span>
        </span>

        <span className="h-[29px] px-2.5 bg-[#E7EFE3] rounded-full inline-flex items-center gap-1.5 text-[#355642] text-xs font-bold">
          <Flame className="w-3.5 h-3.5" />
          <span>{difficulty}</span>
        </span>
      </div>
    </div>
  );
}