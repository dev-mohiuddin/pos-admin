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
import { Checkbox } from "@/components/ui/checkbox";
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

function RoleTabs() {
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
    <TabsContent className={"bg-white dark:bg-transparent"} value="Role">
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-4">
          <h2 className="text-lg">Role</h2>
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
            <Button onClick={()=> navigate("/back-office/module-permission/add-new-role")}>
              <Plus /> Add New Role
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Role Type</TableHead>
              <TableHead>Permissions</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(null)
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell>Manager</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Module Type</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2">
                      {" "}
                      2 <Eye size={18} />
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <Eye
                        onClick={() => setEditModuleDialog(true)}
                        className="w-4 h-4 cursor-pointer "
                      />
                      <PenLine
                        onClick={() => navigate("/back-office/module-permission/update-new-role")}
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

export default RoleTabs;
