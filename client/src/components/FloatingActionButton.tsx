import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface FloatingActionButtonProps {
  onClick: () => void;
  pulse?: boolean;
}

export function FloatingActionButton({ onClick, pulse = false }: FloatingActionButtonProps) {
  return (
    <Button
      size="icon"
      className={`fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full shadow-2xl ${
        pulse ? "animate-bounce" : ""
      }`}
      onClick={onClick}
      data-testid="button-fab-create"
    >
      <Plus className="w-6 h-6" />
    </Button>
  );
}
