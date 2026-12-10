import { CookingLevel, Recipe } from "@/lib/validations/recipe";

export interface StoredRecipeItem {
  id: string;
  normalizedIngredients: string[];
  craving: string;
  level: CookingLevel;
  recipe: Recipe;
  createdAt: number;
}

const STORAGE_KEY = "chef_device_recipes_v1";
const MAX_LOCAL_RECIPES = 50;

function normalize(items: string[]): string[] {
  return Array.from(
    new Set(items.map((i) => i.trim().toLowerCase()).filter(Boolean))
  ).sort();
}

export function getDeviceRecipes(): StoredRecipeItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredRecipeItem[]) : [];
  } catch {
    return [];
  }
}

export function findRecipeOnDevice(
  ingredients: string[],
  craving: string,
  level: CookingLevel
): { recipe: Recipe; matchPercent: number } | null {
  const store = getDeviceRecipes();
  if (store.length === 0) return null;

  const querySet = normalize(ingredients);
  const cleanCraving = craving.trim().toLowerCase();

  let bestMatch: { recipe: Recipe; matchPercent: number } | null = null;

  for (const entry of store) {
    if (entry.level !== level) continue;
    if (entry.craving !== cleanCraving) continue;

    // Ако няма избрани продукти, но има същото желание ("Сладко", "Бързо до 20 мин")
    if (querySet.length === 0 && cleanCraving) {
      return { recipe: entry.recipe, matchPercent: 100 };
    }

    const commonCount = querySet.filter((item) =>
      entry.normalizedIngredients.includes(item)
    ).length;
    const unionCount = new Set([...querySet, ...entry.normalizedIngredients])
      .size;
    const similarity = unionCount > 0 ? commonCount / unionCount : 0;

    if (similarity >= 0.75 && (!bestMatch || similarity > bestMatch.matchPercent)) {
      bestMatch = {
        recipe: entry.recipe,
        matchPercent: Math.round(similarity * 100),
      };
    }
  }

  return bestMatch;
}

export function saveRecipeToDevice(
  inputIngredients: string[],
  craving: string,
  level: CookingLevel,
  recipe: Recipe
): void {
  if (typeof window === "undefined") return;
  try {
    const store = getDeviceRecipes();
    const combined = normalize([
      ...inputIngredients,
      ...recipe.ingredients.map((i) => i.name),
    ]);

    const newEntry: StoredRecipeItem = {
      id: crypto.randomUUID(),
      normalizedIngredients: combined,
      craving: craving.trim().toLowerCase(),
      level,
      recipe,
      createdAt: Date.now(),
    };

    const updated = [newEntry, ...store].slice(0, MAX_LOCAL_RECIPES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ако паметта е пълна, игнорираме тихо
  }


  
}

export function deleteDeviceRecipe(id: string): StoredRecipeItem[] {
  if (typeof window === "undefined") return [];
  try {
    const updated = getDeviceRecipes().filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}