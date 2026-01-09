import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Users, MoreVertical, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { API_BASE_URL } from "@/lib/api";
import { connectSocket, disconnectSocket, joinGroup, leaveGroup, sendMessage, onNewMessage, offNewMessage } from "@/lib/socket";

interface Message {
  id: string;
  userId: string;
  userName: string;
  avatar?: string;
  content: string;
  timestamp: Date;
  type: "text" | "system";
}

interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

// Dynamic group data based on groupId
const getGroupInfo = (id: string) => {
  const groups = {
    "1": {
      id: "1",
      name: "Badminton Squad",
      description: "Regular badminton players at XYZ court",
      category: "sports",
      avatar: "🏸"
    },
    "2": {
      id: "2", 
      name: "Ghatkopar Commuters",
      description: "Share rides and travel tips",
      category: "travel",
      avatar: "🚗"
    },
    "3": {
      id: "3",
      name: "Study Buddies - CA",
      description: "CA exam preparation group",
      category: "study", 
      avatar: "📚"
    },
    "4": {
      id: "4",
      name: "Weekend Hikers",
      description: "Explore Mumbai's hiking trails",
      category: "travel",
      avatar: "🥾"
    }
  };
  
  return groups[id as keyof typeof groups] || groups["1"];
};

// Dynamic messages based on groupId
const getGroupMessages = (groupId: string): Message[] => {
  const messagesByGroup = {
    "1": [ // Badminton Squad
      {
        id: "1",
        userId: "system", 
        userName: "System",
        content: "Group created from intent: Anyone up for badminton in 30 min at XYZ court?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        type: "system" as const
      },
      {
        id: "2",
        userId: "user1",
        userName: "Riya Patel",
        avatar: "https://i.pravatar.cc/150?img=1",
        content: "Hey everyone! I'm at the court now. Anyone else coming?",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        type: "text" as const
      },
      {
        id: "3", 
        userId: "user2",
        userName: "Arjun Shah",
        avatar: "https://i.pravatar.cc/150?img=2",
        content: "On my way! Will be there in 10 minutes",
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        type: "text" as const
      }
    ],
    "2": [ // Ghatkopar Commuters
      {
        id: "1",
        userId: "system",
        userName: "System", 
        content: "Group created from intent: Stuck in rain near Ghatkopar — anyone sharing a cab?",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        type: "system" as const
      },
      {
        id: "2",
        userId: "user1",
        userName: "Amit Kumar",
        avatar: "https://i.pravatar.cc/150?img=5",
        content: "I can share a cab! Where are you heading?",
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        type: "text" as const
      }
    ],
    "3": [ // Study Buddies - CA
      {
        id: "1",
        userId: "system",
        userName: "System",
        content: "Group created for CA exam preparation",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        type: "system" as const
      },
      {
        id: "2", 
        userId: "user1",
        userName: "Sneha Gupta",
        avatar: "https://i.pravatar.cc/150?img=6",
        content: "Who's up for a study session this weekend?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        type: "text" as const
      }
    ],
    "4": [ // Weekend Hikers
      {
        id: "1",
        userId: "system",
        userName: "System",
        content: "Group created for weekend hiking adventures",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        type: "system" as const
      }
    ]
  };
  
  return messagesByGroup[groupId as keyof typeof messagesByGroup] || messagesByGroup["1"];
};

const dummyMembers: GroupMember[] = [
  { id: "user1", name: "Riya Patel", avatar: "https://i.pravatar.cc/150?img=1", isOnline: true },
  { id: "user2", name: "Arjun Shah", avatar: "https://i.pravatar.cc/150?img=2", isOnline: true },
  { id: "user3", name: "Priya Sharma", avatar: "https://i.pravatar.cc/150?img=3", isOnline: false, lastSeen: new Date(Date.now() - 15 * 60 * 1000) },
  { id: "user4", name: "Rahul Mehta", avatar: "https://i.pravatar.cc/150?img=4", isOnline: true },
  { id: "user5", name: "Sneha Gupta", avatar: "https://i.pravatar.cc/150?img=5", isOnline: false, lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { id: "user6", name: "Vikram Singh", avatar: "https://i.pravatar.cc/150?img=6", isOnline: true },
  { id: "current", name: "You", isOnline: true }
];

export default function GroupChatPage() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showMembers, setShowMembers] = useState(false);
  const [groupInfo, setGroupInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = "current-user";

  // Connect to socket and join group
  useEffect(() => {
    connectSocket();
    if (groupId) {
      joinGroup(groupId);
    }

    // Listen for new messages
    onNewMessage((message: Message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      if (groupId) {
        leaveGroup(groupId);
      }
      offNewMessage();
      disconnectSocket();
    };
  }, [groupId]);

  // Fetch group info and messages
  useEffect(() => {
    const fetchGroupData = async () => {
      if (!groupId) return;
      
      try {
        setLoading(true);
        
        // Fetch group info
        const groupResponse = await fetch(`${API_BASE_URL}/api/groups/${groupId}`);
        if (groupResponse.ok) {
          const group = await groupResponse.json();
          setGroupInfo(group);
        }

        // Fetch messages
        const messagesResponse = await fetch(`${API_BASE_URL}/api/groups/${groupId}/messages`);
        if (messagesResponse.ok) {
          const groupMessages = await messagesResponse.json();
          setMessages(groupMessages);
        }
      } catch (error) {
        console.error("Error fetching group data:", error);
        // Fallback to dummy data
        setGroupInfo(getGroupInfo(groupId || "1"));
        setMessages(getGroupMessages(groupId || "1"));
      } finally {
        setLoading(false);
      }
    };

    fetchGroupData();
  }, [groupId]);

  const onlineMembers = dummyMembers.filter(m => m.isOnline);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !groupId) return;

    const tempMessage: Message = {
      id: Date.now().toString(),
      userId: currentUserId,
      userName: "You",
      content: newMessage.trim(),
      timestamp: new Date(),
      type: "text"
    };

    // Optimistically add message to UI
    setMessages(prev => [...prev, tempMessage]);
    setNewMessage("");

    try {
      // Send to API
      const response = await fetch(`${API_BASE_URL}/api/groups/${groupId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: newMessage.trim(),
          type: "text"
        }),
      });

      if (response.ok) {
        const result = await response.json();
        // Send via Socket.IO for real-time delivery
        sendMessage(groupId, result.data);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: string | Date): string => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    if (isNaN(date.getTime())) {
      return 'Invalid time';
    }
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const formatDate = (timestamp: string | Date): string => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (!groupInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Group not found</p>
          <Button onClick={() => navigate("/groups")} className="mt-4">
            Back to Groups
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto bg-white/95 backdrop-blur-lg min-h-screen flex flex-col relative">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-lg border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/groups")}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
              {groupInfo.avatar}
            </div>
            
            <div>
              <h1 className="font-semibold text-gray-900">{groupInfo.name}</h1>
              <p className="text-sm text-gray-500">{onlineMembers.length} online</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Video className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2"
              onClick={() => setShowMembers(!showMembers)}
            >
              <Users className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Members Sidebar */}
        {showMembers && (
          <div className="absolute right-0 top-16 w-64 h-full bg-white/95 backdrop-blur-lg border-l border-gray-200 z-30 p-4">
            <h3 className="font-semibold mb-4">Members ({dummyMembers.length})</h3>
            <div className="space-y-3">
              {dummyMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-8 h-8">
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                    </Avatar>
                    {member.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-gray-500">
                      {member.isOnline ? "Online" : member.lastSeen ? `Last seen ${formatTime(member.lastSeen)}` : "Offline"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              {message.type === "system" ? (
                <div className="text-center">
                  <div className="inline-block bg-gray-100 rounded-full px-4 py-2 text-sm text-gray-600 mb-2">
                    {message.content}
                  </div>
                  <p className="text-xs text-gray-400">{formatDate(message.timestamp)} at {formatTime(message.timestamp)}</p>
                </div>
              ) : (
                <div className={`flex gap-3 ${message.userId === currentUserId ? "justify-end" : ""}`}>
                  {message.userId !== currentUserId && (
                    <Avatar className="w-8 h-8 mt-1">
                      <img src={message.avatar} alt={message.userName} className="w-full h-full object-cover" />
                    </Avatar>
                  )}
                  
                  <div className={`max-w-xs lg:max-w-md ${message.userId === currentUserId ? "order-first" : ""}`}>
                    {message.userId !== currentUserId && (
                      <p className="text-sm font-medium text-gray-900 mb-1">{message.userName}</p>
                    )}
                    
                    <div className={`rounded-2xl px-4 py-2 ${
                      message.userId === currentUserId 
                        ? "bg-blue-500 text-white ml-auto" 
                        : "bg-white border border-gray-200"
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                    
                    <p className="text-xs text-gray-400 mt-1 text-right">
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="bg-white/90 backdrop-blur-lg border-t border-gray-200 p-4 sticky bottom-0">
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="resize-none border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            
            <Button 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}