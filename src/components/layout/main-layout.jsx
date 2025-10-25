import { Outlet } from "react-router-dom";
import Header from "../common/header";
import Sidebar from "../common/sidebar";

function MainLayout({ sidebar, children }) {
  return (
    <div className="flex w-full h-screen">
      {sidebar != undefined && <Sidebar sidebarLinks={sidebar} />}
      <div className="flex-1 h-[500px]">
        <Header />
        <div className="h-[calc(100vh-56px)] bg-gray-100 dark:bg-transparent w-full overflow-y-auto p-4">
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
