import React, { useState } from "react";
import { backOfficeAdminLink } from "@/assets/constants";
import MainLayout from "@/components/layout/main-layout";
import Breadcrumb from "@/components/common/breadcrumb";
import { Card } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";

const schema = z.object({
  emploayId: z.string().min(1, "Employee name is required"),
  transport: z.string().min(1, "Required"),
  medical: z.string().min(1, "Required"),
  bonus: z.string().min(1, "Required"),
  mobileAllowance: z.string().min(1, "Required"),
});

const permissions = ["Allow All", "View", "Add", "Edit", "Delete"];
const modules = [
  "Over View",
  "Ownwe profile",
  "Reports & Analytics",
  "Stock & Inventory",
  "Cost Management",
  "Menu Management",
  "Business Management",
  "Staff Management",
  "Staff",
  "Role Access",
  "Payroll",
  "Staff Schedule",
  "Staff Reports",
  "Holidays",
  "Leaves settings",
  "Bussiness Development",
  "Out-Let management",
];

const initialState = modules.map((module) => ({
  module,
  permissions: {
    view: false,
    add: false,
    edit: false,
    delete: false,
  },
}));

function UpdateNewRole() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const [rows, setRows] = useState(initialState);

  const handleCheck = (moduleIndex, permission, checked) => {
    setRows((prev) => {
      const updated = [...prev];
      if (permission === "allowAll") {
        updated[moduleIndex].permissions = {
          view: checked,
          add: checked,
          edit: checked,
          delete: checked,
        };
      } else {
        updated[moduleIndex].permissions[permission] = checked;
      }
      return updated;
    });
  };

  const isAllChecked = (permissions) =>
    permissions.view &&
    permissions.add &&
    permissions.edit &&
    permissions.delete;

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <Breadcrumb
          pageName={{ title: "Update Role", icon: true }}
          paths={[
            { name: "Backoffice", path: "/back-office" },
            {
              name: "Software Module",
              path: "/back-office/module-permission",
            },
            {
              name: "Update Role",
              path: "/back-office/module-permission/update-new-role",
            },
          ]}
        />
        <Card className={"px-4 mt-5"}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((data) => {
                console.log("Form Data:", data);
                console.log("Permission Table:", rows);
              })}
              className="flex flex-col gap-5"
            >
              <div className="grid md:grid-cols-3 grid-cols-1 gap-5">
                <FormInput
                  name={"emploayId"}
                  placeholder={"Write role name"}
                  form={form}
                  label={"Name"}
                  type="text"
                />
                <FormInput
                  name={"emploayId"}
                  placeholder={"Write something"}
                  form={form}
                  label={"Description"}
                  type="text"
                />
                <FormInput
                  name={"emploayId"}
                  placeholder={"Write something"}
                  form={form}
                  label={"Role Type"}
                  type="text"
                />
              </div>
              <Label>Permissions</Label>
              <div className="mt- flex items-center w-full border dark:bg-input/30 rounded-md h-10 px-4 gap-2">
                <Switch />
                <Label>Call log</Label>
              </div>
              <div className="mt- flex items-center w-full border dark:bg-input/30 rounded-md h-10 px-4 gap-2">
                <Switch />
                <Label>Orders History</Label>
              </div>
              {/* Role Permission Table Starts */}
              <div className="dark:bg-input/30 p-4 rounded-md overflow-x-auto">
                <div className="gap-2 mb-4 flex items-center">
                  <Switch />
                  Back office
                </div>
                <Table className="w-full text-sm">
                  <TableHeader>
                    <TableRow className="text-left border-b border-t-0 border-x-0">
                      <TableHead className="p-2">Modules</TableHead>
                      {permissions.map((perm) => (
                        <TableHead key={perm} className="p-2">
                          {perm}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((row, moduleIndex) => (
                      <TableRow key={row.module} className="border-b">
                        <TableCell className="p-2">{row.module}</TableCell>
                        <TableCell className="p-2">
                          <Checkbox
                            checked={isAllChecked(row.permissions)}
                            onCheckedChange={(checked) =>
                              handleCheck(moduleIndex, "allowAll", checked)
                            }
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Checkbox
                            checked={row.permissions.view}
                            onCheckedChange={(checked) =>
                              handleCheck(moduleIndex, "view", checked)
                            }
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Checkbox
                            checked={row.permissions.add}
                            onCheckedChange={(checked) =>
                              handleCheck(moduleIndex, "add", checked)
                            }
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Checkbox
                            checked={row.permissions.edit}
                            onCheckedChange={(checked) =>
                              handleCheck(moduleIndex, "edit", checked)
                            }
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Checkbox
                            checked={row.permissions.delete}
                            onCheckedChange={(checked) =>
                              handleCheck(moduleIndex, "delete", checked)
                            }
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {/* Role Permission Table Ends */}

              <div className="mt-3">
                <Button
                  type="submit"
                  className="bg-cgreen1 w-full hover:bg-cgreen1/90 cursor-pointer"
                >
                  Update
                </Button>
              </div>
            </form>
          </Form>
        </Card>
      </div>
    </MainLayout>
  );
}

export default UpdateNewRole;
