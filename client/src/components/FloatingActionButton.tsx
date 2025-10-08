import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface FloatingActionButtonProps {
  onClick: () => void;
  pulse?: boolean;
}

export function FloatingActionButton({ onClick, pulse = false }: FloatingActionButtonProps) {
  return (
    <div className="fixed bottom-20 right-4 z-40">
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/60 rounded-full blur-2xl opacity-50" />
      <Button
        size="icon"
        className={`relative w-14 h-14 rounded-full shadow-2xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary hover:to-primary/90 transition-all ${
          pulse ? "animate-bounce" : ""
        }`}
        onClick={onClick}
        data-testid="button-fab-create"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
