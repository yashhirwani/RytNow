import { Home, PlusCircle, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface BottomNavProps {
  activeTab: "home" | "create" | "groups" | "profile";
  onTabChange: (tab: "home" | "create" | "groups" | "profile") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { toast } = useToast();

  const handleTabClick = (tab: "home" | "create" | "groups" | "profile") => {
    onTabChange(tab);
    
    const tabMessages = {
      home: "Returning to home feed",
      create: "Opening activity creator",
      groups: "Navigating to your groups",
      profile: "Opening your profile"
    };
    
    toast({
      title: `${tab.charAt(0).toUpperCase() + tab.slice(1)} Tab`,
      description: tabMessages[tab],
    });
  };
  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md">
      <nav className="bg-white/95 backdrop-blur-xl shadow-lg border-t border-gray-100 rounded-t-3xl">
        <div className="flex items-center justify-around h-20 px-4">
          <Button
            variant="ghost"
            size="icon"
            className={`relative flex flex-col items-center gap-2 h-auto py-3 px-3 transition-all rounded-2xl min-w-[60px] ${
              activeTab === "home" 
                ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg transform scale-105" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
            onClick={() => handleTabClick("home")}
            data-testid="button-nav-home"
          >
            <Home className={`w-6 h-6 transition-transform ${activeTab === "home" ? "scale-110" : ""}`} />
            <span className={`text-xs font-medium leading-none ${activeTab === "home" ? "opacity-100" : "opacity-80"}`}>Home</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`relative flex flex-col items-center gap-2 h-auto py-3 px-3 transition-all rounded-2xl min-w-[60px] ${
              activeTab === "create" 
                ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg transform scale-105" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
            onClick={() => handleTabClick("create")}
            data-testid="button-nav-create"
          >
            <PlusCircle className={`w-6 h-6 transition-transform ${activeTab === "create" ? "scale-110" : ""}`} />
            <span className={`text-xs font-medium leading-none ${activeTab === "create" ? "opacity-100" : "opacity-80"}`}>Create</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`relative flex flex-col items-center gap-2 h-auto py-3 px-3 transition-all rounded-2xl min-w-[60px] ${
              activeTab === "groups" 
                ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg transform scale-105" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
            onClick={() => handleTabClick("groups")}
            data-testid="button-nav-groups"
          >
            <Users className={`w-6 h-6 transition-transform ${activeTab === "groups" ? "scale-110" : ""}`} />
            <span className={`text-xs font-medium leading-none ${activeTab === "groups" ? "opacity-100" : "opacity-80"}`}>Groups</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`relative flex flex-col items-center gap-2 h-auto py-3 px-3 transition-all rounded-2xl min-w-[60px] ${
              activeTab === "profile" 
                ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg transform scale-105" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
            onClick={() => handleTabClick("profile")}
            data-testid="button-nav-profile"
          >
            <User className={`w-6 h-6 transition-transform ${activeTab === "profile" ? "scale-110" : ""}`} />
            <span className={`text-xs font-medium leading-none ${activeTab === "profile" ? "opacity-100" : "opacity-80"}`}>Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
