import { z } from "zod";

export type GenerateRecipeInput = z.infer<typeof GenerateRecipeRequestSchema>;

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export interface RecipeStep {
  stepNumber: number;
  instruction: string;
  durationSeconds: number;
  donenessCue: string;
}

export interface Recipe {
  title: string;
  description: string;
  prepTimeMinutes: number;
  difficulty: string;
  baseServings: number;
  ingredients: Ingredient[];
  steps: RecipeStep[];
}

export type CookingLevel = "beginner" | "intermediate" | "advanced";

export const GenerateRecipeRequestSchema = z.object({
  ingredients: z.array(z.string()).max(20).optional().default([]),
  craving: z.string().max(150).optional().default(""),
  servings: z.number().min(1).max(20).optional().default(2),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional().default("beginner"),
});