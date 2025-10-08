import { FloatingActionButton } from "../FloatingActionButton";

export default function FloatingActionButtonExample() {
  return (
    <div className="h-screen relative">
      <FloatingActionButton 
        onClick={() => console.log("FAB clicked")} 
        pulse={true}
      />
    </div>
  );
}
