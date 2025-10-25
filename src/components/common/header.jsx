import {useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ModeToggle } from "../theme/mode-toggle";
import { useSelector } from "react-redux";
import { NavUser } from "./nav-user";
import NavNotification from "./nav-notification";

function Header() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  function logOut() {
    console.log("logOut");
  }

  return (
    <div className="h-14 border-b flex justify-between items-center px-4">
      <div className="flex justify-between items-center py-3">
        <div>
          <h2>Hello, {user?.name || user?.email}</h2>
          <p className="text-sm text-muted-foreground">Good to see you!</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ModeToggle />
        <NavNotification />
        <NavUser user={user} />
      </div>
    </div>
  );
}

export default Header;
