import React from "react";
import { Link, useLocation } from "react-router-dom";
import { logo } from "@/assets";
import { ChevronDown } from "lucide-react";

const Sidebar = ({ sidebarLinks = [] }) => {
  const [activeMenu, setActiveMenu] = React.useState(null);
  const location = useLocation();

  const toggleSubMenu = (title) => {
    setActiveMenu(activeMenu === title ? null : title);
  };

  return (
    <div className="w-[280px] h-screen border-r flex flex-col ">
      <div className="h-14 w-full mt-3 px-4">
        <Link to="/back-office/dashboard">
          <img className=" w-[150px] " src={logo} alt="" />
        </Link>
      </div>
      <div className="h-[calc(100vh-56px)] px-4 overflow-y-auto">
        {sidebarLinks?.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <div key={item.title} className="w-auto flex flex-col my-2.5 mt-5">
              <div
                className={`flex items-center space-x-3 cursor-pointer text-color5 hover:text-cyellow p-2 rounded ${
                  isActive ? "text-cyellow" : ""
                }`}
                onClick={() => item.children && toggleSubMenu(item.title)}
              >
                <Link
                  to={item.children ? "" : item.path}
                  className={` w-full flex justify-between items-center ${
                    isActive ? "text-cyellow" : ""
                  } `}
                >
                  <div className="flex flex-shrink-0 gap-2 items-center">
                    <span className="">{item.icon}</span>
                    {item.title}
                  </div>
                  {item.children && <ChevronDown size={18} />}
                </Link>
              </div>
              {item.children && activeMenu === item.title && (
                <div className=" w-max ml-14 space-y-2 relative ">
                  {item.children.map((child) => {
                    const isChildActive = location.pathname === child.path;

                    return (
                      <Link
                        key={child.title}
                        to={child.path}
                        className={`block text-sm relative hover:text-cyellow ${
                          isChildActive ? "text-cyellow" : "text-gray-300"
                        }`}
                      >
                        {child.title}
                        {isChildActive && (
                          <div className="h-2 w-2 bg-cyellow rounded-full absolute top-1.5 -left-[19px] z-10"></div>
                        )}
                      </Link>
                    );
                  })}
                  <div className="absolute h-full bg-neutral-700 -top-1.5 -left-4 w-[2px] "></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
