import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Users, 
  Clock, 
  Navigation,
  Eye,
  CheckCircle,
  AlertCircle,
  Play,
  Pause,
  Square,
  Share2,
  MessageCircle,
  Camera,
  Settings
} from 'lucide-react';

interface LiveActivity {
  id: string;
  title: string;
  location: string;
  status: 'starting' | 'active' | 'ending' | 'completed';
  startTime: string;
  duration: number; // in minutes
  participants: {
    id: string;
    name: string;
    avatar: string;
    status: 'on-way' | 'arrived' | 'active' | 'left';
    lastSeen: string;
    location?: {
      lat: number;
      lng: number;
      accuracy: number;
    };
  }[];
  checkIns: {
    id: string;
    userId: string;
    userName: string;
    message: string;
    timestamp: string;
    location?: string;
    photo?: string;
  }[];
  isHost: boolean;
  liveViewers: number;
}

export const LiveActivityTracker: React.FC = () => {
  const { toast } = useToast();
  const [selectedActivity, setSelectedActivity] = useState<LiveActivity | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [checkIns, setCheckIns] = useState([
    {
      id: 'checkin_1',
      userId: 'user1',
      userName: 'You',
      message: 'Just arrived! The courts look great today 🏸',
      timestamp: '2024-01-15T07:05:00Z',
      location: 'Court 2, Powai Sports Complex'
    },
    {
      id: 'checkin_2',
      userId: 'user2',
      userName: 'Rahul Mehta',
      message: 'Warming up now! Ready for some intense games',
      timestamp: '2024-01-15T07:15:00Z',
      location: 'Court 2, Powai Sports Complex'
    },
    {
      id: 'checkin_3',
      userId: 'user3',
      userName: 'Priya Sharma',
      message: 'Running 10 mins late, traffic is crazy! 🚗',
      timestamp: '2024-01-15T07:35:00Z'
    }
  ]);

  // Sample live activity data
  const sampleActivity: LiveActivity = {
    id: 'live_1',
    title: 'Morning Badminton Session',
    location: 'Powai Sports Complex',
    status: 'active',
    startTime: '2024-01-15T07:00:00Z',
    duration: 90,
    participants: [
      {
        id: 'user1',
        name: 'You',
        avatar: 'https://i.pravatar.cc/150?img=1',
        status: 'active',
        lastSeen: '2024-01-15T07:45:00Z',
        location: { lat: 19.1258, lng: 72.9160, accuracy: 10 }
      },
      {
        id: 'user2',
        name: 'Rahul Mehta',
        avatar: 'https://i.pravatar.cc/150?img=2',
        status: 'active',
        lastSeen: '2024-01-15T07:44:00Z',
        location: { lat: 19.1260, lng: 72.9162, accuracy: 15 }
      },
      {
        id: 'user3',
        name: 'Priya Sharma',
        avatar: 'https://i.pravatar.cc/150?img=3',
        status: 'on-way',
        lastSeen: '2024-01-15T07:40:00Z',
        location: { lat: 19.1200, lng: 72.9100, accuracy: 20 }
      }
    ],
    checkIns: checkIns,
    isHost: true,
    liveViewers: 12
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Simulate live activity when component mounts
    setSelectedActivity(sampleActivity);
  }, []);

  // Add interactive functions
  const handleStartTracking = () => {
    setSelectedActivity(sampleActivity);
    setIsTracking(true);
    toast({
      title: "Live Tracking Started! 📍",
      description: "You're now tracking the badminton session",
    });
  };

  const handleStopTracking = () => {
    setIsTracking(false);
    toast({
      title: "Tracking Stopped",
      description: "Live tracking has been disabled",
    });
  };

  const handleCheckIn = () => {
    const newCheckIn = {
      id: `checkin_${Date.now()}`,
      userId: 'user1',
      userName: 'You',
      message: 'Having a great time! 🎾',
      timestamp: new Date().toISOString(),
      location: sampleActivity.location
    };
    
    setCheckIns(prev => [newCheckIn, ...prev]);
    
    toast({
      title: "Check-in Posted! ✅",
      description: "Your update has been shared with participants",
    });
  };

  const handleShareLocation = () => {
    toast({
      title: "Location Shared 📍",
      description: "Your location has been shared with the group",
    });
  };

  const handleTakePhoto = () => {
    toast({
      title: "Photo Capture 📸",
      description: "Opening camera to capture moment",
    });
  };

  const handleJoinActivity = () => {
    setSelectedActivity({
      ...sampleActivity,
      participants: [
        ...sampleActivity.participants,
        {
          id: 'new_user',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=1',
          status: 'on-way',
          lastSeen: new Date().toISOString(),
          location: { lat: 19.1200, lng: 72.9100, accuracy: 20 }
        }
      ]
    });
    
    toast({
      title: "Joined Activity! 🎉",
      description: "You're now part of the live session",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'starting': return 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'active': return 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400';
      case 'ending': return 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400';
      case 'completed': return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getParticipantStatus = (status: string) => {
    switch (status) {
      case 'on-way': return { icon: <Navigation className="w-3 h-3" />, color: 'text-blue-500', label: 'On the way' };
      case 'arrived': return { icon: <CheckCircle className="w-3 h-3" />, color: 'text-green-500', label: 'Arrived' };
      case 'active': return { icon: <Play className="w-3 h-3" />, color: 'text-purple-500', label: 'Active' };
      case 'left': return { icon: <Square className="w-3 h-3" />, color: 'text-gray-500', label: 'Left' };
      default: return { icon: <AlertCircle className="w-3 h-3" />, color: 'text-gray-500', label: 'Unknown' };
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const getActivityDuration = () => {
    if (!selectedActivity) return '0:00';
    const start = new Date(selectedActivity.startTime);
    const now = currentTime;
    const diffMs = now.getTime() - start.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMins / 60);
    const minutes = diffMins % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}`;
  };

  if (!selectedActivity) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No Live Activities</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Join or start an activity to see live tracking and updates
            </p>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600" onClick={handleJoinActivity}>
              Find Activities
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live Activity Header */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <Badge className={`${getStatusColor(selectedActivity.status)} border-0`}>
                {selectedActivity.status.toUpperCase()}
              </Badge>
              <div className="flex items-center gap-1 text-white/80">
                <Eye className="w-4 h-4" />
                <span className="text-sm">{selectedActivity.liveViewers} watching</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-white">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          
          <h2 className="text-xl font-bold mb-2">{selectedActivity.title}</h2>
          <div className="flex items-center gap-4 text-white/90">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{selectedActivity.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{getActivityDuration()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">{selectedActivity.participants.length} participants</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Participants Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-500" />
            Live Participant Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {selectedActivity.participants.map((participant) => {
              const statusInfo = getParticipantStatus(participant.status);
              return (
                <div key={participant.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={participant.avatar} />
                      <AvatarFallback>{participant.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{participant.name}</p>
                      <div className="flex items-center gap-1">
                        <span className={statusInfo.color}>{statusInfo.icon}</span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          {statusInfo.label} • Last seen {formatTime(participant.lastSeen)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Navigation className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Live Check-ins Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-green-500" />
            Live Updates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {checkIns.slice().reverse().map((checkIn) => (
              <div key={checkIn.id} className="flex gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{checkIn.userName}</span>
                    <span className="text-xs text-gray-500">{formatTime(checkIn.timestamp)}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">{checkIn.message}</p>
                  {checkIn.location && (
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="w-3 h-3" />
                      <span>{checkIn.location}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Quick Check-in */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
            <p className="text-sm font-medium mb-3">Quick Check-in</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="text-xs" onClick={handleCheckIn}>
                👍 All good here!
              </Button>
              <Button variant="outline" size="sm" className="text-xs" onClick={handleShareLocation}>
                🏃‍♂️ On my way
              </Button>
              <Button variant="outline" size="sm" className="text-xs" onClick={handleCheckIn}>
                ⏰ Running late
              </Button>
              <Button variant="outline" size="sm" className="text-xs" onClick={handleTakePhoto}>
                📷 Share photo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Host Controls */}
      {selectedActivity.isHost && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-orange-500" />
              Host Controls
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant={isTracking ? "default" : "outline"}
                onClick={isTracking ? handleStopTracking : handleStartTracking}
                className="flex items-center gap-2"
              >
                {isTracking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isTracking ? 'Pause Tracking' : 'Start Tracking'}
              </Button>
              
              <Button variant="outline" className="flex items-center gap-2" onClick={handleCheckIn}>
                <MessageCircle className="w-4 h-4" />
                Send Update
              </Button>
              
              <Button variant="outline" className="flex items-center gap-2" onClick={handleTakePhoto}>
                <Camera className="w-4 h-4" />
                Take Photo
              </Button>
              
              <Button variant="destructive" className="flex items-center gap-2" onClick={handleStopTracking}>
                <Square className="w-4 h-4" />
                End Activity
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};