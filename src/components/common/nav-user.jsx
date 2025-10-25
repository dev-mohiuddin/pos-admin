import { ChevronDown, User, Headset, LogOut } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import LogOutDialog from "../dialog/utils/logout-dialog";

export function NavUser({ user }) {
  const [openDialog, setOpenDialog] = useState(false);

  const closeDialog = () => {
    setOpenDialog(false);
  };


  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="hover:bg-transparent !ring-0 select-none flex  gap-3 items-center">
          <Avatar className="h-8 w-8 rounded-lg ">
            <AvatarImage
              className="h-full w-full object-cover"
              src={
                user?.avatar ||
                "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
              }
              alt={user?.name}
            />
            <AvatarFallback className="rounded-lg bg-darkGray">
              {" "}
              {user?.name?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">{user?.name || user?.email}</span>
            <span className="truncate text-xs">Manager</span>
          </div>
          <ChevronDown className="ml-auto size-4" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-60 mt-2">
        <div className="!ring-0 select-none flex  gap-3 items-center">
          <Avatar className="h-8 w-8 rounded-lg ">
            <AvatarImage
              className="h-full w-full object-cover"
              src={
                user?.avatar ||
                "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
              }
              alt={user?.name}
            />
            <AvatarFallback className="rounded-lg bg-darkGray">
              {" "}
              {user?.name?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">{user?.name || user?.email}</span>
            <span className="truncate text-xs">Manager</span>
          </div>
        </div>
        <Separator className="mt-4" />
        <div className="flex flex-col space-y-3 mt-3">
          <Link to={"/backoffice/staff-management/staff/profile"}>
            <div className="flex justify-start items-center gap-2 text-sm cursor-pointer">
              <User size={18} />
              My Account
            </div>
          </Link>
          <div className="flex justify-start items-center gap-2 text-sm cursor-pointer">
            {" "}
            <Headset size={18} /> Support{" "}
          </div>
        </div>
        <div className="mt-4">
          <Button
            onClick={() => setOpenDialog(true)}
            className="w-full bg-cyellow/5 border-none text-cyellow hover:bg-cyellow/10 focus-visible:ring-0"
          >
            <LogOut size={20} />
            Log out
          </Button>
          <LogOutDialog isOpen={openDialog} onClose={closeDialog} />
        </div>
      </PopoverContent>
    </Popover>
  );
}
