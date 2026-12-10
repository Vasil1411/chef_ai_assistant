"use client";

import React, { useState, useEffect } from "react";
import { CookingLevel, Recipe } from "@/lib/validations/recipe";
import {
  findRecipeOnDevice,
  saveRecipeToDevice,
  getDeviceRecipes,
  deleteDeviceRecipe,
  StoredRecipeItem,
} from "@/lib/device-recipe-db";
import { IngredientSelector } from "@/components/IngredientSelector";
import { RecipeOverview } from "@/components/RecipeOverview";
import { CookingMode } from "@/components/CookingMode";
import { SavedRecipesView } from "@/components/SavedRecipesView";

export default function HomePage() {
  const [view, setView] = useState<"input" | "overview" | "cooking" | "saved">(
    "input"
  );

  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [craving, setCraving] = useState("");
  const [level, setLevel] = useState<CookingLevel>("beginner");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [savedRecipes, setSavedRecipes] = useState<StoredRecipeItem[]>([]);
  const [recipe, setRecipe] = useState<
    (Recipe & { fromCache?: boolean; matchPercent?: number }) | null
  >(null);
  const [targetServings, setTargetServings] = useState<number>(2);

  useEffect(() => {
    const stored = getDeviceRecipes();
    setSavedRecipes(stored);
    if (stored.length > 0) {
      setRecipe(stored[0].recipe);
      setTargetServings(stored[0].recipe.baseServings || 2);
    }
  }, []);

  const toggleIngredient = (item: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const addIngredient = (item: string) => {
    if (!selectedIngredients.includes(item)) {
      setSelectedIngredients([...selectedIngredients, item]);
    }
  };

  const handleGenerate = async () => {
    setError("");
    setLoading(true);

    try {
      const localMatch = findRecipeOnDevice(
        selectedIngredients,
        craving,
        level
      );

      if (localMatch) {
        setRecipe({
          ...localMatch.recipe,
          fromCache: true,
          matchPercent: localMatch.matchPercent,
        });
        setTargetServings(localMatch.recipe.baseServings || 2);
        setView("overview");
        return;
      }

      const res = await fetch("/api/generate-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients: selectedIngredients,
          craving,
          servings: 2,
          level,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Грешка при генерирането.");
      }

      saveRecipeToDevice(selectedIngredients, craving, level, data);
      setSavedRecipes(getDeviceRecipes());

      setRecipe(data);
      setTargetServings(data.baseServings || 2);
      setView("overview");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Нещо се обърка.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenSavedRecipe = (item: StoredRecipeItem) => {
    setRecipe({ ...item.recipe, fromCache: true, matchPercent: 100 });
    setTargetServings(item.recipe.baseServings || 2);
    setView("overview");
  };

  const handleDeleteSavedRecipe = (id: string) => {
    const updated = deleteDeviceRecipe(id);
    setSavedRecipes(updated);
  };

  return (
    <main className="min-h-screen bg-[#EFECE6] flex items-center justify-center p-4 sm:p-8">
      {view === "input" && (
        <IngredientSelector
          selectedIngredients={selectedIngredients}
          onToggleIngredient={toggleIngredient}
          onAddIngredient={addIngredient}
          craving={craving}
          onSelectCraving={setCraving}
          level={level}
          onSelectLevel={setLevel}
          savedCount={savedRecipes.length}
          onOpenSaved={() => setView("saved")}
          onSubmit={handleGenerate}
          loading={loading}
          error={error}
        />
      )}

      {view === "saved" && (
        <SavedRecipesView
          recipes={savedRecipes}
          onSelectRecipe={handleOpenSavedRecipe}
          onDeleteRecipe={handleDeleteSavedRecipe}
          onBack={() => setView("input")}
        />
      )}

      {view === "overview" && recipe && (
        <RecipeOverview
          recipe={recipe}
          targetServings={targetServings}
          onChangeServings={setTargetServings}
          onBack={() => setView("input")}
          onStartCooking={() => setView("cooking")}
        />
      )}

      {view === "cooking" && recipe && (
        <CookingMode
          steps={recipe.steps}
          onClose={() => setView("overview")}
        />
      )}
    </main>
  );
}