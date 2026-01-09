import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { LiveIndicator } from "@/components/LiveIndicator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { API_ENDPOINTS } from "@/lib/api";
import { Search, MessageCircle, Users, MapPin, Clock, ChevronRight, Dumbbell, BookOpen, Plane, Coffee, Hash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

interface Group {
  _id: string;
  name: string;
  description: string;
  memberCount: number;
  lastActivity: Date | string;
  category: "sports" | "study" | "travel" | "hangout" | "other";
  location?: string;
  isActive: boolean;
  avatar?: string;
  createdFrom?: string;
  members: string[];
  createdBy: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export default function GroupsPage() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState<Group[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  // Fetch groups from API
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.groups);
        const data = await response.json();
        setGroups(data);
      } catch (error) {
        console.error('Error fetching groups:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  const categories = [
    { value: "all", label: "All", emoji: "🌟" },
    { value: "sports", label: "Sports", emoji: "🏸" },
    { value: "study", label: "Study", emoji: "📚" },
    { value: "travel", label: "Travel", emoji: "✈️" },
    { value: "hangout", label: "Hangout", emoji: "🍕" },
    { value: "other", label: "Other", emoji: "💬" }
  ];

  // Function to get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "sports":
        return <Dumbbell className="h-5 w-5 text-orange-500" />;
      case "study":
        return <BookOpen className="h-5 w-5 text-blue-500" />;
      case "travel":
        return <Plane className="h-5 w-5 text-green-500" />;
      case "hangout":
        return <Coffee className="h-5 w-5 text-purple-500" />;
      default:
        return <Hash className="h-5 w-5 text-gray-500" />;
    }
  };

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || group.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatLastActivity = (lastActivity: Date | string) => {
    const date = new Date(lastActivity);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  const categoryColors = {
    sports: "bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200",
    study: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200", 
    travel: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200",
    hangout: "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200",
    other: "bg-gray-100 dark:bg-gray-800/30 text-gray-800 dark:text-gray-200"
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-background/60">
        <div className="mx-auto max-w-md min-h-screen bg-card/95 shadow-xl flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading groups...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-background/60">
      {/* Mobile Container */}
      <div className="mx-auto max-w-md min-h-screen bg-card/95 shadow-xl flex flex-col">
        {/* Header */}
        <div className="bg-card/70 backdrop-blur-md border-b border-border/20 sticky top-0 z-10">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Groups
                </h1>
                <p className="text-gray-600 text-sm">Connect with your communities</p>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <LiveIndicator />
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/60 backdrop-blur-sm border-white/30 focus:bg-white/80"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  className={`shrink-0 ${
                    selectedCategory === category.value
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                      : "bg-white/60 hover:bg-white/80"
                  }`}
                >
                  <span className="mr-1">{category.emoji}</span>
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Groups List */}
        <div className="flex-1 overflow-y-auto px-4 pt-2 pb-24">{/* Added pb-24 for bottom nav space */}
        {filteredGroups.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No groups found</p>
            <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredGroups.map((group) => (
              <Card
                key={group._id}
                className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 transition-all duration-200 cursor-pointer"
                onClick={() => navigate(`/groups/${group._id}/chat`)}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(group.category)}
                        <div className="text-2xl">{group.avatar || "👥"}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold text-gray-800 truncate">{group.name}</h3>
                          {group.isActive && (
                            <div className="flex items-center gap-1 ml-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-xs text-green-600 font-medium">Active</span>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{group.description}</p>
                        
                        {group.location && (
                          <div className="flex items-center gap-1 mt-2">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-500">{group.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400 ml-2 shrink-0" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className={categoryColors[group.category]}>
                        {group.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{group.memberCount}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{formatLastActivity(group.lastActivity)}</span>
                    </div>
                  </div>

                  {group.createdFrom && (
                    <div className="mt-3 p-2 bg-blue-50 rounded-lg border-l-4 border-blue-300">
                      <p className="text-xs text-blue-700">
                        <span className="font-medium">Created from intent:</span> {group.createdFrom}
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
        </div>

        <BottomNav 
          activeTab="groups" 
          onTabChange={(tab) => {
            if (tab === 'home') {
              navigate('/');
            } else if (tab === 'create') {
              navigate('/create');
            } else if (tab === 'profile') {
              navigate('/profile');
            } else if (tab === 'groups') {
              // Already on groups page, no navigation needed
            }
          }} 
        />
      </div>
    </div>
  );
}