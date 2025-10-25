import Login from "./auth/login";
import QuickSignUp from "./back-office/quick-signup/quick-signup";
import Lead from "./back-office/lead/lead";
import { IsLogin, RoleGuard } from "./auth/check-auth";
import RootPage from "./root";
import Dashboard from "./back-office/dashboard/dashboard";
import NotFound from "./utils/not-found";
import AddNewLead from "./back-office/lead/add-new-lead";
import EditLead from "./back-office/lead/edit-lead";
import ClientDetails from "./back-office/lead/client-details";
import HotLead from "./back-office/hot-lead/hot-lead";
import HotLeadClientDetails from "./back-office/hot-lead/hot-lead-client-details";
import EditLeadClientDetails from "./back-office/hot-lead/edit-lead-client-details";
import EditInprogressClientDetails from "./back-office/inprogress/edit-inprogress-client-details";
import Inprogress from "./back-office/inprogress/inprogress";
import InprogressClientDetails from "./back-office/inprogress/inpro-client-details";
import Client from "./back-office/client/client";
import SingleClientDetails from "./back-office/client/single-client-details";
import BusinessLocationDetails from "./back-office/client/business-location-details";
import AddBusinessLocation from "./back-office/client/add-business-location";
import AddNewOutletRequirements from "./back-office/client/add-new-outlet-requirements";
import OutletRequirementsDetails from "./back-office/client/outlet-requirements-details";
import InvoiceDetails from "./back-office/client/invoice-details";
import ModulePermission from "./back-office/module-permission/module-permissoin";
import AddNewRole from "./back-office/module-permission/add-new-role";
import UpdateNewRole from "./back-office/module-permission/update-new-role";
import AddNewUserPermission from "./back-office/module-permission/add-new-user-permission";
import UpdateNewUserPermission from "./back-office/module-permission/update-new-user-permission";
import EssentialsHub from "./back-office/essentials-hub/essentials-hub";
import AddNewInvoice from "./back-office/client/add-new-invoice";
import AllEmployees from "./back-office/employees/all-employees";
import CreateEmployee from "./back-office/employees/create-employee";
import ApiKeyList from "./back-office/api-key-management/api-key-list";


export {
    Login,
    QuickSignUp,
    Lead,
    IsLogin, 
    RoleGuard,
    RootPage,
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
    ApiKeyList
}