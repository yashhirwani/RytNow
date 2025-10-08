import { Home, PlusCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BottomNavProps {
  activeTab: "home" | "create" | "profile";
  onTabChange: (tab: "home" | "create" | "profile") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-lg">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-4">
        <Button
          variant="ghost"
          size="icon"
          className={`flex flex-col items-center gap-1 h-auto py-2 ${
            activeTab === "home" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("home")}
          data-testid="button-nav-home"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`flex flex-col items-center gap-1 h-auto py-2 ${
            activeTab === "create" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("create")}
          data-testid="button-nav-create"
        >
          <PlusCircle className="w-6 h-6" />
          <span className="text-xs">Create</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`flex flex-col items-center gap-1 h-auto py-2 ${
            activeTab === "profile" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("profile")}
          data-testid="button-nav-profile"
        >
          <User className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </Button>
      </div>
    </nav>
  );
}
