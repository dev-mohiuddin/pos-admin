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
import AddNewFeatureDialog from "@/components/dialog/backoffice/module-permission/add-new-feature";
import UpdateFeatureDialog from "@/components/dialog/backoffice/module-permission/update-feature-dialog";

function FeatureTabs() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;
  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate();
  const [addFeatureDialog, setaddFeatureDialog] = useState(false);
  const [editFeatureDialog, seteditFeatureDialog] = useState(false);

  const closeEditFeature = () => {
    seteditFeatureDialog(false);
  };

  const closeAddNewFeature = () => {
    setaddFeatureDialog(false);
  };

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };
  return (
    <TabsContent className={"bg-white dark:bg-transparent"} value="Feature">
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-4">
          <h2 className="text-lg">Feature</h2>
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
            <Button onClick={() => setaddFeatureDialog(true)}>
              <Plus />
              Add New Feature
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Module ID</TableHead>
              <TableHead>Feature Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(null)
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell>Call Log</TableCell>
                  <TableCell>Module Type</TableCell>
                  <TableCell>Module Type</TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <PenLine
                        onClick={() => seteditFeatureDialog(true)}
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
      <AddNewFeatureDialog
        onClose={closeAddNewFeature}
        isOpen={addFeatureDialog}
      />
      <UpdateFeatureDialog
        onClose={closeEditFeature}
        isOpen={editFeatureDialog}
      />
    </TabsContent>
  );
}

export default FeatureTabs;
