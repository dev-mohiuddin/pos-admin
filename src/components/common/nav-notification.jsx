import {
  ChevronDown,
  User,
  Headset,
  LogOut,
  Bell,
  FileSpreadsheet,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

function NavNotification() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <span className="border rounded-md p-1.5 text-cwhite2 cursor-pointer relative">
          <Bell />
          <div className="absolute h-2 w-2 bg-cyellow rounded-full top-2 right-2"></div>
        </span>
      </PopoverTrigger>
      <PopoverContent className=" w-[400px] -right-8 absolute">
        <div className="font-semibold text-cwhite">Notification</div>
        <Separator className="mt-3" />
        <div className="space-y-3 text-cwhite2 mt-3">
          <div className="flex justify-between items-center gap-4 text-sm cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="bg-cwhite p-3 rounded-full">
                <FileSpreadsheet className="text-cblack3" />
              </div>
              <div className="flex flex-col">
                <h2 className="flex-shrink-0">
                  Order #326532 successfuly Paid
                </h2>
                <span>1 h ago</span>
              </div>
            </div>
            <div className="text-xs">🔴</div>
          </div>
        </div>
        <Separator className="my-5" />
        <div className="space-y-3 text-cwhite2 mt-3">
          <div className="flex justify-between items-center gap-4 text-sm cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="bg-cwhite p-3 rounded-full">
                <FileSpreadsheet className="text-cblack3" />
              </div>
              <div className="flex flex-col">
                <h2 className="flex-shrink-0">
                  Order #326532 successfuly Paid
                </h2>
                <span>1 h ago</span>
              </div>
            </div>
            <div className="text-xs">🔴</div>
          </div>
        </div>
        <Separator className="my-5" />
        <div className="space-y-3 text-cwhite2 mt-3">
          <div className="flex justify-between items-center gap-4 text-sm cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="bg-cwhite p-3 rounded-full">
                <FileSpreadsheet className="text-cblack3" />
              </div>
              <div className="flex flex-col">
                <h2 className="flex-shrink-0">
                  Order #326532 successfuly Paid
                </h2>
                <span>1 h ago</span>
              </div>
            </div>
            <div className="text-xs">🔴</div>
          </div>
        </div>
        <div className="mt-6 justify-center items-center">
          <Link to={'/backoffice/notification'}>
            <Button
              className="w-full bg-cyellow/5 border-none text-cyellow hover:bg-cyellow/10 focus-visible:ring-0"
            >
              View all notification
            </Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default NavNotification;
