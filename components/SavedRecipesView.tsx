"use client";

import React from "react";
import { Clock, Flame, Trash2, BookOpen, ChevronRight } from "lucide-react";
import { StoredRecipeItem } from "@/lib/device-recipe-db";
import { MobileScreenShell } from "@/components/ui/MobileScreenShell";
import { RecipeBackHeader } from "@/components/recipe-overview/RecipeBackHeader";

interface SavedRecipesViewProps {
  recipes: StoredRecipeItem[];
  onSelectRecipe: (item: StoredRecipeItem) => void;
  onDeleteRecipe: (id: string) => void;
  onBack: () => void;
}

const LEVEL_LABELS = {
  beginner: "Начинаещ",
  intermediate: "С опит",
  advanced: "Напреднал",
};

export function SavedRecipesView({
  recipes,
  onSelectRecipe,
  onDeleteRecipe,
  onBack,
}: SavedRecipesViewProps) {
  return (
    <MobileScreenShell contentGap="gap-5">
      <RecipeBackHeader label="Назад" onBack={onBack} />

      <div className="flex flex-col gap-1">
        <h1 className="text-[#27221D] text-[28px] font-bold leading-[1.15]">
          Моите рецепти
        </h1>
        <p className="text-[#675F56] text-sm">
          Запазени на това устройство ({recipes.length}) — достъпни и офлайн
        </p>
      </div>

      {recipes.length === 0 ? (
        <div className="p-6 bg-white rounded-2xl border border-[#E8E1D8] flex flex-col items-center text-center gap-2 my-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FCEADB] text-[#9B370D] flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <p className="text-[#27221D] font-bold text-base">
            Все още нямаш запазени рецепти
          </p>
          <p className="text-[#675F56] text-xs leading-relaxed">
            Всяка рецепта, която генерираш, ще се пази тук автоматично.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5 max-h-[580px] overflow-y-auto pr-0.5">
          {recipes.map((item) => (
            <div
              key={item.id}
              className="p-3.5 bg-white rounded-2xl border border-[#E8E1D8] hover:border-[#E85D04]/60 shadow-[0_3px_10px_rgba(69,38,18,0.04)] flex items-center justify-between gap-2 transition"
            >
              <button
                type="button"
                onClick={() => onSelectRecipe(item)}
                className="flex-1 text-left flex flex-col gap-1.5 cursor-pointer"
              >
                <span className="text-[#27221D] font-bold text-base leading-snug line-clamp-1">
                  {item.recipe.title}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 bg-[#FCEADB] rounded-full inline-flex items-center gap-1 text-[#9B370D] text-[11px] font-bold">
                    <Clock className="w-3 h-3" />
                    {item.recipe.prepTimeMinutes} мин
                  </span>
                  <span className="px-2 py-0.5 bg-[#E7EFE3] rounded-full inline-flex items-center gap-1 text-[#355642] text-[11px] font-bold">
                    <Flame className="w-3 h-3" />
                    {LEVEL_LABELS[item.level]}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onDeleteRecipe(item.id)}
                  className="w-9 h-9 rounded-xl text-[#675F56] hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition cursor-pointer"
                  title="Изтрий рецептата"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(item)}
                  className="w-9 h-9 rounded-xl bg-[#FAF9F6] text-[#27221D] flex items-center justify-center cursor-pointer"
                  title="Отвори рецептата"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </MobileScreenShell>
  );
}