import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users } from "lucide-react";
import { useState } from "react";

export type IntentCategory = "sports" | "study" | "travel" | "hangout";

interface IntentCardProps {
  id: string;
  title: string;
  location: string;
  time: string;
  category: IntentCategory;
  participantCount: number;
  minutesRemaining: number;
  isExpiringSoon: boolean;
  onJoin?: (id: string) => void;
  onCreateGroup?: (id: string) => void;
  joined?: boolean;
}

const categoryColors: Record<IntentCategory, string> = {
  sports: "text-activity-sports border-activity-sports",
  study: "text-activity-study border-activity-study",
  travel: "text-activity-travel border-activity-travel",
  hangout: "text-activity-hangout border-activity-hangout",
};

const categoryLabels: Record<IntentCategory, string> = {
  sports: "Sports",
  study: "Study",
  travel: "Travel",
  hangout: "Hangout",
};

export function IntentCard({
  id,
  title,
  location,
  time,
  category,
  participantCount,
  minutesRemaining,
  isExpiringSoon,
  onJoin,
  onCreateGroup,
  joined = false,
}: IntentCardProps) {
  const [isJoined, setIsJoined] = useState(joined);
  const progressPercentage = (minutesRemaining / 60) * 100;

  const handleJoin = () => {
    if (!isJoined && onJoin) {
      onJoin(id);
      setIsJoined(true);
    }
  };

  const handleCreateGroup = () => {
    if (onCreateGroup) {
      onCreateGroup(id);
    }
  };

  return (
    <Card
      className={`relative p-6 overflow-visible transition-all duration-300 bg-white/90 backdrop-blur-sm hover:bg-white hover:shadow-elevated hover:-translate-y-2 border-0 shadow-elevated ${
        isExpiringSoon ? "ring-2 ring-orange-300 shadow-orange-200" : ""
      } ${isJoined ? "opacity-75" : ""} rounded-2xl`}
      data-testid={`card-intent-${id}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 to-purple-50/40 rounded-2xl pointer-events-none" />
      
      <Badge
        variant="outline"
        className={`absolute -top-3 -left-3 px-4 py-2 ${
          category === 'sports' ? 'bg-orange-100 text-orange-800 border-orange-300' :
          category === 'study' ? 'bg-blue-100 text-blue-800 border-blue-300' :
          category === 'travel' ? 'bg-green-100 text-green-800 border-green-300' :
          'bg-purple-100 text-purple-800 border-purple-300'
        } font-bold shadow-sm backdrop-blur-sm rounded-xl text-xs`}
        data-testid={`badge-category-${id}`}
      >
        {categoryLabels[category]}
      </Badge>

      <Badge
        variant="secondary"
        className="absolute -top-3 -right-3 text-xs bg-gray-100/90 text-gray-800 border-gray-300 shadow-sm rounded-xl px-4 py-2 font-semibold"
        data-testid={`badge-time-${id}`}
      >
        <Clock className="w-3 h-3 mr-1" />
        {minutesRemaining}m left
      </Badge>

      <div className="relative mt-6 space-y-5">
        <h3 className="font-bold text-xl line-clamp-2 text-gray-900 leading-tight" data-testid={`text-title-${id}`}>
          {title}
        </h3>

        <div className="flex items-center gap-3 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="line-clamp-1" data-testid={`text-location-${id}`}>{location}</span>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Clock className="w-4 h-4 text-gray-500" />
          <span data-testid={`text-time-${id}`}>{time}</span>
        </div>

        <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`absolute h-full ${
              isExpiringSoon 
                ? "bg-gradient-to-r from-orange-400 to-red-400" 
                : "bg-gradient-to-r from-purple-500 to-pink-500"
            } transition-all duration-500 shadow-sm rounded-full`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600 font-medium" data-testid={`text-participants-${id}`}>
              {participantCount} joined
            </span>
          </div>

          <div className="flex gap-3">
            <Button
              size="sm"
              variant="outline"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-blue-700 border-blue-300 hover:bg-blue-50 hover:border-blue-400 transition-all duration-200 shadow-sm"
              onClick={handleCreateGroup}
              data-testid={`button-create-group-${id}`}
            >
              Create Group
            </Button>
            <Button
              size="sm"
              className={`rounded-xl px-6 py-2 font-bold transition-all duration-200 min-h-[44px] ${
                isJoined 
                  ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg" 
                  : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
              }`}
              onClick={handleJoin}
              disabled={isJoined}
              data-testid={`button-join-${id}`}
            >
              {isJoined ? "Joined ✓" : "I'm in"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
