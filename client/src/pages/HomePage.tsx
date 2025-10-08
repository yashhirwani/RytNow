import { useState, useEffect } from "react";
import { IntentCard } from "@/components/IntentCard";
import { BottomNav } from "@/components/BottomNav";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { CreateIntentDialog } from "@/components/CreateIntentDialog";
import { FilterBar } from "@/components/FilterBar";
import { LiveIndicator } from "@/components/LiveIndicator";
import { Search } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { socket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import type { IntentCategory } from "@/components/IntentCard";

interface Intent {
  id: string;
  userId: string;
  title: string;
  category: IntentCategory;
  location: string;
  time: string;
  createdAt: string;
  expiresAt: string;
  participantCount: number;
  joinedUserIds: string[];
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "profile">("home");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<IntentCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: intents = [], refetch } = useQuery<Intent[]>({
    queryKey: ["/api/intents"],
  });

  const joinIntentMutation = useMutation({
    mutationFn: async (intentId: string) => {
      const res = await apiRequest("POST", `/api/intents/${intentId}/join`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/intents"] });
      toast({
        title: "Success",
        description: "You've joined the intent!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to join intent",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    socket.connect();

    socket.on("intent:created", () => {
      refetch();
    });

    socket.on("intent:updated", () => {
      refetch();
    });

    socket.on("intents:refresh", () => {
      refetch();
    });

    return () => {
      socket.off("intent:created");
      socket.off("intent:updated");
      socket.off("intents:refresh");
    };
  }, [refetch]);

  const filteredIntents = intents.filter((intent) => {
    const matchesCategory = selectedCategory === "all" || intent.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      intent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intent.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (activeTab === "profile") {
    const ProfilePage = require("./ProfilePage").default;
    return <ProfilePage />;
  }

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b p-4 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-lg">R</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent" style={{ fontFamily: "DM Sans, sans-serif" }}>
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

        <div className="space-y-4">
          {filteredIntents.map((intent, index) => {
            const createdAt = new Date(intent.createdAt);
            const expiresAt = new Date(intent.expiresAt);
            const now = new Date();
            const minutesRemaining = Math.max(0, Math.floor((expiresAt.getTime() - now.getTime()) / 60000));
            const isExpiringSoon = minutesRemaining <= 15;

            return (
              <div 
                key={intent.id} 
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <IntentCard
                  id={intent.id}
                  title={intent.title}
                  category={intent.category}
                  location={intent.location}
                  time={intent.time}
                  participantCount={intent.participantCount}
                  minutesRemaining={minutesRemaining}
                  isExpiringSoon={isExpiringSoon}
                  onJoin={(id) => joinIntentMutation.mutate(id)}
                />
              </div>
            );
          })}

          {filteredIntents.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Search className="w-8 h-8 text-primary/40" />
              </div>
              <p className="text-muted-foreground">No intents found. Try changing your filters!</p>
            </div>
          )}
        </div>
      </main>

      <FloatingActionButton onClick={() => setCreateDialogOpen(true)} pulse={false} />
      <CreateIntentDialog 
        open={createDialogOpen} 
        onOpenChange={setCreateDialogOpen}
      />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
