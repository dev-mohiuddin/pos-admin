import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slice/auth-slice";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";


function LogOutDialog({ isOpen, onClose, onConfirm }) {


  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(setUser({  }));
    localStorage.removeItem("persist:root");
    localStorage.removeItem("token");
    toast({
      title: "Log out successfully",
    });
     window.location.href = "/auth/login";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className={`flex justify-center items-center gap-3`}>
          <Button size="icon" variant="outline">
            <LogOut className="text-cyellow" />
          </Button>
          <DialogTitle>Are you sure delete?</DialogTitle>
          <DialogDescription>
            You want to log out form this module.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <div className={`flex w-full justify-center gap-5 items-center`}>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleLogout} variant="destructive">
              Yes, Log Out
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default LogOutDialog;
