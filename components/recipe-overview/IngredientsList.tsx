import React from "react";
import { RecipeIngredient } from "@/lib/validations/recipe";

interface IngredientsListProps {
  ingredients: RecipeIngredient[];
  baseServings: number;
  targetServings: number;
}

export function IngredientsList({
  ingredients,
  baseServings,
  targetServings,
}: IngredientsListProps) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-[#27221D] text-[19px] font-bold leading-6">
        Необходими продукти
      </h2>

      <div className="px-3.5 py-1 bg-white rounded-2xl border border-[#E8E1D8] shadow-[0_3px_10px_rgba(69,38,18,0.05)] divide-y divide-[#EFE9E2]">
        {ingredients.map((ing, idx) => {
          const scaledAmount =
            Math.round(((ing.amount * targetServings) / baseServings) * 10) /
            10;

          return (
            <div
              key={idx}
              className="h-9 flex items-center justify-between text-sm"
            >
              <span className="text-[#27221D] font-medium">{ing.name}</span>
              <span className="text-[#27221D] font-bold">
                {scaledAmount} {ing.unit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}