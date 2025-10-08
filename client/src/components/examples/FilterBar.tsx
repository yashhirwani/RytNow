import { FilterBar } from "../FilterBar";
import { useState } from "react";
import type { IntentCategory } from "../IntentCard";

export default function FilterBarExample() {
  const [category, setCategory] = useState<IntentCategory | "all">("all");
  const [search, setSearch] = useState("");

  return (
    <div className="p-4 max-w-md">
      <FilterBar
        selectedCategory={category}
        onCategoryChange={setCategory}
        searchQuery={search}
        onSearchChange={setSearch}
      />
    </div>
  );
}
