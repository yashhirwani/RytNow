import { CreateIntentDialog } from "../CreateIntentDialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CreateIntentDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <CreateIntentDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(intent) => console.log("Intent created:", intent)}
      />
    </div>
  );
}
