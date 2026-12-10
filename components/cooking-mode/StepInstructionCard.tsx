

interface StepInstructionCardProps {
  hasTimer: boolean;
  instruction: string;
}

export function StepInstructionCard({
  hasTimer,
  instruction,
}: StepInstructionCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[#9B370D] text-[11px] font-bold tracking-[1.05px] uppercase">
        {hasTimer ? "НА КОТЛОНА / ВЪВ ФУРНАТА" : "ПОДГОТОВКА"}
      </span>
      <h1 className="text-[#27221D] text-[28px] sm:text-[30px] font-bold leading-[1.18]">
        {instruction}
      </h1>
    </div>
  );
}