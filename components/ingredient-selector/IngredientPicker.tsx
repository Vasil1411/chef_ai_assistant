"use client";

import React, { useState, useMemo } from "react";
import { Search, Plus, Check, ChevronDown, X } from "lucide-react";
import { INGREDIENT_CATEGORIES, IngredientCategory } from "@/data/catalog";

interface IngredientPickerProps {
  selectedIngredients: string[];
  onToggleIngredient: (item: string) => void;
  onAddIngredient: (item: string) => void;
  categories?: IngredientCategory[];
}

export function IngredientPicker({
  selectedIngredients,
  onToggleIngredient,
  onAddIngredient,
  categories = INGREDIENT_CATEGORIES,
}: IngredientPickerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(
    categories[0]?.id ?? null
  );

  const trimmedQuery = searchQuery.trim();

  // Всички налични продукти от каталога за търсене
  const allCatalogItems = useMemo(
    () => Array.from(new Set(categories.flatMap((c) => c.items))),
    [categories]
  );

  const matchingCatalogItems = useMemo(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return allCatalogItems.filter((item) => item.toLowerCase().includes(q));
  }, [trimmedQuery, allCatalogItems]);

  const exactExists = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
    return (
      allCatalogItems.some((item) => item.toLowerCase() === q) ||
      selectedIngredients.some((item) => item.toLowerCase() === q)
    );
  }, [trimmedQuery, allCatalogItems, selectedIngredients]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    const formatted =
      trimmedQuery.charAt(0).toUpperCase() + trimmedQuery.slice(1);
    onAddIngredient(formatted);
    setSearchQuery("");
  };

  const toggleDropdown = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-[#27221D] text-xl font-bold leading-[26px]">
          Налични продукти
        </h2>
        {selectedIngredients.length > 0 && (
          <span className="text-xs font-bold text-[#9B370D] bg-[#FCEADB] px-2.5 py-1 rounded-full">
            Избрани: {selectedIngredients.length}
          </span>
        )}
      </div>

      {/* Избрани продукти (за да се виждат винаги, независимо коя категория е отворена) */}
      {selectedIngredients.length > 0 && (
        <div className="flex flex-wrap gap-1.5 p-2.5 bg-white rounded-2xl border border-[#E8E1D8]">
          {selectedIngredients.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onToggleIngredient(item)}
              className="h-8 px-2.5 rounded-full bg-[#E85D04] text-[#27221D] text-xs font-bold inline-flex items-center gap-1 hover:bg-[#d65403] transition cursor-pointer"
            >
              <span>{item}</span>
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          ))}
        </div>
      )}

      {/* Поле за търсене или добавяне на нов продукт */}
      <form
        onSubmit={handleAddSubmit}
        className="h-12 px-3.5 bg-white rounded-[14px] border border-[#E8E1D8] flex items-center gap-2.5 focus-within:border-[#E85D04] transition"
      >
        <Search className="w-[18px] h-[18px] text-[#675F56] shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Потърси или добави продукт..."
          className="flex-1 bg-transparent text-[#27221D] placeholder:text-[#675F56] text-[15px] focus:outline-none"
        />
        {trimmedQuery && (
          <button
            type="submit"
            className="px-2.5 py-1 bg-[#FCEADB] hover:bg-[#f9dec5] text-[#9B370D] text-xs font-bold rounded-lg inline-flex items-center gap-1 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Добави</span>
          </button>
        )}
      </form>

      {/* Резултати при търсене ИЛИ списък с дропдаун категории */}
      {trimmedQuery ? (
        <div className="p-3 bg-white rounded-2xl border border-[#E8E1D8] flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#675F56]">
            Резултати за „{trimmedQuery}“
          </span>
          <div className="flex flex-wrap gap-1.5">
            {matchingCatalogItems.map((item) => {
              const isSelected = selectedIngredients.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    onToggleIngredient(item);
                    setSearchQuery("");
                  }}
                  className={`h-9 px-3 rounded-full text-xs flex items-center gap-1 transition cursor-pointer ${
                    isSelected
                      ? "bg-[#E85D04] text-[#27221D] font-bold"
                      : "bg-[#FAF9F6] text-[#27221D] font-medium border border-[#E8E1D8]"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                  <span>{item}</span>
                </button>
              );
            })}

            {!exactExists && (
              <button
                type="button"
                onClick={handleAddSubmit}
                className="h-9 px-3 rounded-full text-xs font-bold bg-[#FCEADB] text-[#9B370D] inline-flex items-center gap-1 hover:bg-[#f9dec5] transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Добави „{trimmedQuery}“</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isOpen = openCategoryId === category.id;
            const selectedInCategory = category.items.filter((i) =>
              selectedIngredients.includes(i)
            ).length;

            return (
              <div
                key={category.id}
                className="bg-white rounded-2xl border border-[#E8E1D8] overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => toggleDropdown(category.id)}
                  className="w-full h-12 px-3.5 flex items-center justify-between text-left hover:bg-[#FAF9F6] transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${category.iconBg} ${category.iconColor}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[#27221D] text-sm font-bold">
                      {category.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedInCategory > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#E85D04] text-[#27221D] text-[11px] font-bold flex items-center justify-center">
                        {selectedInCategory}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-[#675F56] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-1 flex flex-wrap gap-1.5 border-t border-[#F3EFE9]">
                    {category.items.map((item) => {
                      const isSelected = selectedIngredients.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => onToggleIngredient(item)}
                          className={`h-9 px-3 rounded-full text-xs flex items-center gap-1 transition cursor-pointer ${
                            isSelected
                              ? "bg-[#E85D04] text-[#27221D] font-bold"
                              : "bg-[#FAF9F6] text-[#27221D] font-medium border border-[#E8E1D8] hover:border-[#9B370D]/40"
                          }`}
                        >
                          {isSelected && (
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          )}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}