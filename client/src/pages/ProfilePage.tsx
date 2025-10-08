import { useState } from "react";
import { ProfileHeader } from "@/components/ProfileHeader";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "profile">("profile");

  const mockHistory = [
    {
      id: "1",
      title: "Basketball at Marine Drive",
      location: "Marine Drive Court",
      time: "2 hours ago",
      status: "completed",
      category: "sports",
    },
    {
      id: "2",
      title: "Coffee and brainstorming",
      location: "Starbucks, Bandra",
      time: "5 hours ago",
      status: "completed",
      category: "hangout",
    },
    {
      id: "3",
      title: "Study session - Chemistry",
      location: "Public Library",
      time: "Yesterday",
      status: "completed",
      category: "study",
    },
  ];

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b p-4 shadow-sm">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Profile
          </h1>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        <ProfileHeader
          name="Alex Johnson"
          avatar=""
          interests={["Sports", "Music", "Coffee", "Tech"]}
          stats={{
            created: 24,
            joined: 18,
            successRate: 92,
          }}
        />

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Activity</h2>

          {mockHistory.map((item) => (
            <Card key={item.id} className="p-4 hover-elevate shadow-md transition-all" data-testid={`card-history-${item.id}`}>
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold line-clamp-1" data-testid={`text-history-title-${item.id}`}>
                    {item.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span className="line-clamp-1">{item.location}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{item.time}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
