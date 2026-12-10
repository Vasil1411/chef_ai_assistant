import React from "react";
import { Lightbulb } from "lucide-react";

interface DonenessCueCardProps {
  cue: string;
}

export function DonenessCueCard({ cue }: DonenessCueCardProps) {
  return (
    <div className="p-4 bg-[#E7EFE3] rounded-2xl flex flex-col gap-2">
      <div className="flex items-center gap-2 text-[#355642]">
        <Lightbulb className="w-5 h-5 shrink-0" />
        <span className="text-[15px] font-bold leading-5">
          Как да познаеш, че е готово?
        </span>
      </div>
      <p className="text-[#355642] text-sm leading-5">{cue}</p>
    </div>
  );
}