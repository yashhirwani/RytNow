import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface ProfileHeaderProps {
  name: string;
  avatar?: string;
  interests: string[];
  stats: {
    created: number;
    joined: number;
    successRate: number;
  };
}

export function ProfileHeader({ name, avatar, interests, stats }: ProfileHeaderProps) {
  return (
    <Card className="p-6">
      <div className="flex flex-col items-center text-center space-y-4">
        <Avatar className="w-24 h-24 border-4 border-primary">
          <AvatarImage src={avatar} />
          <AvatarFallback className="text-2xl">{name[0]}</AvatarFallback>
        </Avatar>

        <div>
          <h2 className="text-2xl font-bold" data-testid="text-profile-name">{name}</h2>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {interests.map((interest, i) => (
            <Badge key={i} variant="secondary" data-testid={`badge-interest-${i}`}>
              {interest}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 w-full pt-4 border-t">
          <div>
            <div className="text-2xl font-bold text-primary" data-testid="text-stat-created">{stats.created}</div>
            <div className="text-xs text-muted-foreground">Created</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary" data-testid="text-stat-joined">{stats.joined}</div>
            <div className="text-xs text-muted-foreground">Joined</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary" data-testid="text-stat-success">{stats.successRate}%</div>
            <div className="text-xs text-muted-foreground">Success</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
