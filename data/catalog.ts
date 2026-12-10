import {
  Beef,
  Carrot,
  Apple,
  Milk,
  Wheat,
  CookingPot,
  Zap,
  Flame,
  Leaf,
  CakeSlice,
  Soup,
  Salad,
  UtensilsCrossed,
  Coffee,
  LucideIcon,
} from "lucide-react";

export interface IngredientCategory {
  id: string;
  label: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  items: string[];
}

export interface MoodOption {
  label: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

export const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  {
    id: "dairy-eggs",
    label: "Яйца и млечни",
    icon: Milk,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
    items: ["Яйца", "Сирене", "Кашкавал", "Кисело мляко", "Прясно мляко", "Масло", "Извара", "Сметана"],
  },
  {
    id: "meat-fish",
    label: "Месо и риба",
    icon: Beef,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
    items: ["Пилешко филе", "Кайма", "Свинско", "Телешко", "Бекон", "Шунка", "Риба тон", "Сьомга"],
  },
  {
    id: "vegetables",
    label: "Зеленчуци",
    icon: Carrot,
    iconBg: "bg-[#E7EFE3]",
    iconColor: "text-[#355642]",
    items: ["Домати", "Краставици", "Лук", "Чесън", "Картофи", "Чушки", "Моркови", "Тиквички", "Спанак", "Гъби"],
  },
  {
    id: "fruits",
    label: "Плодове",
    icon: Apple,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
    items: ["Ябълки", "Банани", "Лимон", "Портокал", "Ягоди", "Боровинки", "Авокадо"],
  },
  {
    id: "grains-pasta",
    label: "Зърнени, паста и варива",
    icon: Wheat,
    iconBg: "bg-[#F3EFE9]",
    iconColor: "text-[#675F56]",
    items: ["Ориз", "Спагети / Паста", "Хляб", "Овесени ядки", "Брашно", "Леща", "Боб", "Нахут"],
  },
 {
    id: "sweets",
    label: "Сладки",
    icon: CakeSlice,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
    items: [
      "Шоколад",
      "Какао",
      "Мед",
      "Орехи",
      "Бадеми",
      "Сладко / Конфитюр",
      "Бисквити",
      "Ванилия",
      "Канела",
      "Пудра захар",
    ],
  },
];

export const CRAVING_OPTIONS: MoodOption[] = [
  {
    label: "Бързо до 20 мин",
    icon: Zap,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
  {
    label: "Високо протеиново",
    icon: Flame,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
  {
    label: "Без месо",
    icon: Leaf,
    iconBg: "bg-[#E7EFE3]",
    iconColor: "text-[#355642]",
  },
  {
    label: "Супа",
    icon: Soup,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
  {
    label: "Леко и свежо",
    icon: Salad,
    iconBg: "bg-[#E7EFE3]",
    iconColor: "text-[#355642]",
  },
  {
    label: "Засищащо",
    icon: UtensilsCrossed,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
  {
    label: "Закуска / Брънч",
    icon: Coffee,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
  {
    label: "Сладко",
    icon: CakeSlice,
    iconBg: "bg-[#FCEADB]",
    iconColor: "text-[#9B370D]",
  },
];