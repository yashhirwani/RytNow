import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Users, Zap } from "lucide-react";

interface CreateGroupDialogProps {
  intentId: string;
  intentTitle: string;
  intentCategory: string;
  intentLocation: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateGroup: (groupData: {
    name: string;
    description: string;
    category: string;
    location: string;
    createdFrom: string;
  }) => void;
}

export function CreateGroupDialog({
  intentId,
  intentTitle,
  intentCategory,
  intentLocation,
  open,
  onOpenChange,
  onCreateGroup,
}: CreateGroupDialogProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(intentCategory);
  const [location, setLocation] = useState(intentLocation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const groupData = {
      name: name || `${intentTitle} Group`,
      description: description || `Group created from: ${intentTitle}`,
      category,
      location,
      createdFrom: intentId,
      title: name || `${intentTitle} Group`
    };
    
    onCreateGroup(groupData);
    
    toast({
      title: "Group Created! 👥",
      description: `Successfully created "${groupData.name}"`,
    });
    
    // Reset form
    setName("");
    setDescription("");
    setCategory(intentCategory);
    setLocation(intentLocation);
    
    // Reset form
    setName("");
    setDescription("");
    setCategory(intentCategory);
    setLocation(intentLocation);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-500" />
            Create Group from Intent
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Group Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={`${intentTitle} Group`}
              className="w-full"
            />
            <p className="text-sm text-gray-500">
              Leave empty to auto-generate from intent title
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={`Group created from: ${intentTitle}`}
              rows={3}
              className="w-full resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sports">🏸 Sports</SelectItem>
                <SelectItem value="study">📚 Study</SelectItem>
                <SelectItem value="travel">✈️ Travel</SelectItem>
                <SelectItem value="hangout">🎉 Hangout</SelectItem>
                <SelectItem value="food">🍕 Food</SelectItem>
                <SelectItem value="work">💼 Work</SelectItem>
                <SelectItem value="help">🤝 Help</SelectItem>
                <SelectItem value="other">👥 Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              className="w-full"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">About Intent Groups</h4>
                <p className="text-sm text-blue-700 mt-1">
                  This will create a permanent group for ongoing coordination. Members who joined the intent will be automatically invited.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
            >
              Create Group
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}