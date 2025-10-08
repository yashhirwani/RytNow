import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { IntentCategory } from "./IntentCard";

interface FilterBarProps {
  selectedCategory: IntentCategory | "all";
  onCategoryChange: (category: IntentCategory | "all") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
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
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search location or activity..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 shadow-sm focus:shadow-md transition-shadow"
          data-testid="input-search"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <Badge
            key={cat.value}
            variant={selectedCategory === cat.value ? "default" : "outline"}
            className="cursor-pointer hover-elevate whitespace-nowrap"
            onClick={() => onCategoryChange(cat.value)}
            data-testid={`badge-filter-${cat.value}`}
          >
            {cat.label}
          </Badge>
        ))}
      </div>
    </div>
  );
}
