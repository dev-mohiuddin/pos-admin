import {
  Login,
  QuickSignUp,
  RootPage,
  Lead,
  Dashboard,
  NotFound,
  AddNewLead,
  EditLead,
  ClientDetails,
  HotLead,
  HotLeadClientDetails,
  Inprogress,
  InprogressClientDetails,
  Client,
  SingleClientDetails,
  BusinessLocationDetails,
  AddBusinessLocation,
  AddNewOutletRequirements,
  OutletRequirementsDetails,
  InvoiceDetails,
  ModulePermission,
  AddNewRole,
  UpdateNewRole,
  AddNewUserPermission,
  UpdateNewUserPermission,
  EssentialsHub,
  AddNewInvoice,
  EditLeadClientDetails,
  EditInprogressClientDetails,
  AllEmployees,
  CreateEmployee,
  ApiKeyList,
} from "@/pages";

export const publicRoutes = [
  { path: "/auth/login", element: <Login /> },
  { path: "/", element: <RootPage /> },
  { path: "*", element: <NotFound /> },
];
export const privateRoutes = [
  { path: "/back-office/quick-signup", element: <QuickSignUp /> },
  { path: "/back-office/lead", element: <Lead /> },
  { path: "/back-office/lead/edit", element: <EditLead /> },
  { path: "/back-office", element: <Dashboard /> },
  { path: "/back-office/dashboard", element: <Dashboard /> },
  { path: "/back-office/lead/add", element: <AddNewLead /> },
  { path: "/back-office/lead/client-details", element: <ClientDetails /> },
  { path: "/back-office/hot-lead", element: <HotLead /> },
  {
    path: "/back-office/hot-lead/client-details",
    element: <HotLeadClientDetails />,
  },
  {
    path: "/back-office/hot-lead/client-details/edit",
    element: <EditLeadClientDetails />,
  },
  { path: "/back-office/in-progress", element: <Inprogress /> },
  {
    path: "/back-office/in-progress/client-details",
    element: <InprogressClientDetails />,
  },
  {
    path: "/back-office/in-progress/client-details/edit",
    element: <EditInprogressClientDetails />,
  },
  {
    path: "/back-office/client",
    element: <Client />,
  },
  {
    path: "/back-office/client/single-client-details",
    element: <SingleClientDetails />,
  },
  {
    path: "/back-office/client/business-location-details",
    element: <BusinessLocationDetails />,
  },
  {
    path: "/back-office/client/add-business-location",
    element: <AddBusinessLocation />,
  },
  {
    path: "/back-office/client/add-new-outlet-requirements",
    element: <AddNewOutletRequirements />,
  },
  {
    path: "/back-office/client/outlet-requirements-details",
    element: <OutletRequirementsDetails />,
  },
  {
    path: "/back-office/client/invoice-details",
    element: <InvoiceDetails />,
  },
  {
    path: "/back-office/client/add-new-invoice",
    element: <AddNewInvoice />,
  },
  {
    path: "/back-office/module-permission",
    element: <ModulePermission />,
  },
  {
    path: "/back-office/module-permission/add-new-role",
    element: <AddNewRole />,
  },
  {
    path: "/back-office/module-permission/update-new-role",
    element: <UpdateNewRole />,
  },
  {
    path: "/back-office/module-permission/add-user-permission",
    element: <AddNewUserPermission />,
  },
  {
    path: "/back-office/module-permission/update-user-permission",
    element: <UpdateNewUserPermission />,
  },
  {
    path: "/back-office/essentials-hub",
    element: <EssentialsHub />,
  },
  {
    path: "/back-office/employee/all-employees",
    element: <AllEmployees />,
  },
  {
    path: "/back-office/employee/:type",
    element: <CreateEmployee />,
  },
  {
    path: "/back-office/api-key-management",
    element: <ApiKeyList />,
  },
];
