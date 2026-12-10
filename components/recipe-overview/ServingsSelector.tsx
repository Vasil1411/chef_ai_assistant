interface ServingsSelectorProps {
  value: number;
  onChange: (servings: number) => void;
  presets?: number[];
}

export function ServingsSelector({
  value,
  onChange,
  presets = [1, 2, 4],
}: ServingsSelectorProps) {
  const isCustom = !presets.includes(value);

  return (
    <div className="h-[58px] pl-3.5 pr-2 py-1.5 bg-white rounded-2xl border border-[#E8E1D8] flex items-center justify-between">
      <span className="text-[#27221D] text-base font-bold">Порции:</span>

      <div className="p-[3px] bg-[#F3EFE9] rounded-[13px] flex items-center gap-[3px]">
        {presets.map((num) => {
          const isActive = value === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`w-10 h-11 rounded-[10px] text-base flex items-center justify-center transition cursor-pointer ${
                isActive
                  ? "bg-[#E85D04] text-[#27221D] font-bold"
                  : "text-[#675F56] hover:text-[#27221D] font-semibold"
              }`}
            >
              {num}
            </button>
          );
        })}

        <input
          type="number"
          min={1}
          max={20}
          value={value}
          onChange={(e) => {
            const raw = parseInt(e.target.value, 10);
            if (!Number.isNaN(raw)) {
              onChange(Math.max(1, Math.min(20, raw)));
            }
          }}
          aria-label="Друг брой порции"
          title="Въведи произволен брой порции (1–20)"
          className={`w-12 h-11 rounded-[10px] text-center text-base font-bold focus:outline-none transition ${
            isCustom
              ? "bg-[#E85D04] text-[#27221D]"
              : "bg-white/80 text-[#27221D] border border-[#E8E1D8] focus:border-[#E85D04]"
          }`}
        />
      </div>
    </div>
  );
}