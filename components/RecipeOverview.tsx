"use client";

import { Play } from "lucide-react";
import { Recipe } from "@/lib/validations/recipe";
import { MobileScreenShell } from "@/components/ui/MobileScreenShell";
import { RecipeBackHeader } from "@/components/recipe-overview/RecipeBackHeader";
import { RecipeBannerCard } from "@/components/recipe-overview/RecipeBannerCard";
import { RecipeTitleHeader } from "@/components/recipe-overview/RecipeTitleHeader";
import { ServingsSelector } from "@/components/recipe-overview/ServingsSelector";
import { IngredientsList } from "@/components/recipe-overview/IngredientsList";

interface RecipeOverviewProps {
  recipe: Recipe & { fromCache?: boolean; matchPercent?: number };
  targetServings: number;
  onChangeServings: (servings: number) => void;
  onBack: () => void;
  onStartCooking: () => void;
}

export function RecipeOverview({
  recipe,
  targetServings,
  onChangeServings,
  onBack,
  onStartCooking,
}: RecipeOverviewProps) {
  return (
    <MobileScreenShell
      contentGap="gap-5"
      footer={
        <button
          type="button"
          onClick={onStartCooking}
          className="h-14 w-full bg-[#E85D04] hover:bg-[#d65403] rounded-2xl flex items-center justify-center gap-2 text-[#27221D] text-base font-bold transition cursor-pointer"
        >
          <Play className="w-[18px] h-[18px] fill-current" />
          <span>Започни готвене</span>
        </button>
      }
    >
      <RecipeBackHeader label="Към продуктите" onBack={onBack} />

      <RecipeBannerCard
        description={recipe.description}
        fromCache={recipe.fromCache}
        matchPercent={recipe.matchPercent}
      />

      <RecipeTitleHeader
        title={recipe.title}
        prepTimeMinutes={recipe.prepTimeMinutes}
        difficulty={recipe.difficulty}
      />

      <ServingsSelector value={targetServings} onChange={onChangeServings} />

      <IngredientsList
        ingredients={recipe.ingredients}
        baseServings={recipe.baseServings}
        targetServings={targetServings}
      />
    </MobileScreenShell>
  );
}