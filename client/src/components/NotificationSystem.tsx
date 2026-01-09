import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  BellOff, 
  MapPin, 
  Users, 
  Calendar, 
  Trophy, 
  Heart,
  MessageCircle,
  Zap,
  Settings,
  Check,
  X,
  Clock
} from 'lucide-react';

interface NotificationSettings {
  activityReminders: boolean;
  nearbyActivities: boolean;
  friendUpdates: boolean;
  achievements: boolean;
  groupMessages: boolean;
  liveUpdates: boolean;
  marketingUpdates: boolean;
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

interface Notification {
  id: string;
  type: 'activity' | 'social' | 'achievement' | 'reminder' | 'live' | 'message';
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionRequired?: boolean;
  avatar?: string;
  category?: string;
}

export const NotificationSystem: React.FC = () => {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>({
    activityReminders: true,
    nearbyActivities: true,
    friendUpdates: true,
    achievements: true,
    groupMessages: true,
    liveUpdates: true,
    marketingUpdates: false,
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '08:00'
    }
  });
  const [showSettings, setShowSettings] = useState(false);

  // Sample notifications
  const sampleNotifications: Notification[] = [
    {
      id: '1',
      type: 'activity',
      title: 'Activity Starting Soon!',
      message: 'Badminton game at Powai Sports Complex starts in 15 minutes',
      time: '2 mins ago',
      read: false,
      actionRequired: true,
      avatar: 'https://i.pravatar.cc/150?img=1',
      category: 'sports'
    },
    {
      id: '2',
      type: 'social',
      title: 'New Connection Request',
      message: 'Priya Sharma wants to connect with you',
      time: '5 mins ago',
      read: false,
      actionRequired: true,
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      id: '3',
      type: 'achievement',
      title: 'Achievement Unlocked!',
      message: 'You earned "Social Butterfly" - Connected with 20 people',
      time: '1 hour ago',
      read: false,
      avatar: undefined
    },
    {
      id: '4',
      type: 'live',
      title: 'Live Activity Nearby',
      message: 'Coffee meetup happening 500m away - 3 people joined',
      time: '2 hours ago',
      read: true,
      actionRequired: false,
      avatar: 'https://i.pravatar.cc/150?img=3',
      category: 'hangout'
    },
    {
      id: '5',
      type: 'reminder',
      title: 'Daily Challenge',
      message: 'Complete 1 more activity to finish today\'s challenge',
      time: '3 hours ago',
      read: true
    }
  ];

  useEffect(() => {
    setNotifications(sampleNotifications);
  }, []);

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'activity':
        return <Calendar className="w-5 h-5 text-blue-500" />;
      case 'social':
        return <Users className="w-5 h-5 text-green-500" />;
      case 'achievement':
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 'reminder':
        return <Clock className="w-5 h-5 text-purple-500" />;
      case 'live':
        return <Zap className="w-5 h-5 text-red-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-indigo-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
    
    toast({
      title: "Marked as Read",
      description: "Notification marked as read",
    });
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    
    toast({
      title: "All Notifications Read",
      description: "All notifications have been marked as read",
    });
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    
    toast({
      title: "Notification Deleted",
      description: "Notification has been removed",
    });
  };

  const handleAcceptAction = (notification: Notification) => {
    if (notification.type === 'social') {
      toast({
        title: "Connection Accepted! 👥",
        description: "You are now connected with " + notification.message.split(' ')[0],
      });
    } else if (notification.type === 'activity') {
      toast({
        title: "Joined Activity! 🎉",
        description: "You've joined the activity. See you there!",
      });
    }
    markAsRead(notification.id);
  };

  const handleDeclineAction = (notification: Notification) => {
    if (notification.type === 'social') {
      toast({
        title: "Connection Declined",
        description: "Connection request has been declined",
      });
    } else if (notification.type === 'activity') {
      toast({
        title: "Activity Declined",
        description: "You've declined the activity invitation",
      });
    }
    deleteNotification(notification.id);
  };

  const handleSettingChange = (key: keyof NotificationSettings, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    
    toast({
      title: "Settings Updated",
      description: `${key.replace(/([A-Z])/g, ' $1')} ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (showSettings) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Notification Settings
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowSettings(false)}
              >
                Back
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Notification Types */}
            <div className="space-y-4">
              <h4 className="font-semibold">Notification Types</h4>
              
              {[
                { key: 'activityReminders', label: 'Activity Reminders', description: 'Get notified before your activities start' },
                { key: 'nearbyActivities', label: 'Nearby Activities', description: 'Discover activities happening around you' },
                { key: 'friendUpdates', label: 'Friend Updates', description: 'See when friends join activities or connect' },
                { key: 'achievements', label: 'Achievements', description: 'Celebrate your accomplishments and milestones' },
                { key: 'groupMessages', label: 'Group Messages', description: 'Stay updated with your activity groups' },
                { key: 'liveUpdates', label: 'Live Updates', description: 'Real-time activity status and participant changes' },
                { key: 'marketingUpdates', label: 'Marketing Updates', description: 'App updates, new features, and promotional content' }
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{setting.label}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{setting.description}</p>
                  </div>
                  <Switch 
                    checked={settings[setting.key as keyof NotificationSettings] as boolean}
                    onCheckedChange={(checked) => handleSettingChange(setting.key as keyof NotificationSettings, checked)}
                  />
                </div>
              ))}
            </div>

            {/* Quiet Hours */}
            <div className="space-y-4">
              <h4 className="font-semibold">Quiet Hours</h4>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">Enable Quiet Hours</span>
                  <Switch 
                    checked={settings.quietHours.enabled}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        quietHours: { ...prev.quietHours, enabled: checked }
                      }))
                    }
                  />
                </div>
                
                {settings.quietHours.enabled && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-600 dark:text-gray-400">Start Time</label>
                      <input 
                        type="time" 
                        value={settings.quietHours.start}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            quietHours: { ...prev.quietHours, start: e.target.value }
                          }))
                        }
                        className="w-full p-2 border rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 dark:text-gray-400">End Time</label>
                      <input 
                        type="time" 
                        value={settings.quietHours.end}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            quietHours: { ...prev.quietHours, end: e.target.value }
                          }))
                        }
                        className="w-full p-2 border rounded-md text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-500" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white text-xs px-2 py-1">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Mark all read
                </Button>
              )}
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowSettings(true)}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {notifications.length === 0 ? (
            <div className="text-center py-8">
              <BellOff className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 dark:text-gray-400">No notifications yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">We'll notify you when something interesting happens!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div 
                  key={notification.id}
                  className={`p-4 rounded-lg border transition-all ${
                    notification.read 
                      ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
                      : 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {notification.avatar ? (
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={notification.avatar} />
                          <AvatarFallback>{notification.title[0]}</AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                          {getNotificationIcon(notification.type)}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{notification.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                            {notification.time}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="w-8 h-8 p-0"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                            className="w-8 h-8 p-0 text-red-500 hover:text-red-600"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {notification.actionRequired && (
                        <div className="flex gap-2 mt-3">
                          <Button 
                            size="sm" 
                            className="text-xs h-7"
                            onClick={() => handleAcceptAction(notification)}
                          >
                            {notification.type === 'social' ? 'Accept' : 'Join Now'}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs h-7"
                            onClick={() => handleDeclineAction(notification)}
                          >
                            {notification.type === 'social' ? 'Decline' : 'Remind Later'}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center gap-2 h-12" onClick={() => toast({ title: "Finding Nearby", description: "Searching for activities and people near you..." })}>
              <MapPin className="w-4 h-4" />
              Find Nearby
            </Button>
            <Button variant="outline" className="flex items-center gap-2 h-12" onClick={() => toast({ title: "Invite Friends", description: "Opening contacts to invite friends..." })}>
              <Users className="w-4 h-4" />
              Invite Friends
            </Button>
            <Button variant="outline" className="flex items-center gap-2 h-12" onClick={() => toast({ title: "Plan Activity", description: "Opening activity planner..." })}>
              <Calendar className="w-4 h-4" />
              Plan Activity
            </Button>
            <Button variant="outline" className="flex items-center gap-2 h-12" onClick={() => toast({ title: "Favorites", description: "Showing your favorite activities and places..." })}>
              <Heart className="w-4 h-4" />
              Favorites
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};