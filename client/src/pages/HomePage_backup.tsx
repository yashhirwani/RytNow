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
import { Search, MapPin, Zap, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  user?: {
    name: string;
    avatar?: string;
  };
}

// Dummy data for RytNow app
const dummyIntents: Intent[] = [
  {
    id: "1",
    userId: "user1",
    title: "Anyone up for badminton in 30 min at XYZ court?",
    category: "sports",
    location: "Powai, Mumbai",
    time: "30 minutes",
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 50 * 60 * 1000).toISOString(),
    participantCount: 2,
    joinedUserIds: ["user2", "user3"],
    user: {
      name: "Riya Patel",
      avatar: "https://i.pravatar.cc/150?img=1"
    }
  },
  {
    id: "2", 
    userId: "user2",
    title: "Stuck in rain near Ghatkopar — anyone sharing Uber?",
    category: "travel",
    location: "Ghatkopar, Mumbai",
    time: "15 minutes",
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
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
  },
  {
    id: "4",
    userId: "user4",
    title: "Pizza party at my place! Who's in?",
    category: "hangout",
    location: "Andheri, Mumbai", 
    time: "1 hour",
    createdAt: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 59 * 60 * 1000).toISOString(),
    participantCount: 5,
    joinedUserIds: ["user1", "user2", "user3", "user7", "user8"],
    user: {
      name: "Priya Sharma",
      avatar: "https://i.pravatar.cc/150?img=4"
    }
  },
  {
    id: "5",
    userId: "user5",
    title: "Study group for Data Structures exam tomorrow",
    category: "study", 
    location: "IIT Bombay Library",
    time: "2 hours",
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 120 * 60 * 1000).toISOString(),
    participantCount: 0,
    joinedUserIds: [],
    user: {
      name: "Raj Mehta",
      avatar: "https://i.pravatar.cc/150?img=5"
    }
  }
];

export default function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [createGroupDialogOpen, setCreateGroupDialogOpen] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState<Intent | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<IntentCategory | "all">("all");
  const [activeTab, setActiveTab] = useState<"home" | "create" | "groups" | "profile">("home");

  // Auto-open create dialog when navigating to /create
  useEffect(() => {
    if (location.pathname === '/create') {
      setCreateDialogOpen(true);
      setActiveTab("create");
    }
  }, [location.pathname]);

  const handleTabChange = (tab: "home" | "create" | "groups" | "profile") => {
    setActiveTab(tab);
    if (tab === "create") {
      setCreateDialogOpen(true);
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
    console.log("Joining intent:", intentId);
    // This will be connected to the backend later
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
        // Navigate to the new group
        navigate(`/groups/${result.group._id}/chat`);
      }
    } catch (error) {
      console.error("Error creating group:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-background/60 pb-24">
      {/* Header */}
      <div className="fixed top-0 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-md">
        <div className="bg-card/95 backdrop-blur-xl shadow-lg border-b border-border rounded-b-3xl">
          <div className="px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">RytNow</h1>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <LiveIndicator />
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search intents or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-muted/50 border-border rounded-2xl text-base placeholder:text-muted-foreground focus:bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content with top padding for fixed header */}
      <div className="pt-40">
        {/* Filter Bar */}
        <div className="max-w-md mx-auto px-6 py-4">
          <FilterBar 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Intent Feed */}
        <div className="max-w-md mx-auto px-6 pb-4">
        <div className="space-y-6">
          {filteredIntents.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-muted to-muted/80 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground mb-2 text-lg font-medium">No intents found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredIntents.map((intent) => {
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
            })
          )}
        </div>
        </div>

        {/* Floating Action Button */}
        <FloatingActionButton onClick={() => setCreateDialogOpen(true)} />

        {/* Create Intent Dialog */}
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

        {/* Create Group Dialog */}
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
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}