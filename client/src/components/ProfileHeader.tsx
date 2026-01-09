import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { User, Edit, Settings, Share2 } from "lucide-react";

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
  const { toast } = useToast();

  const handleEditProfile = () => {
    toast({
      title: "Edit Profile",
      description: "Opening profile editor...",
    });
  };

  const handleShareProfile = () => {
    toast({
      title: "Profile Shared! 📤",
      description: "Your profile link has been copied to clipboard",
    });
  };

  const handleSettings = () => {
    toast({
      title: "Settings",
      description: "Opening account settings...",
    });
  };

  const handleInterestClick = (interest: string) => {
    toast({
      title: `${interest} Activities`,
      description: `Finding activities related to ${interest}...`,
    });
  };
  return (
    <Card className="p-6 shadow-lg bg-gradient-to-br from-card to-card/50">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/40 rounded-full blur-xl opacity-50" />
          <Avatar className="relative w-24 h-24 border-4 border-primary shadow-xl">
            <AvatarImage src={avatar} />
            <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
              {avatar ? name[0] : <User className="w-12 h-12" />}
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold" data-testid="text-profile-name">{name}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEditProfile}
            className="w-8 h-8 p-0 hover:bg-primary/10"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleShareProfile}
            className="flex items-center gap-1"
          >
            <Share2 className="w-3 h-3" />
            Share
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSettings}
            className="flex items-center gap-1"
          >
            <Settings className="w-3 h-3" />
            Settings
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {interests.map((interest, i) => (
            <Badge 
              key={i} 
              variant="secondary" 
              data-testid={`badge-interest-${i}`}
              className="cursor-pointer hover:bg-primary/20 transition-colors"
              onClick={() => handleInterestClick(interest)}
            >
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
