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
import AddEquipmentsDialog from "@/components/dialog/backoffice/essential-hub/add-equipments-dialog";
import EditEquipmentsDialog from "@/components/dialog/backoffice/essential-hub/edit-equipments-dialog";
import { deleteExistingEquipment } from "@/redux/slice/equipments-slice";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux";

function EquipmentsTabs() {
  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [addEquipmentsDialog, setaddEquipmentsDialog] = useState(false);
  const [editEquipmentsDialog, seteditEquipmentsDialog] = useState(false);
  const [singleEquipment, setSingleEquipment] = useState(null);
  const { equipments } = useSelector((state) => state.equipments);
  const [itemsPerPage, setItemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(equipments?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visibleEquipments = equipments.slice(startIndex, endIndex);
  const [selectedId, setSelectedId] = useState(null);


  const closeEditEquipmentsDialog = () => {
    seteditEquipmentsDialog(false);
  };

  const closeEquipmentsDialog = () => {
    setaddEquipmentsDialog(false);
  };

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const deleteHandler = async (id) => {
    try {
      if (!id) {
        toast.error("ID is required to delete.");
        return;
      }
      const res = await dispatch(deleteExistingEquipment(id));
      if (deleteExistingEquipment.fulfilled.match(res)) {
        toast.success("Equipment Deleted successfully!");
      } else if (deleteExistingEquipment.rejected.match(res)) {
        toast.error("Equipment delete failed!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!.");
    } finally {
      closeEditEquipmentsDialog();
    }
  };
  return (
    <TabsContent className={"bg-white dark:bg-transparent"} value="equipments">
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-4">
          <Input placeholder="Search " className="max-w-sm flex-1" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <Select
                onValueChange={(value) => setItemPerPage(parseInt(value, 10))}
              >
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
            <Button onClick={() => setaddEquipmentsDialog(true)}>
              <Plus />
              Add New
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Equipment Name</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleEquipments?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.name}</TableCell>
                <TableCell>
                  <div className="flex gap-2 justify-end">
                    <PenLine
                      onClick={() => {
                        seteditEquipmentsDialog(true);
                        setSingleEquipment(item);
                      }}
                      className="w-4 h-4 cursor-pointer text-cyellow"
                    />
                    <Trash2
                      onClick={() => {
                        setDeleteDialog(true);
                        setSelectedId(item.id);
                      }}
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
      <DeleteConfirmDialog
        isOpen={deleteDialog}
        onClose={closeDeleteDialog}
        onConfirm={() => {
          deleteHandler(selectedId);
        }}
      />
      <AddEquipmentsDialog
        onClose={closeEquipmentsDialog}
        isOpen={addEquipmentsDialog}
      />
      <EditEquipmentsDialog
        item={singleEquipment}
        onClose={closeEditEquipmentsDialog}
        isOpen={editEquipmentsDialog}
      />
    </TabsContent>
  );
}

export default EquipmentsTabs;
