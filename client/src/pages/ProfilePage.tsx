import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProfileHeader } from "@/components/ProfileHeader";
import { BottomNav } from "@/components/BottomNav";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useQuery } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

interface Intent {
  id: string;
  title: string;
  category: string;
  location: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "profile">("profile");
  const { user, logout } = useAuth();

  const { data: userIntents = [] } = useQuery<Intent[]>({
    queryKey: ["/api/user/intents"],
  });

  if (activeTab !== "profile") {
    const HomePage = require("./HomePage").default;
    return <HomePage />;
  }

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b p-4 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Profile
          </h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            data-testid="button-logout"
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        <ProfileHeader
          name={user?.name || "User"}
          avatar=""
          interests={user?.interests || []}
          stats={{
            created: userIntents.length,
            joined: 0,
            successRate: 100,
          }}
        />

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Activity</h2>

          {userIntents.map((item) => {
            const createdDate = new Date(item.createdAt);
            const formattedDate = createdDate.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });

            return (
              <Card key={item.id} className="p-4 hover-elevate shadow-md transition-all" data-testid={`card-history-${item.id}`}>
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold line-clamp-1" data-testid={`text-history-title-${item.id}`}>
                      {item.title}
                    </h3>
                    <span className="text-xs text-muted-foreground" data-testid={`text-history-date-${item.id}`}>
                      {formattedDate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="capitalize">{item.category}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </Card>
            );
          })}

          {userIntents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No activity yet. Create your first intent!</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
