import { Home, PlusCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BottomNavProps {
  activeTab: "home" | "create" | "profile";
  onTabChange: (tab: "home" | "create" | "profile") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-lg shadow-lg">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-4">
        <Button
          variant="ghost"
          size="icon"
          className={`relative flex flex-col items-center gap-1 h-auto py-2 transition-all ${
            activeTab === "home" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("home")}
          data-testid="button-nav-home"
        >
          <Home className={`w-6 h-6 transition-transform ${activeTab === "home" ? "scale-110" : ""}`} />
          <span className={`text-xs font-medium ${activeTab === "home" ? "opacity-100" : "opacity-70"}`}>Home</span>
          {activeTab === "home" && <div className="absolute -bottom-1 w-8 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`relative flex flex-col items-center gap-1 h-auto py-2 transition-all ${
            activeTab === "create" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("create")}
          data-testid="button-nav-create"
        >
          <PlusCircle className={`w-6 h-6 transition-transform ${activeTab === "create" ? "scale-110" : ""}`} />
          <span className={`text-xs font-medium ${activeTab === "create" ? "opacity-100" : "opacity-70"}`}>Create</span>
          {activeTab === "create" && <div className="absolute -bottom-1 w-8 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`relative flex flex-col items-center gap-1 h-auto py-2 transition-all ${
            activeTab === "profile" ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => onTabChange("profile")}
          data-testid="button-nav-profile"
        >
          <User className={`w-6 h-6 transition-transform ${activeTab === "profile" ? "scale-110" : ""}`} />
          <span className={`text-xs font-medium ${activeTab === "profile" ? "opacity-100" : "opacity-70"}`}>Profile</span>
          {activeTab === "profile" && <div className="absolute -bottom-1 w-8 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />}
        </Button>
      </div>
    </nav>
  );
}
