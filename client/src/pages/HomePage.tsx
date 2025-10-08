import { useState } from "react";
import { IntentCard } from "@/components/IntentCard";
import { BottomNav } from "@/components/BottomNav";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { CreateIntentDialog } from "@/components/CreateIntentDialog";
import { FilterBar } from "@/components/FilterBar";
import { LiveIndicator } from "@/components/LiveIndicator";
import type { IntentCategory } from "@/components/IntentCard";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "profile">("home");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<IntentCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const mockIntents = [
    {
      id: "1",
      title: "Anyone up for badminton in 30 min at XYZ court?",
      location: "XYZ Sports Complex, Ghatkopar",
      time: "in 30 min",
      category: "sports" as IntentCategory,
      createdBy: { name: "Alex", avatar: "" },
      participants: [
        { name: "Sarah", avatar: "" },
        { name: "Mike", avatar: "" },
      ],
      minutesRemaining: 45,
    },
    {
      id: "2",
      title: "Stuck in rain near Ghatkopar — anyone sharing Uber?",
      location: "Ghatkopar Station",
      time: "in 15 min",
      category: "travel" as IntentCategory,
      createdBy: { name: "Priya", avatar: "" },
      participants: [],
      minutesRemaining: 12,
    },
    {
      id: "3",
      title: "Want to brainstorm AI ideas over coffee?",
      location: "Starbucks, Phoenix Mall",
      time: "in 45 min",
      category: "hangout" as IntentCategory,
      createdBy: { name: "Raj", avatar: "" },
      participants: [{ name: "Maya", avatar: "" }],
      minutesRemaining: 50,
    },
    {
      id: "4",
      title: "Study session for finals - Math & Physics",
      location: "Central Library, Andheri",
      time: "in 20 min",
      category: "study" as IntentCategory,
      createdBy: { name: "Neha", avatar: "" },
      participants: [
        { name: "Arjun", avatar: "" },
        { name: "Divya", avatar: "" },
        { name: "Karan", avatar: "" },
      ],
      minutesRemaining: 35,
    },
  ];

  const filteredIntents = mockIntents.filter((intent) => {
    const categoryMatch = selectedCategory === "all" || intent.category === selectedCategory;
    const searchMatch =
      searchQuery === "" ||
      intent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intent.location.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b p-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "DM Sans, sans-serif" }}>
              RytNow
            </h1>
          </div>
          <LiveIndicator />
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-4">
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="space-y-4 animate-slide-up">
          {filteredIntents.map((intent) => (
            <IntentCard key={intent.id} {...intent} />
          ))}

          {filteredIntents.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>No intents found. Try changing your filters!</p>
            </div>
          )}
        </div>
      </main>

      <FloatingActionButton onClick={() => setCreateDialogOpen(true)} pulse={false} />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <CreateIntentDialog open={createDialogOpen} onOpenChange={setCreateDialogOpen} />
    </div>
  );
}
