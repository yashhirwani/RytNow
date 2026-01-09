import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Dumbbell, BookOpen, Car, Coffee } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { IntentCategory } from "./IntentCard";

interface CreateIntentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categories: Array<{ value: IntentCategory; label: string; icon: any }> = [
  { value: "sports", label: "Sports", icon: Dumbbell },
  { value: "study", label: "Study", icon: BookOpen },
  { value: "travel", label: "Travel", icon: Car },
  { value: "hangout", label: "Hangout", icon: Coffee },
];

const timeOptions = [
  { value: "15", label: "15 min" },
  { value: "30", label: "30 min" },
  { value: "60", label: "1 hour" },
];

export function CreateIntentDialog({ open, onOpenChange }: CreateIntentDialogProps) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [selectedTime, setSelectedTime] = useState("30");
  const [selectedCategory, setSelectedCategory] = useState<IntentCategory>("sports");
  const { toast } = useToast();

  const createIntentMutation = useMutation({
    mutationFn: async (data: { title: string; location: string; time: string; category: IntentCategory }) => {
      // Simulate API call
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ id: Date.now().toString(), ...data });
        }, 1000);
      });
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/intents"] });
      toast({
        title: "Intent Created! 🎉",
        description: `"${data.title}" has been broadcasted to nearby users!`,
      });
      onOpenChange(false);
      setTitle("");
      setLocation("");
      setSelectedTime("30");
      setSelectedCategory("sports");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create intent. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast({
        title: "Missing Title",
        description: "Please enter a title for your activity",
        variant: "destructive",
      });
      return;
    }
    
    if (!location.trim()) {
      toast({
        title: "Missing Location",
        description: "Please specify where the activity will take place",
        variant: "destructive",
      });
      return;
    }

    createIntentMutation.mutate({
      title: title.trim(),
      location: location.trim(),
      time: selectedTime,
      category: selectedCategory
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-primary/20 shadow-2xl" data-testid="dialog-create-intent">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Create Intent</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">What do you want to do?</Label>
            <Input
              id="title"
              placeholder="e.g., Play badminton at XYZ court"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={createIntentMutation.isPending}
              data-testid="input-intent-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">
              <MapPin className="w-4 h-4 inline mr-1" />
              Location
            </Label>
            <Input
              id="location"
              placeholder="e.g., Ghatkopar Sports Complex"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={createIntentMutation.isPending}
              data-testid="input-intent-location"
            />
          </div>

          <div className="space-y-2">
            <Label>
              <Clock className="w-4 h-4 inline mr-1" />
              When?
            </Label>
            <div className="flex gap-2">
              {timeOptions.map((option) => (
                <Badge
                  key={option.value}
                  variant={selectedTime === option.value ? "default" : "outline"}
                  className="cursor-pointer hover-elevate px-4 py-2"
                  onClick={() => setSelectedTime(option.value)}
                  data-testid={`badge-time-${option.value}`}
                >
                  {option.label}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Button
                    key={cat.value}
                    variant={selectedCategory === cat.value ? "default" : "outline"}
                    className="h-auto py-3 flex-col gap-2"
                    onClick={() => setSelectedCategory(cat.value)}
                    disabled={createIntentMutation.isPending}
                    data-testid={`button-category-${cat.value}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{cat.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleSubmit}
            disabled={!title || !location || createIntentMutation.isPending}
            data-testid="button-broadcast-intent"
          >
            {createIntentMutation.isPending ? "Broadcasting..." : "Broadcast Intent"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
