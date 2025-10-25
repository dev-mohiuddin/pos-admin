import MainLayout from "@/components/layout/main-layout";
import Breadcrumb from "@/components/common/breadcrumb";
import { backOfficeAdminLink } from "@/assets/constants";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import ClientList from "./tabs/client-list";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

function Client() {
  const navigate = useNavigate();
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
    <div className="flex items-center justify-between ">
          <Breadcrumb
          pageName={{ title: "All Clients" }}
          paths={[
            { name: "Back office", path: "/back-office" },
            { name: "Client", path: "/back-office/client" },
          ]}
        />
    </div>
        <div className="grid grid-cols-4 gap-5 mt-3">
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
            <p>Total Clients</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
            <p>Total this Week</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
            <p>Total This Month</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
            <p>difference from last year</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
          </div>
        </div>
        <div className="mt-3 w-full ">
          <Tabs
            className="relative w-full"
            defaultValue="client-list"
          >
            <TabsList className="flex !w-32 items-start justify-start">
              <Separator className="absolute top-8" />
              <TabsTrigger value="client-list">Client List</TabsTrigger>
            </TabsList>
            <ClientList />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default Client;
