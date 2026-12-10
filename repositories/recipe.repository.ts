import { CookingLevel, Recipe } from "@/lib/validations/recipe";

interface CachedRecipeEntry {
  id: string;
  normalizedIngredients: string[];
  level: CookingLevel;
  recipe: Recipe;
}

// Временно хранилище (готово за замяна с Postgres / Supabase queries)
const recipeStore: CachedRecipeEntry[] = [];

function normalize(items: string[]): string[] {
  return Array.from(
    new Set(items.map((i) => i.trim().toLowerCase()).filter(Boolean))
  ).sort();
}

export async function findSimilarRecipe(
  ingredients: string[],
  level: CookingLevel
): Promise<{ recipe: Recipe; matchPercent: number } | null> {
  const querySet = normalize(ingredients);
  if (querySet.length === 0) return null;

  let bestMatch: { recipe: Recipe; matchPercent: number } | null = null;

  for (const entry of recipeStore) {
    if (entry.level !== level) continue;

    // Колко от търсените продукти ги има в запазената рецепта
    const commonCount = querySet.filter((item) =>
      entry.normalizedIngredients.includes(item)
    ).length;

    const unionCount = new Set([...querySet, ...entry.normalizedIngredients]).size;
    const similarity = commonCount / unionCount; // Jaccard similarity (0 до 1)

    // Ако съвпадението е поне 75%, връщаме директно без да хабим AI токени
    if (similarity >= 0.75 && (!bestMatch || similarity > bestMatch.matchPercent)) {
      bestMatch = {
        recipe: entry.recipe,
        matchPercent: Math.round(similarity * 100),
      };
    }
  }

  return bestMatch;
}

export async function saveGeneratedRecipe(
  inputIngredients: string[],
  level: CookingLevel,
  recipe: Recipe
): Promise<void> {
  // Обединяваме входните продукти + продуктите, които AI е използвал
  const combined = normalize([
    ...inputIngredients,
    ...recipe.ingredients.map((i) => i.name),
  ]);

  recipeStore.push({
    id: crypto.randomUUID(),
    normalizedIngredients: combined,
    level,
    recipe,
  });
}