import { Button } from "@/components/ui/button";
import { ShieldBan } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function BlockDialog({ isOpen, onClose, onConfirm, personName }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className={`flex justify-center items-center gap-3`}>
          <Button className="bg-cblack7" size="icon" variant="outline">
            <ShieldBan className="text-cred" />
          </Button>
          <DialogTitle>Are Your Sure for Block ?</DialogTitle>
          <DialogDescription>Are you sure to block this user</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <div className={`flex w-full justify-center gap-5 items-center`}>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="bg-cred"
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              Yes, Leave
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default BlockDialog;
