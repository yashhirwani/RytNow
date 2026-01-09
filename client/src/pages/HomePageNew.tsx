import { useState, useEffect } from "react";
import { IntentCard, type IntentCategory } from "@/components/IntentCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { CreateIntentDialog } from "@/components/CreateIntentDialog";
import { CreateGroupDialog } from "@/components/CreateGroupDialog";
import { FilterBar } from "@/components/FilterBar";
import { LiveIndicator } from "@/components/LiveIndicator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BottomNav } from "@/components/BottomNav";
import { NearbySection } from "@/components/NearbySection";
import { Search, MapPin, Zap, Users, Activity, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useLocation } from "react-router-dom";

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
  user: {
    name: string;
    avatar: string;
  };
}

// Smart Activity Suggestions Component
const SmartSuggestions = () => {
  const suggestions = [
    {
      id: 1,
      title: "Perfect Weather for Outdoor Photography",
      description: "23°C, clear skies - ideal conditions detected",
      icon: <Star className="w-5 h-5 text-yellow-500" />,
      category: "activity",
      timeLeft: "2 hours of golden hour left",
      participants: 3
    },
    {
      id: 2,
      title: "Coffee Study Session Match",
      description: "Based on your Computer Science interests",
      icon: <Users className="w-5 h-5 text-blue-500" />,
      category: "study",
      timeLeft: "Starting in 30 mins",
      participants: 2
    },
    {
      id: 3,
      title: "Weekend Hiking Group",
      description: "Your fitness level matches this group",
      icon: <Activity className="w-5 h-5 text-green-500" />,
      category: "fitness",
      timeLeft: "Tomorrow 6 AM",
      participants: 8
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-purple-500" />
        <h3 className="text-lg font-semibold">Smart Suggestions</h3>
        <Badge variant="secondary" className="text-xs">AI Powered</Badge>
      </div>
      
      {suggestions.map((suggestion) => (
        <Card key={suggestion.id} className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                {suggestion.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1">{suggestion.title}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{suggestion.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-purple-600 dark:text-purple-400">{suggestion.timeLeft}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{suggestion.participants} interested</span>
                    <Button size="sm" className="h-6 px-3 text-xs">
                      Join
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<IntentCategory | "all">("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [createGroupDialogOpen, setCreateGroupDialogOpen] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"home" | "groups" | "profile" | "create">("home");
  const [currentView, setCurrentView] = useState("discover");
  const navigate = useNavigate();
  const location = useLocation();

  // Sample dummy data - same as before
  const dummyIntents: Intent[] = [
    {
      id: "1",
      userId: "user1",
      title: "Looking for someone to play badminton at 6 PM",
      category: "sports",
      location: "Powai Sports Complex, Mumbai",
      time: "30 minutes",
      createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
      participantCount: 2,
      joinedUserIds: ["user2", "user3"],
      user: {
        name: "Rahul Mehta",
        avatar: "https://i.pravatar.cc/150?img=1"
      }
    },
    {
      id: "2",
      userId: "user2",
      title: "Quick gym session before dinner?",
      category: "hangout",
      location: "Gold's Gym, Andheri",
      time: "30 minutes",
      createdAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
      participantCount: 1,
      joinedUserIds: ["user4"],
      user: {
        name: "Aarav Shah",
        avatar: "https://i.pravatar.cc/150?img=2"
      }
    },
    {
      id: "3",
      userId: "user3", 
      title: "Want to brainstorm AI ideas over coffee?",
      category: "hangout",
      location: "Bandra, Mumbai",
      time: "45 minutes",
      createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() + 43 * 60 * 1000).toISOString(),
      participantCount: 3,
      joinedUserIds: ["user1", "user5", "user6"],
      user: {
        name: "Yash Hirwani",
        avatar: "https://i.pravatar.cc/150?img=3"
      }
    }
  ];

  useEffect(() => {
    if (location.pathname === "/create") {
      setCreateDialogOpen(true);
    }
  }, [location.pathname]);

  const handleTabChange = (tab: "home" | "groups" | "profile" | "create") => {
    setActiveTab(tab);
    if (tab === "groups") {
      navigate("/groups");
    } else if (tab === "profile") {
      navigate("/profile");
    }
  };

  const filteredIntents = dummyIntents.filter((intent) => {
    const matchesSearch = intent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         intent.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || intent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleJoinIntent = (intentId: string) => {
    console.log("Joining intent:", intentId);
  };

  const handleCreateGroup = (intentId: string) => {
    const intent = dummyIntents.find(i => i.id === intentId);
    if (intent) {
      setSelectedIntent(intent);
      setCreateGroupDialogOpen(true);
    }
  };

  const handleGroupCreate = async (groupData: any) => {
    try {
      const response = await fetch("/api/groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(groupData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Group created:", result);
        navigate(`/groups/${result.group._id}/chat`);
      }
    } catch (error) {
      console.error("Error creating group:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-6 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              RytNow
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <LiveIndicator />
            <ThemeToggle />
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search activities or places..."
            className="pl-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger value="discover" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="nearby" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Nearby
            </TabsTrigger>
            <TabsTrigger value="smart" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Smart
            </TabsTrigger>
            <TabsTrigger value="live" className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              Live
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-6">
            {/* Filter Bar */}
            <FilterBar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            {/* Intent Cards */}
            <div className="grid gap-4">
              {filteredIntents.map((intent) => {
                const minutesRemaining = Math.max(0, Math.floor((new Date(intent.expiresAt).getTime() - Date.now()) / (1000 * 60)));
                const isExpiringSoon = minutesRemaining <= 15;
                
                return (
                  <IntentCard
                    key={intent.id}
                    id={intent.id}
                    title={intent.title}
                    location={intent.location}
                    time={intent.time}
                    category={intent.category}
                    participantCount={intent.participantCount}
                    minutesRemaining={minutesRemaining}
                    isExpiringSoon={isExpiringSoon}
                    onJoin={() => handleJoinIntent(intent.id)}
                    onCreateGroup={() => handleCreateGroup(intent.id)}
                    joined={false}
                  />
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="nearby" className="space-y-6">
            <NearbySection />
          </TabsContent>

          <TabsContent value="smart" className="space-y-6">
            <SmartSuggestions />
          </TabsContent>

          <TabsContent value="live" className="space-y-6">
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Live Activities</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                See what's happening right now around you
              </p>
              <Button variant="outline" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                Enable Location for Live Updates
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton onClick={() => setCreateDialogOpen(true)} />

      {/* Dialogs */}
      <CreateIntentDialog 
        open={createDialogOpen}
        onOpenChange={(open) => {
          setCreateDialogOpen(open);
          if (!open && location.pathname === '/create') {
            navigate('/');
            setActiveTab("home");
          }
        }}
      />

      {selectedIntent && (
        <CreateGroupDialog
          intentId={selectedIntent.id}
          intentTitle={selectedIntent.title}
          intentCategory={selectedIntent.category}
          intentLocation={selectedIntent.location}
          open={createGroupDialogOpen}
          onOpenChange={setCreateGroupDialogOpen}
          onCreateGroup={handleGroupCreate}
        />
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}