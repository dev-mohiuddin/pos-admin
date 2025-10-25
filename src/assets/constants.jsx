import {
  LayoutDashboard,
  Users,
  UserPlus,
  NotebookText,
  Flame,
  Loader,
  BadgeCheck,
  HandCoins,
  Briefcase,
  Store,
  Settings,
  FileText,
  SlidersHorizontal,
  Wrench,
  Webhook,
} from "lucide-react";

export const backOfficeAdminLink = [
  {
    title: "Dashboard",
    path: "/back-office/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    title: "Quick Sign Up",
    path: "/back-office/quick-signup",
    icon: <UserPlus size={20} />,
  },
  {
    title: "Live Client",
    path: "/back-office/client",
    icon: <Users size={20} />,
  },
  {
    title: "Lead",
    path: "/back-office/lead",
    icon: <NotebookText size={20} />,
  },
  {
    title: "Hot Lead",
    path: "/back-office/hot-lead",
    icon: <Flame size={20} />,
  },
  { title: "Order Tracking*", path: "/", icon: <Flame size={20} /> },
  {
    title: "In progress",
    path: "/back-office/in-progress",
    icon: <Loader size={20} />,
  },
  {
    title: "Employee",
    path: "/back-office//employee",
    icon: <BadgeCheck size={20} />,
    children: [
      {
        title: "All Employees",
        icon: "",
        path: "/back-office/employee/all-employees",
      },
      {
        title: "Role Access",
        icon: "",
        path: "/employee/role-access",
      },
    ],
  },
  { title: "Finance*", path: "/", icon: <HandCoins size={20} /> },
  { title: "Business*", path: "/", icon: <Briefcase size={20} /> },
  { title: "Outlet", path: "/back-office/outlet", icon: <Store size={20} /> },
  { title: "Settings", path: "/", icon: <Settings size={20} /> },
  { title: "Knowledge", path: "/", icon: <FileText size={20} /> },
  {
    title: "After Sale Service (Ticket)",
    path: "/",
    icon: <Wrench size={20} />,
  },
  { title: "Documents/ Template *", path: "/", icon: <Settings size={20} /> },
  { title: "Client  Summery", path: "/", icon: <Settings size={20} /> },
  { title: "Suppliers*", path: "/", icon: <Settings size={20} /> },
  // { title: "Module & Permission", path: "/back-office/module-permission", icon: <Settings size={20} /> },
  {
    title: "Essentials Hub",
    path: "/back-office/essentials-hub",
    icon: <SlidersHorizontal size={20} />,
  },
  {
    title: "API Key Management",
    path: "/back-office/api-key-management",
    icon: <Webhook size={20} />,
  },
];
