import { BottomNav } from "../BottomNav";
import { useState } from "react";

export default function BottomNavExample() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "profile">("home");

  return (
    <div className="h-screen flex items-end">
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
