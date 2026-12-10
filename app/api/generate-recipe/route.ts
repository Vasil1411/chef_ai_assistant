import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { GenerateRecipeRequestSchema } from "@/lib/validations/recipe";
import { generateRecipe } from "@/services/recipes";
import {
  findSimilarRecipe,
  saveGeneratedRecipe,
} from "@/repositories/recipe.repository";

export async function POST(req: NextRequest) {
  try {
    // 1. Валидация на входа
    const body = await req.json();
    const parsed = GenerateRecipeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Невалидни данни в заявката." },
        { status: 400 }
      );
    }

    const { ingredients, craving, level } = parsed.data;
    if (ingredients.length === 0 && !craving.trim()) {
      return NextResponse.json(
        { error: "Моля, въведете поне един продукт или какво ви се яде." },
        { status: 400 }
      );
    }

    // 2. Проверка в кеша/базата за ≥ 75% съвпадение (0 AI токени, не хаби лимита)
    if (!craving.trim() && ingredients.length > 0) {
      const cached = await findSimilarRecipe(ingredients, level);
      if (cached) {
        return NextResponse.json(
          {
            ...cached.recipe,
            fromCache: true,
            matchPercent: cached.matchPercent,
          },
          { status: 200 }
        );
      }
    }

    // 3. Rate Limiting (важи само когато наистина ще викаме Gemini API)
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "anonymous";
    const { allowed } = checkRateLimit(ip);

    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Достигнахте дневния лимит от 5 нови AI рецепти. Опитайте отново утре!",
        },
        { status: 429 }
      );
    }

    // 4. Генериране чрез Gemini + запазване за следващи потребители
    const recipe = await generateRecipe(parsed.data);
    await saveGeneratedRecipe(ingredients, level, recipe);

    return NextResponse.json(
      { ...recipe, fromCache: false },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/generate-recipe]:", error);
    return NextResponse.json(
      {
        error:
          "Възникна проблем при генерирането на рецептата. Опитайте отново.",
      },
      { status: 500 }
    );
  }
}