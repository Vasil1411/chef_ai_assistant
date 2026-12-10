"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { CookingLevel } from "@/lib/validations/recipe";
import { MobileScreenShell } from "@/components/ui/MobileScreenShell";
import { BrandHeader } from "@/components/ingredient-selector/BrandHeader";
import { IngredientPicker } from "@/components/ingredient-selector/IngredientPicker";
import { CravingGrid } from "@/components/ingredient-selector/CravingGrid";
import { ExperienceLevelSelector } from "@/components/ingredient-selector/ExperienceLevelSelector";

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onToggleIngredient: (item: string) => void;
  onAddIngredient: (item: string) => void;
  craving: string;
  onSelectCraving: (craving: string) => void;
  level: CookingLevel;
  onSelectLevel: (level: CookingLevel) => void;
  onSubmit: () => void;
  loading: boolean;
  error?: string;
  savedCount?: number;
  onOpenSaved?: () => void;
}

export function IngredientSelector({
  selectedIngredients,
  onToggleIngredient,
  onAddIngredient,
  craving,
  onSelectCraving,
  level,
  onSelectLevel,
  onSubmit,
  loading,
  error,
  savedCount,
  onOpenSaved,
}: IngredientSelectorProps) {
  return (
    <MobileScreenShell
      footer={
        <button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          className="h-14 w-full bg-[#E85D04] hover:bg-[#d65403] disabled:opacity-60 rounded-2xl flex items-center justify-center gap-2 text-[#27221D] text-base font-bold transition cursor-pointer"
        >
          {loading ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>Измислям рецепта...</span>
            </>
          ) : (
            <>
              <span>Намери рецепта</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      }
    >
      <BrandHeader
        title={
          <>
            Какво имаш в
            <br />
            хладилника?
          </>
        }
        subtitle="Кажи с какво разполагаш или какво ти се яде"
        onOpenSaved={onOpenSaved}
        savedCount={savedCount}
      />

      <IngredientPicker
        selectedIngredients={selectedIngredients}
        onToggleIngredient={onToggleIngredient}
        onAddIngredient={onAddIngredient}
      />

      <CravingGrid
        selectedCraving={craving}
        onSelectCraving={onSelectCraving}
      />

      <ExperienceLevelSelector value={level} onChange={onSelectLevel} />

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
          {error}
        </p>
      )}
    </MobileScreenShell>
  );
}