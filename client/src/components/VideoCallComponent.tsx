import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  MessageCircle, 
  Users,
  Settings,
  Monitor,
  Volume2,
  VolumeX
} from 'lucide-react';

interface CallParticipant {
  id: string;
  name: string;
  avatar: string;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isHost: boolean;
  joinedAt: string;
}

interface CallSession {
  id: string;
  type: 'video' | 'audio' | 'group';
  status: 'ringing' | 'connected' | 'ended';
  duration: number;
  participants: CallParticipant[];
  activity?: {
    title: string;
    location: string;
  };
}

export const VideoCallComponent: React.FC = () => {
  const { toast } = useToast();
  const [currentCall, setCurrentCall] = useState<CallSession | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  // Sample call session for demo
  const sampleCall: CallSession = {
    id: 'call_123',
    type: 'group',
    status: 'connected',
    duration: 182, // 3:02 minutes
    participants: [
      {
        id: 'user1',
        name: 'You',
        avatar: 'https://i.pravatar.cc/150?img=1',
        isVideoEnabled: true,
        isAudioEnabled: true,
        isHost: true,
        joinedAt: '2024-01-15T10:30:00Z'
      },
      {
        id: 'user2',
        name: 'Rahul Mehta',
        avatar: 'https://i.pravatar.cc/150?img=2',
        isVideoEnabled: true,
        isAudioEnabled: true,
        isHost: false,
        joinedAt: '2024-01-15T10:30:30Z'
      },
      {
        id: 'user3',
        name: 'Priya Sharma',
        avatar: 'https://i.pravatar.cc/150?img=3',
        isVideoEnabled: false,
        isAudioEnabled: true,
        isHost: false,
        joinedAt: '2024-01-15T10:31:00Z'
      }
    ],
    activity: {
      title: 'Badminton Game Planning',
      location: 'Powai Sports Complex'
    }
  };

  // Effect to simulate call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentCall && currentCall.status === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentCall]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = (type: 'video' | 'audio') => {
    const newCall = {
      ...sampleCall,
      type,
      status: 'ringing' as const
    };
    
    setCurrentCall(newCall);
    setCallDuration(0);
    
    toast({
      title: `Starting ${type} call...`,
      description: "Connecting to participants",
    });
    
    // Simulate call connection after 2 seconds
    setTimeout(() => {
      setCurrentCall(prev => prev ? { ...prev, status: 'connected' as const } : null);
      toast({
        title: "Call Connected! 📞",
        description: "You're now connected with participants",
      });
    }, 2000);
  };

  const handleEndCall = () => {
    toast({
      title: "Call Ended",
      description: `Call duration: ${formatDuration(callDuration)}`,
    });
    
    setCurrentCall(null);
    setCallDuration(0);
    setIsVideoEnabled(true);
    setIsAudioEnabled(true);
    setIsScreenSharing(false);
    setIsMuted(false);
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    toast({
      title: isVideoEnabled ? "Video Off" : "Video On",
      description: isVideoEnabled ? "Your camera is now disabled" : "Your camera is now enabled",
    });
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    toast({
      title: isAudioEnabled ? "Audio Off" : "Audio On", 
      description: isAudioEnabled ? "Your microphone is now muted" : "Your microphone is now unmuted",
    });
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    toast({
      title: isScreenSharing ? "Screen Share Stopped" : "Screen Share Started",
      description: isScreenSharing ? "You stopped sharing your screen" : "You're now sharing your screen",
    });
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    toast({
      title: isMuted ? "Unmuted" : "Muted",
      description: isMuted ? "You can now hear participants" : "Audio output is muted",
    });
  };

  // Call interface when active call exists
  if (currentCall) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        {/* Call Header */}
        <div className="bg-black/80 backdrop-blur-sm p-4 flex items-center justify-between text-white">
          <div>
            <h3 className="font-semibold">
              {currentCall.activity ? currentCall.activity.title : 'Group Call'}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              {currentCall.status === 'connected' ? formatDuration(callDuration) : 'Connecting...'}
              <span>•</span>
              <span>{currentCall.participants.length} participants</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-white">
            <Users className="w-4 h-4" />
          </Button>
        </div>

        {/* Video Grid */}
        <div className="flex-1 relative">
          {currentCall.type === 'video' || currentCall.type === 'group' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-full p-4">
              {currentCall.participants.map((participant) => (
                <div 
                  key={participant.id} 
                  className="relative bg-gray-900 rounded-lg overflow-hidden"
                >
                  {participant.isVideoEnabled ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                      <div className="text-white text-center">
                        <Avatar className="w-16 h-16 mx-auto mb-2">
                          <AvatarImage src={participant.avatar} />
                          <AvatarFallback>{participant.name[0]}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm">Camera Connected</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Avatar className="w-16 h-16 mx-auto mb-2">
                          <AvatarImage src={participant.avatar} />
                          <AvatarFallback>{participant.name[0]}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm">{participant.name}</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Participant Controls Overlay */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-1">
                    <Badge variant="secondary" className="text-xs">
                      {participant.name}
                    </Badge>
                    {!participant.isAudioEnabled && (
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <MicOff className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Audio-only call interface
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-16 h-16" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Audio Call</h3>
                <p className="text-gray-300">{formatDuration(currentCall.duration)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Call Controls */}
        <div className="bg-black/80 backdrop-blur-sm p-6">
          <div className="flex items-center justify-center gap-4">
            <Button
              variant={isMuted ? "default" : "secondary"}
              size="lg"
              className={`w-12 h-12 rounded-full ${isMuted ? 'bg-red-500 hover:bg-red-600' : ''}`}
              onClick={toggleMute}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </Button>

            <Button
              variant={isAudioEnabled ? "secondary" : "default"}
              size="lg"
              className={`w-12 h-12 rounded-full ${!isAudioEnabled ? 'bg-red-500 hover:bg-red-600' : ''}`}
              onClick={toggleAudio}
            >
              {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </Button>

            {(currentCall.type === 'video' || currentCall.type === 'group') && (
              <Button
                variant={isVideoEnabled ? "secondary" : "default"}
                size="lg"
                className={`w-12 h-12 rounded-full ${!isVideoEnabled ? 'bg-red-500 hover:bg-red-600' : ''}`}
                onClick={toggleVideo}
              >
                {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </Button>
            )}

            <Button
              variant={isScreenSharing ? "default" : "secondary"}
              size="lg"
              className={`w-12 h-12 rounded-full ${isScreenSharing ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
              onClick={toggleScreenShare}
            >
              <Monitor className="w-5 h-5" />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              className="w-12 h-12 rounded-full"
              onClick={() => toast({ title: "Chat", description: "Opening chat window..." })}
            >
              <MessageCircle className="w-5 h-5" />
            </Button>

            <Button
              variant="default"
              size="lg"
              className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600"
              onClick={handleEndCall}
            >
              <PhoneOff className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Call initiation interface
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5 text-purple-500" />
            Video & Voice Calls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Connect instantly with other users through high-quality video and voice calls. 
            Perfect for planning activities or staying connected during events.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              onClick={() => handleStartCall('video')}
              className="flex items-center gap-2 h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Video className="w-5 h-5" />
              Start Video Call
            </Button>
            
            <Button 
              onClick={() => handleStartCall('audio')}
              variant="outline"
              className="flex items-center gap-2 h-12"
            >
              <Phone className="w-5 h-5" />
              Voice Call
            </Button>
          </div>

          {/* Recent Calls */}
          <div className="mt-6">
            <h4 className="font-semibold mb-3">Recent Calls</h4>
            <div className="space-y-2">
              {[
                { name: 'Rahul Mehta', type: 'video', duration: '5:23', time: '2 hours ago', missed: false },
                { name: 'Study Group', type: 'group', duration: '45:12', time: 'Yesterday', missed: false },
                { name: 'Priya Sharma', type: 'audio', duration: '0:00', time: 'Yesterday', missed: true }
              ].map((call, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      call.missed ? 'bg-red-100 dark:bg-red-900/20' : 'bg-green-100 dark:bg-green-900/20'
                    }`}>
                      {call.type === 'video' ? (
                        <Video className={`w-4 h-4 ${call.missed ? 'text-red-500' : 'text-green-500'}`} />
                      ) : call.type === 'group' ? (
                        <Users className={`w-4 h-4 ${call.missed ? 'text-red-500' : 'text-green-500'}`} />
                      ) : (
                        <Phone className={`w-4 h-4 ${call.missed ? 'text-red-500' : 'text-green-500'}`} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{call.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {call.missed ? 'Missed call' : call.duration} • {call.time}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => toast({ title: "Calling", description: `Calling ${call.name}...` })}>
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Connect */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Connect</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'Rahul M.', avatar: 'https://i.pravatar.cc/150?img=1', status: 'online' },
              { name: 'Priya S.', avatar: 'https://i.pravatar.cc/150?img=2', status: 'away' },
              { name: 'Aarav K.', avatar: 'https://i.pravatar.cc/150?img=3', status: 'online' },
              { name: 'Maya L.', avatar: 'https://i.pravatar.cc/150?img=4', status: 'offline' }
            ].map((contact) => (
              <Button
                key={contact.name}
                variant="outline"
                className="flex items-center gap-2 h-12 justify-start"
                disabled={contact.status === 'offline'}
              >
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={contact.avatar} />
                    <AvatarFallback>{contact.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                    contact.status === 'online' ? 'bg-green-500' : 
                    contact.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`} />
                </div>
                <span className="text-sm">{contact.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};