import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Eye, PenLine, Trash2, Plus, Info } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import AddNewModuleDialog from "@/components/dialog/backoffice/module-permission/add-new-module-dialog";
import UpdateNewModuleDialog from "@/components/dialog/backoffice/module-permission/update-new-module-dialog";

function UserPermissionTabs() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;
  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate();
  const [addModuleDialog, setAddModuleDialog] = useState(false);
  const [editModuleDialog, setEditModuleDialog] = useState(false);

  const closeEditModule = () => {
    setEditModuleDialog(false);
  };

  const closeAddNewModule = () => {
    setAddModuleDialog(false);
  };

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };
  return (
    <TabsContent
      className={"bg-white dark:bg-transparent"}
      value="User-Permission"
    >
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-4">
          <h2 className="text-lg">User Permission</h2>
          <div className="flex items-center gap-4">
            <Input
              placeholder="Search by Module Name"
              className="max-w-sm flex-1"
            />
            <div className="flex items-center gap-2">
              <span>Show</span>
              <Select>
                <SelectTrigger className="w-[70px]">
                  <SelectValue placeholder="10" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="30">30</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => navigate("/back-office/module-permission/add-user-permission")}>
              <Plus /> Add New User Permission
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Module name</TableHead>
              <TableHead>Permission name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(null)
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell>Call Log</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2">
                      12
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info
                            className="text-muted-foreground cursor-pointer"
                            size={16}
                          />
                        </TooltipTrigger>
                        <PermissionTooltip />
                      </Tooltip>
                    </span>
                  </TableCell>
                  <TableCell
                    className={`${
                      true ? "text-cgreen1" : "text-cred"
                    } flex gap-1.5 items-center`}
                  >
                    <Switch /> {true ? "Active" : "Inactive"}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <Eye
                        onClick={() => setEditModuleDialog(true)}
                        className="w-4 h-4 cursor-pointer "
                      />
                      <PenLine
                        onClick={() => navigate("/back-office/module-permission/update-user-permission")}
                        className="w-4 h-4 cursor-pointer text-cyellow"
                      />
                      <Trash2
                        onClick={() => setDeleteDialog(true)}
                        className="w-4 h-4 cursor-pointer text-cred"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
      {/* dialog */}
      <DeleteConfirmDialog onClose={closeDeleteDialog} isOpen={deleteDialog} />
      <AddNewModuleDialog
        onClose={closeAddNewModule}
        isOpen={addModuleDialog}
      />
      <UpdateNewModuleDialog
        onClose={closeEditModule}
        isOpen={editModuleDialog}
      />
    </TabsContent>
  );
}

export default UserPermissionTabs;

const PermissionTooltip = () => {
  return (
    <TooltipContent className={`w-60`}>
      <h2 className="text-base font-medium pb-2 px-2 border-b">
        Software Module
      </h2>
      <div className="px-4 mt-3 pb-2">
        <ol className="list-decimal flex flex-col gap-2  pl-4 text-base">
          <li className="">Call Log</li>
          <li className="">Orders History</li>
          <li className="">Take Orders</li>
          <li className="">Backoffice</li>
          <li className="">Deshbaord</li>
          <li className="">Online Ordering</li>
          <li className="">Table</li>
          <li className="">Reservation</li>
          <li className="">Drivers</li>
          <li className="">Loyalty-offer</li>
          <li className="">Table-Side Self Ordering</li>
          <li className="">Resbook</li>
          <li className="">Kiosk</li>
          <li className="">Micro-View</li>
          <li className="">Marketing</li>
          <li className="">CDB</li>
        </ol>
      </div>
    </TooltipContent>
  );
};
