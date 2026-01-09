import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProfileHeader } from "@/components/ProfileHeader";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { API_ENDPOINTS } from "@/lib/api";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { LogOut, Settings, Edit3, Star, Calendar, MapPin, Users, TrendingUp } from "lucide-react";

interface Intent {
  id: string;
  title: string;
  category: string;
  location: string;
  createdAt: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"home" | "create" | "groups" | "profile">("profile");
  const { user, logout } = useAuth();

  const { data: userIntents = [] } = useQuery<Intent[]>({
    queryKey: [API_ENDPOINTS.userIntents],
  });

  // Dummy user data for a more realistic profile
  const profileData = {
    name: user?.name || "Alex Chen",
    email: user?.email || "alex.chen@example.com",
    avatar: "", // Using empty string to show icon instead of photo
    bio: "Adventure seeker and sports enthusiast. Always up for trying new activities and meeting like-minded people!",
    location: "Mumbai, India",
    joinedDate: "March 2024",
    interests: ["Badminton", "Travel", "Photography", "Food", "Tech", "Hiking"],
    stats: {
      created: 12,
      joined: 8,
      successRate: 85,
    },
    achievements: [
      { icon: "🏆", title: "Top Creator", description: "Created 10+ successful events" },
      { icon: "🌟", title: "Social Butterfly", description: "Joined 5+ different groups" },
      { icon: "⚡", title: "Quick Responder", description: "Average response time: 2 minutes" }
    ],
    recentActivity: [
      { id: "1", title: "Badminton at Powai Sports Complex", category: "sports", location: "Powai, Mumbai", createdAt: "2024-10-08T10:00:00Z", status: "completed" },
      { id: "2", title: "Photography Walk at Marine Drive", category: "hangout", location: "Marine Drive, Mumbai", createdAt: "2024-10-06T15:30:00Z", status: "completed" },
      { id: "3", title: "Study Group - JavaScript", category: "study", location: "Online", createdAt: "2024-10-05T09:00:00Z", status: "ongoing" },
      { id: "4", title: "Food Tour in Bandra", category: "hangout", location: "Bandra, Mumbai", createdAt: "2024-10-03T18:00:00Z", status: "completed" }
    ]
  };

  const handleTabChange = (tab: "home" | "create" | "groups" | "profile") => {
    setActiveTab(tab);
    if (tab === "home") {
      navigate("/");
    } else if (tab === "create") {
      // This will be handled by the HomePage
      navigate("/");
    } else if (tab === "groups") {
      navigate("/groups");
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="fixed top-0 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-md">
        <div className="bg-background/90 backdrop-blur-lg border-b border-border rounded-b-2xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent" style={{ fontFamily: "DM Sans, sans-serif" }}>
              Profile
            </h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log("Settings clicked")}
              >
                <Settings className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={logout}
                data-testid="button-logout"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20 max-w-md mx-auto p-4 space-y-6">
        <ProfileHeader
          name={profileData.name}
          avatar={profileData.avatar}
          interests={profileData.interests}
          stats={profileData.stats}
        />

        {/* User Info Card */}
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">{profileData.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">Joined {profileData.joinedDate}</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{profileData.bio}</p>
          </div>
        </Card>

        {/* Achievements */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Achievements
          </h2>
          <div className="grid gap-3">
            {profileData.achievements.map((achievement, index) => (
              <Card key={index} className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{achievement.title}</h3>
                    <p className="text-xs text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            Recent Activity
          </h2>

          {profileData.recentActivity.map((item) => {
            const createdDate = new Date(item.createdAt);
            const formattedDate = createdDate.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });

            const getStatusColor = (status: string) => {
              switch (status) {
                case 'completed': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800';
                case 'ongoing': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border-blue-200 dark:border-blue-800';
                default: return 'bg-gray-100 dark:bg-gray-800/30 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700';
              }
            };

            const getCategoryIcon = (category: string) => {
              switch (category) {
                case 'sports': return '🏸';
                case 'study': return '📚';
                case 'hangout': return '🍕';
                case 'travel': return '✈️';
                default: return '💬';
              }
            };

            return (
              <Card key={item.id} className="p-4 hover:shadow-md transition-all duration-200" data-testid={`card-history-${item.id}`}>
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2 flex-1">
                      <span className="text-lg">{getCategoryIcon(item.category)}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold line-clamp-1" data-testid={`text-history-title-${item.id}`}>
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span className="capitalize">{item.category}</span>
                          <span>•</span>
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-muted-foreground" data-testid={`text-history-date-${item.id}`}>
                        {formattedDate}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}

          {profileData.recentActivity.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No activity yet. Create your first intent!</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
