import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function DeleteConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  icon = <Trash2 />,
  title = "Confirm Delete",
  yesBtnTxt = "Yes, Delete",
  noBtnTxt = "Cancel",
  description = "You want to delete all the marked item, this can’t be undone once you delete.",
  isLoading = false,

  yesBtnClass = "",
  noBtnClass = "",
  dialogClass = "",
  contentClass = "",
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`sm:max-w-[425px] ${contentClass}`}>
        <DialogHeader className="flex justify-center items-center gap-2">
          <Button className="bg-cblack7" size="icon" variant="outline">
            <span className="text-cred">{icon}</span>
          </Button>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <div className="flex w-full justify-center gap-5 items-center">
            <Button variant="outline" onClick={onClose} className={noBtnClass}>
              {noBtnTxt || "No"}
            </Button>
            <Button
              isLoading={isLoading}
              variant="destructive"
              className={`bg-cred ${yesBtnClass}`}
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              {yesBtnTxt || "Yes"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteConfirmDialog;
