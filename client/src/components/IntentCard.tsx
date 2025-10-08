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
  joined = false,
}: IntentCardProps) {
  const [isJoined, setIsJoined] = useState(joined);
  const progressPercentage = (minutesRemaining / 60) * 100;

  const handleJoin = () => {
    setIsJoined(true);
    onJoin?.(id);
    console.log(`Joined intent: ${id}`);
  };

  return (
    <Card
      className={`relative p-6 overflow-visible hover-elevate transition-all duration-300 shadow-lg hover:shadow-xl ${
        isExpiringSoon ? "ring-2 ring-warning/50 shadow-warning/20" : ""
      } ${isJoined ? "opacity-75" : ""}`}
      data-testid={`card-intent-${id}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-lg pointer-events-none" />
      
      <Badge
        variant="outline"
        className={`absolute -top-2.5 -left-2.5 ${categoryColors[category]} font-semibold shadow-md backdrop-blur-sm bg-background/80`}
        data-testid={`badge-category-${id}`}
      >
        {categoryLabels[category]}
      </Badge>

      <Badge
        variant="secondary"
        className="absolute -top-2.5 -right-2.5 text-xs shadow-md"
        data-testid={`badge-time-${id}`}
      >
        <Clock className="w-3 h-3 mr-1" />
        {minutesRemaining}m left
      </Badge>

      <div className="relative mt-4 space-y-3">
        <h3 className="font-bold text-lg line-clamp-2 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text" data-testid={`text-title-${id}`}>
          {title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1" data-testid={`text-location-${id}`}>{location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span data-testid={`text-time-${id}`}>{time}</span>
        </div>

        <div className="relative h-1.5 bg-muted/50 rounded-full overflow-hidden">
          <div
            className={`absolute h-full ${
              isExpiringSoon 
                ? "bg-gradient-to-r from-warning to-warning/70" 
                : "bg-gradient-to-r from-primary via-primary/90 to-primary/70"
            } transition-all duration-500 shadow-sm`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground" data-testid={`text-participants-${id}`}>
              {participantCount} joined
            </span>
          </div>

          <Button
            size="sm"
            className={isJoined ? "bg-success" : ""}
            onClick={handleJoin}
            disabled={isJoined}
            data-testid={`button-join-${id}`}
          >
            {isJoined ? "Joined ✓" : "I'm in"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
