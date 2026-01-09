import React, { useState } from "react";
import { MapPin, Navigation, Users, Clock, MessageCircle, Phone, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface NearbyUser {
  id: string;
  name: string;
  avatar: string;
  distance: number;
  activity: string;
  status: "online" | "active" | "away";
  location: string;
  connected?: boolean;
}

interface NearbyActivity {
  id: string;
  title: string;
  category: string;
  distance: number;
  participants: number;
  maxParticipants: number;
  startsIn: number; // minutes
  location: string;
  creator: string;
  joined?: boolean;
}

const dummyNearbyUsers: NearbyUser[] = [
  {
    id: "1",
    name: "Priya Singh",
    avatar: "https://i.pravatar.cc/150?img=1",
    distance: 0.3,
    activity: "Looking for badminton partner",
    status: "online",
    location: "Phoenix Mall"
  },
  {
    id: "2", 
    name: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=2",
    distance: 0.7,
    activity: "Studying at cafe",
    status: "active", 
    location: "CCD Lower Parel"
  },
  {
    id: "3",
    name: "Ananya Patel",
    avatar: "https://i.pravatar.cc/150?img=3",
    distance: 1.2,
    activity: "Free for hangout",
    status: "online",
    location: "Linking Road"
  }
];

const dummyNearbyActivities: NearbyActivity[] = [
  {
    id: "1",
    title: "Cricket at Oval Maidan",
    category: "sports",
    distance: 0.5,
    participants: 8,
    maxParticipants: 11,
    startsIn: 25,
    location: "Oval Maidan",
    creator: "Sports Club Mumbai"
  },
  {
    id: "2",
    title: "Study group - CA Finals",
    category: "study", 
    distance: 0.8,
    participants: 4,
    maxParticipants: 6,
    startsIn: 45,
    location: "Mumbai University Library",
    creator: "CA Study Circle"
  },
  {
    id: "3",
    title: "Food crawl in Bandra",
    category: "hangout",
    distance: 2.1,
    participants: 6,
    maxParticipants: 10,
    startsIn: 60,
    location: "Bandra West",
    creator: "Foodie Gang"
  }
];

export function NearbySection() {
  const { toast } = useToast();
  const [nearbyUsers, setNearbyUsers] = useState<NearbyUser[]>(dummyNearbyUsers);
  const [nearbyActivities, setNearbyActivities] = useState<NearbyActivity[]>(dummyNearbyActivities);

  const handleConnect = (userId: string, userName: string) => {
    setNearbyUsers(prev => 
      prev.map(user => 
        user.id === userId 
          ? { ...user, connected: true }
          : user
      )
    );
    
    toast({
      title: "Connection Sent! 🎉",
      description: `Connection request sent to ${userName}. They'll be notified!`,
    });
  };

  const handleMessage = (userId: string, userName: string) => {
    toast({
      title: "Opening Chat 💬",
      description: `Starting conversation with ${userName}...`,
    });
    
    // In a real app, this would open a chat interface
    setTimeout(() => {
      toast({
        title: "Chat Ready!",
        description: `You can now chat with ${userName}`,
      });
    }, 1000);
  };

  const handleJoinActivity = (activityId: string, activityTitle: string) => {
    setNearbyActivities(prev => 
      prev.map(activity => 
        activity.id === activityId 
          ? { 
              ...activity, 
              joined: true,
              participants: activity.participants + 1 
            }
          : activity
      )
    );
    
    toast({
      title: "Joined Activity! 🚀",
      description: `You've joined "${activityTitle}". Get ready for fun!`,
    });
  };

  const handleGetDirections = (location: string) => {
    toast({
      title: "Opening Directions 🗺️",
      description: `Getting directions to ${location}...`,
    });
    
    // In a real app, this would open maps with directions
    setTimeout(() => {
      toast({
        title: "Directions Ready!",
        description: "Follow the route to reach your destination",
      });
    }, 1000);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "active": return "bg-blue-500"; 
      case "away": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "sports": return "🏏";
      case "study": return "📚";
      case "hangout": return "🍕";
      case "travel": return "✈️";
      default: return "💬";
    }
  };

  return (
    <div className="space-y-6">
      {/* Nearby Users */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Users className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">People Near You</h2>
          <Badge variant="secondary" className="text-xs">
            {nearbyUsers.length} nearby
          </Badge>
        </div>

        <div className="space-y-3">
          {nearbyUsers.map((user) => (
            <Card key={user.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(user.status)} rounded-full border-2 border-background`} />
                  </div>
                  <div>
                    <h3 className="font-medium">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.activity}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{user.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-medium text-primary mb-2">
                    <Navigation className="h-4 w-4" />
                    {user.distance} km
                  </div>
                  {user.connected ? (
                    <div className="space-y-1">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-xs w-full"
                        onClick={() => handleMessage(user.id, user.name)}
                      >
                        <MessageCircle className="w-3 h-3 mr-1" />
                        Chat
                      </Button>
                      <div className="flex items-center gap-1 text-green-600 text-xs">
                        <CheckCircle className="w-3 h-3" />
                        <span>Connected</span>
                      </div>
                    </div>
                  ) : (
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-xs"
                      onClick={() => handleConnect(user.id, user.name)}
                    >
                      Connect
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Nearby Activities */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Activities Near You</h2>
          <Badge variant="secondary" className="text-xs">
            {nearbyActivities.length} happening
          </Badge>
        </div>

        <div className="space-y-3">
          {nearbyActivities.map((activity) => (
            <Card key={activity.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{getCategoryIcon(activity.category)}</span>
                    <h3 className="font-medium">{activity.title}</h3>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{activity.participants}/{activity.maxParticipants}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>Starts in {activity.startsIn}m</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Navigation className="h-4 w-4" />
                      <span>{activity.distance} km</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{activity.location}</span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-1">
                    by {activity.creator}
                  </p>
                </div>
                
                <div className="flex flex-col gap-2">
                  {activity.joined ? (
                    <div className="space-y-1">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-xs"
                        onClick={() => handleGetDirections(activity.location)}
                      >
                        Get Directions
                      </Button>
                      <div className="flex items-center gap-1 text-green-600 text-xs">
                        <CheckCircle className="w-3 h-3" />
                        <span>Joined</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Button 
                        size="sm" 
                        className="text-xs"
                        onClick={() => handleJoinActivity(activity.id, activity.title)}
                        disabled={activity.participants >= activity.maxParticipants}
                      >
                        {activity.participants >= activity.maxParticipants ? 'Full' : 'Join Now'}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-xs"
                        onClick={() => handleGetDirections(activity.location)}
                      >
                        Get Directions
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}