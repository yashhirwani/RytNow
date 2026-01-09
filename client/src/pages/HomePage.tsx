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
import { GamificationSystem } from "@/components/GamificationSystem";
import { VideoCallComponent } from "@/components/VideoCallComponent";
import { LiveActivityTracker } from "@/components/LiveActivityTracker";
import { NotificationSystem } from "@/components/NotificationSystem";
import { useToast } from "@/hooks/use-toast";
import { Search, MapPin, Zap, Users, Activity, Star, Phone, Trophy, Bell } from "lucide-react";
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
  const { toast } = useToast();
  
  const handleJoinSuggestion = (suggestion: any) => {
    toast({
      title: `Joined ${suggestion.title}! 🎉`,
      description: "You've been matched with this activity. Check your notifications for details.",
    });
  };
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
                    <Button size="sm" className="h-6 px-3 text-xs" onClick={() => handleJoinSuggestion(suggestion)}>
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
  const { toast } = useToast();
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
      setActiveTab("home");
    }
  }, [location.pathname]);

  const handleTabChange = (tab: "home" | "groups" | "profile" | "create") => {
    setActiveTab(tab);
    if (tab === "create") {
      setCreateDialogOpen(true);
      // Keep activeTab as "home" so the home tab stays highlighted
      setActiveTab("home");
    } else if (tab === "groups") {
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
    const intent = dummyIntents.find(i => i.id === intentId);
    toast({
      title: "Joined Activity! 🎉",
      description: `You've joined "${intent?.title}". Get ready for fun!`,
    });
  };

  const handleTabClick = (tabName: string) => {
    setCurrentView(tabName);
    toast({
      title: `${tabName.charAt(0).toUpperCase() + tabName.slice(1)} Tab`,
      description: `Switched to ${tabName} view`,
    });
  };

  const handleCreateGroup = (intentId: string) => {
    const intent = dummyIntents.find(i => i.id === intentId);
    setSelectedIntent(intent);
    setCreateGroupDialogOpen(true);
    toast({
      title: "Creating Group",
      description: "Setting up group for this activity...",
    });
  };

  const handleGroupCreate = (groupData: any) => {
    toast({
      title: "Group Created! 👥",
      description: `Successfully created group for ${groupData.title}`,
    });
    setCreateGroupDialogOpen(false);
    setSelectedIntent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-background/60 status-bar-safe">
      {/* Mobile Container */}
      <div className="mx-auto max-w-md min-h-screen bg-card/95 shadow-elevated flex flex-col">
        {/* Fixed Header */}
        <div className="bg-card/90 backdrop-blur-md border-b border-border/20 sticky top-0 z-10 shadow-sm">
          <div className="p-6 pb-6 mobile-padding">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-elevated">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent text-title">
                    RytNow
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Discover amazing activities</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 rounded-xl relative hover:bg-purple-100 dark:hover:bg-purple-900/20 shadow-sm"
                  onClick={() => setCurrentView("notifications")}
                >
                  <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-white text-[9px] font-bold">3</span>
                  </div>
                </Button>
                <LiveIndicator />
                <ThemeToggle />
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search activities or places..."
                className="pl-12 h-12 bg-white/60 backdrop-blur-sm border-white/30 focus:bg-white/80 rounded-xl text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Main Content Tabs */}
            <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
              <TabsList className="grid w-full grid-cols-6 h-20 bg-slate-800/95 backdrop-blur-sm border border-slate-700 rounded-2xl p-2 shadow-elevated">
                <TabsTrigger 
                  value="discover" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-slate-700/50 touch-target"
                >
                  <Zap className="w-5 h-5" />
                  <span className="text-xs font-semibold">Discover</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="nearby" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-slate-700/50 touch-target"
                >
                  <MapPin className="w-5 h-5" />
                  <span className="text-xs font-semibold">Nearby</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="smart" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-slate-700/50 touch-target"
                >
                  <Star className="w-5 h-5" />
                  <span className="text-xs font-semibold">Smart</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="calls" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-slate-700/50 touch-target"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-xs font-semibold">Calls</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="rewards" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-200 hover:bg-slate-700/50"
                >
                  <Trophy className="w-5 h-5" />
                  <span className="text-xs font-medium">XP</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="live" 
                  className="flex flex-col items-center justify-center gap-2 h-full rounded-xl text-slate-400 data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-200 hover:bg-slate-700/50"
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium">Live</span>
                  </div>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto pb-24 px-6 pt-6">
          <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
            <TabsContent value="discover" className="space-y-6 mt-0">
              {/* Filter Bar */}
              <FilterBar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              {/* Intent Cards */}
              <div className="space-y-4">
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

            <TabsContent value="nearby" className="space-y-6 mt-0">
              <NearbySection />
            </TabsContent>

            <TabsContent value="smart" className="space-y-6 mt-0">
              <SmartSuggestions />
            </TabsContent>

            <TabsContent value="calls" className="space-y-6 mt-0">
              <VideoCallComponent />
            </TabsContent>

            <TabsContent value="rewards" className="space-y-6 mt-0">
              <GamificationSystem />
            </TabsContent>

            <TabsContent value="live" className="space-y-6 mt-0">
              <LiveActivityTracker />
            </TabsContent>
          </Tabs>
        </div>        {/* Floating Action Button - positioned within mobile frame */}
        <div className="absolute bottom-20 right-4 z-30">
          <FloatingActionButton onClick={() => setCreateDialogOpen(true)} />
        </div>        {/* Notification System Modal */}
        {currentView === "notifications" && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-900 rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Notifications</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setCurrentView("discover")}
                >
                  ×
                </Button>
              </div>
              <div className="p-4">
                <NotificationSystem />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dialogs */}
      <CreateIntentDialog 
        open={createDialogOpen}
        onOpenChange={(open) => {
          setCreateDialogOpen(open);
          if (!open) {
            setActiveTab("home");
            if (location.pathname === '/create') {
              navigate('/');
            }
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