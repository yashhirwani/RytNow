import { Badge } from "@/components/ui/badge";
import type { IntentCategory } from "./IntentCard";

interface FilterBarProps {
  selectedCategory: IntentCategory | "all";
  onCategoryChange: (category: IntentCategory | "all") => void;
}

const categories: Array<{ value: IntentCategory | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "sports", label: "Sports" },
  { value: "study", label: "Study" },
  { value: "travel", label: "Travel" },
  { value: "hangout", label: "Hangout" },
];

export function FilterBar({
  selectedCategory,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <Badge
          key={category.value}
          variant={selectedCategory === category.value ? "default" : "secondary"}
          className={`cursor-pointer transition-all whitespace-nowrap px-4 py-2 rounded-full font-medium ${
            selectedCategory === category.value
              ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg"
              : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-gray-300"
          }`}
          onClick={() => onCategoryChange(category.value)}
          data-testid={`badge-category-${category.value}`}
        >
          {category.label}
        </Badge>
      ))}
    </div>
  );
}