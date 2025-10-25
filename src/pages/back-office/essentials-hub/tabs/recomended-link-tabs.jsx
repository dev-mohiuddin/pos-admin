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
import AddRecommendedLinkDialog from "@/components/dialog/backoffice/essential-hub/add-recommended-link-dialog";
import UpdateRecommendedLinkDialog from "@/components/dialog/backoffice/essential-hub/update-recommended-link";
import { useSelector, useDispatch } from "react-redux";
import { deleteRecommendedLinkById } from "@/redux/slice/recommendedlink-slice";
import { toast } from "sonner";

function RecommendedLinkTabs() {
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [addRecommendedDialog, setaddRecommendedDialog] = useState(false);
  const [editRecommendedLinkDialog, seteditRecommendedLinkDialog] =
    useState(false);
  const { allLinks, success, error } = useSelector((state) => state.recommendedlink);
  const dispatch = useDispatch();
  const [itemsPerPage, setItemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(allLinks?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visibleLinks = allLinks?.slice(startIndex, endIndex);
  const [item, setItem] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const closeUpdateRecommendedDialog = () => {
    seteditRecommendedLinkDialog(false);
  };

  const closeAddRecommendedDialog = () => {
    setaddRecommendedDialog(false);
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
      const res = await dispatch(deleteRecommendedLinkById(id));
      if (deleteRecommendedLinkById.fulfilled.match(res)) {
        toast.success(success);
      } else if (deleteRecommendedLinkById.rejected.match(res)) {
        toast.error(error);
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!.");
    } finally {
      closeDeleteDialog();
    }
  };

  return (
    <TabsContent className={"bg-white dark:bg-transparent"} value="link">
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
            <Button onClick={() => setaddRecommendedDialog(true)}>
              <Plus />
              Add New
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Company Name</TableHead>
              <TableHead>URL</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleLinks?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.url}</TableCell>
                <TableCell>
                  <div className="flex gap-2 justify-end">
                    <PenLine
                      onClick={() => {
                        seteditRecommendedLinkDialog(true);
                        setItem(item);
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
        onConfirm={() => {
          deleteHandler(selectedId);
        }}
        onClose={closeDeleteDialog}
        isOpen={deleteDialog}
      />
      <AddRecommendedLinkDialog
        onClose={closeAddRecommendedDialog}
        isOpen={addRecommendedDialog}
      />
      <UpdateRecommendedLinkDialog
        item={item}
        onClose={closeUpdateRecommendedDialog}
        isOpen={editRecommendedLinkDialog}
      />
    </TabsContent>
  );
}

export default RecommendedLinkTabs;
