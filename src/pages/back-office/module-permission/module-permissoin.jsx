import React from "react";
import { useState } from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import ModuleTabs from "./tabs/module-tabs";
import FeatureTabs from "./tabs/feature-tabs";
import PermissionTabs from "./tabs/permission-tabs";
import RoleTabs from "./tabs/role-tabs";
import UserPermissionTabs from "./tabs/user-permission-tabs";

function ModulePermission() {
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Software Module" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              {
                name: "Software Module",
                path: "/back-office/module-permission",
              },
            ]}
          />
        </div>

        <div className="mt-5">
          <Tabs className="relative w-full" defaultValue="Module">
            <TabsList className="flex gap-2 items-start justify-start w-[520px]">
              <Separator className="absolute top-8" />
              <TabsTrigger value="Module">Module</TabsTrigger>
              <TabsTrigger value="Feature">Feature</TabsTrigger>
              <TabsTrigger value="Permission">Permission</TabsTrigger>
              <TabsTrigger value="Role">Role</TabsTrigger>
              <TabsTrigger value="User-Permission">User Permission</TabsTrigger>
            </TabsList>
            <ModuleTabs />
            <FeatureTabs />
            <PermissionTabs />
            <RoleTabs />
            <UserPermissionTabs />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default ModulePermission;
