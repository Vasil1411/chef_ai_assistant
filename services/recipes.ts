import { GoogleGenAI, Type, Schema } from "@google/genai";
import {
  CookingLevel,
  GenerateRecipeInput,
  Recipe,
} from "@/lib/validations/recipe";

const ai = new GoogleGenAI();

function getSystemInstruction(level: CookingLevel): string {
  const base =
    "Ти си практичен готварски асистент. Пишеш на естествен български език и винаги даваш точни грамажи.";

  switch (level) {
    case "beginner":
      return `${base} Потребителят е НАЧИНАЕЩ в кухнята. Обяснявай всяка стъпка просто, без сложни кулинарни термини. В полето donenessCue давай много подробни визуални, ароматни и текстурни ориентири кога точно е готово и за какво да внимава да не загори или остане сурово.`;
    case "intermediate":
      return `${base} Потребителят има БАЗОВ ОПИТ. Давай стегнати, ясни инструкции и конкретни ориентири за готовност и текстура в полето donenessCue.`;
    case "advanced":
      return `${base} Потребителят е НАПРЕДНАЛ готвач. Пиши кратко, стегнато и професионално, без излишни обяснения за базови техники. В полето donenessCue давай кулинарни тънкости за баланс на вкусовете, температура и перфектна текстура.`;
  }
}

const RECIPE_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "Апетитно име на рецептата на български език",
    },
    description: {
      type: Type.STRING,
      description: "Кратко описание от 1 изречение",
    },
    prepTimeMinutes: {
      type: Type.INTEGER,
      description: "Общо време за приготвяне в минути",
    },
    difficulty: {
      type: Type.STRING,
      description: "Ниво на трудност: Лесно, Средно или Трудно",
    },
    baseServings: {
      type: Type.INTEGER,
      description: "Брой порции, за които са сметнати грамажите",
    },
    ingredients: {
      type: Type.ARRAY,
      description: "Списък с необходимите продукти и точни количества",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Име на продукта" },
          amount: {
            type: Type.NUMBER,
            description: "Количество като число (напр. 200 или 1.5)",
          },
          unit: {
            type: Type.STRING,
            description: "Мерна единица: г, мл, бр., с.л., ч.л., щипка",
          },
        },
        required: ["name", "amount", "unit"],
      },
    },
    steps: {
      type: Type.ARRAY,
      description: "Стъпки за приготвяне с ясни ориентири за готовност",
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          instruction: {
            type: Type.STRING,
            description: "Ясно и кратко действие за тази стъпка",
          },
          durationSeconds: {
            type: Type.INTEGER,
            description: "Времетраене в секунди или 0 ако не е нужен таймер",
          },
          donenessCue: {
            type: Type.STRING,
            description: "Конкретен сигнал как да познаеш, че стъпката е готова",
          },
        },
        required: ["stepNumber", "instruction", "durationSeconds", "donenessCue"],
      },
    },
  },
  required: [
    "title",
    "description",
    "prepTimeMinutes",
    "difficulty",
    "baseServings",
    "ingredients",
    "steps",
  ],
};

function buildPrompt({
  ingredients,
  craving,
  servings,
  level,
}: GenerateRecipeInput): string {
  const levelLabels: Record<CookingLevel, string> = {
    beginner: "начинаещ (лесни техники, по-малко стъпки)",
    intermediate: "човек с базов опит",
    advanced: "напреднал (по-богати техники и вкусове)",
  };

  const parts = [
    `Създай практична и вкусна рецепта на български език за ${servings} порции, съобразена с ниво: ${levelLabels[level]}.`,
  ];

  if (ingredients.length > 0) {
    parts.push(
      `Налични продукти в хладилника: ${ingredients.join(", ")}. (Използвай предимно тях и базови подправки като сол, олио/зехтин, черен пипер).`
    );
  }

  if (craving.trim()) {
    parts.push(`Желание / настроение на потребителя: "${craving.trim()}".`);
  }

  return parts.join("\n");
}

const FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-2.5-flash-lite",
];

export async function generateRecipe(
  input: GenerateRecipeInput
): Promise<Recipe> {
  const prompt = buildPrompt(input);
  const systemInstruction = getSystemInstruction(input.level);
  let lastError: unknown = null;

  for (const modelName of FALLBACK_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: RECIPE_RESPONSE_SCHEMA,
          temperature: 0.7,
        },
      });

      if (!response.text) {
        throw new Error(`EMPTY_AI_RESPONSE from ${modelName}`);
      }

      return JSON.parse(response.text) as Recipe;
    } catch (error) {
      lastError = error;
      console.warn(
        `[AI Fallback] Моделът ${modelName} неуспя, преминавам към следващия...`,
        error
      );
    }
  }

  throw lastError ?? new Error("ALL_MODELS_FAILED");
}