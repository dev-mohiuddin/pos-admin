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
import AddNewCategoryDialog from "@/components/dialog/backoffice/essential-hub/add-new-category-dialog";
import UpdateNewCategoryDialog from "@/components/dialog/backoffice/essential-hub/edit-new-category-dialog";
import AddSubCategoryDialog from "@/components/dialog/backoffice/essential-hub/add-sub-category-dialog";
import EditSubCategoryDialog from "@/components/dialog/backoffice/essential-hub/edit-sub-category-dialog";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";
import {
  deleteCategory,
  clearMessages,
} from "@/redux/slice/restaurant-categories-slice";

function OutletCategoryTabs() {
  const [category, setCategory] = useState("category");
  const [addNewCategoryDialog, setaddNewCategoryDialog] = useState(false);
  const [addNewSubCtgDialgo, setAddNewSubCtgDialgo] = useState(false);
  const [itemsPerPage, setItemPerPage] = useState(10);

  const closeCategoryDialog = () => {
    setaddNewCategoryDialog(false);
  };

  const closeSubCtgDialog = () => {
    setAddNewSubCtgDialgo(false);
  };

  return (
    <TabsContent className={"bg-white dark:bg-transparent"} value="outlet">
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <Button
              variant={category === "category" ? "" : "outline"}
              onClick={() => setCategory("category")}
            >
              Category
            </Button>
            <Button
              onClick={() => setCategory("sub-category")}
              variant={category === "sub-category" ? "" : "outline"}
            >
              Sub Category
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Input
              placeholder="Search by Category name"
              className="max-w-sm flex-1"
            />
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
            {category === "category" ? (
              <Button onClick={() => setaddNewCategoryDialog(true)}>
                <Plus />
                Add New Category
              </Button>
            ) : (
              <Button onClick={() => setAddNewSubCtgDialgo(true)}>
                <Plus />
                Add New Sub-Category
              </Button>
            )}
          </div>
        </div>

        {category === "category" ? (
          <CategoryTable
            itemsPerPage={itemsPerPage}
            setItemPerPage={setItemPerPage}
          />
        ) : (
          <SubCategoryTable
            itemsPerPage={itemsPerPage}
            setItemPerPage={setItemPerPage}
          />
        )}
      </div>
      {/* dialog */}
      <AddNewCategoryDialog
        onClose={closeCategoryDialog}
        isOpen={addNewCategoryDialog}
      />
      <AddSubCategoryDialog
        onClose={closeSubCtgDialog}
        isOpen={addNewSubCtgDialgo}
      />
    </TabsContent>
  );
}

export default OutletCategoryTabs;

const CategoryTable = ({ itemsPerPage, setItemPerPage }) => {
  const [editCategoryDialog, seteditCategoryDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const { categories, createLoading } = useSelector(
    (state) => state.categories
  );
  const dispatch = useDispatch();

  const [item, setItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(categories?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visiblecategories = categories.slice(startIndex, endIndex);

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const closeEditDialog = () => {
    seteditCategoryDialog(false);
  };

  const deleteHandler = async (id) => {
    try {
      if (!id) {
        toast.error("ID is required to delete.");
        return;
      }
      const res = await dispatch(deleteCategory({ id: id, type: "category" }));
      if (deleteCategory.fulfilled.match(res)) {
        toast.success("Category deleted successfully!");
        dispatch(clearMessages());
      } else if (deleteCategory.rejected.match(res)) {
        toast.error("Category delete failed!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!.");
    } finally {
      closeDeleteDialog();
    }
  };

  return (
    <>
      <Table className="rounded-lg overflow-hidden mb-2">
        <TableHeader>
          <TableRow>
            <TableHead>Category Name</TableHead>
            <TableHead className={`text-right`}>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visiblecategories?.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item?.name}</TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <PenLine
                    onClick={() => {
                      seteditCategoryDialog(true);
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

        <DeleteConfirmDialog
          isOpen={deleteDialog}
          onClose={closeDeleteDialog}
          onConfirm={() => {
            deleteHandler(selectedId);
          }}
          isLoading={createLoading}
        />
        <UpdateNewCategoryDialog
          item={item}
          setItem={setItem}
          onClose={closeEditDialog}
          isOpen={editCategoryDialog}
        />
      </Table>
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};

const SubCategoryTable = ({ itemsPerPage, setItemPerPage }) => {
  const [editSubCtgDialog, seteditSubCtgDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const { subCategories, createLoading } = useSelector(
    (state) => state.categories
  );
  const dispatch = useDispatch();

  const [selectedId, setSelectedId] = useState(null);
  const [item, setItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(subCategories?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visiblesubCategories = subCategories.slice(startIndex, endIndex);

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const deleteHandler = async (id) => {
    try {
      if (!id) {
        toast.error("ID is required to delete.");
        return;
      }
      const res = await dispatch(
        deleteCategory({ id: id, type: "subcategory" })
      );
      if (deleteCategory.fulfilled.match(res)) {
        toast.success("Category deleted successfully!");
        dispatch(clearMessages());
      } else if (deleteCategory.rejected.match(res)) {
        toast.error("Category delete failed!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!.");
    } finally {
      closeDeleteDialog();
    }
  };

  const closeSubCtgDialog = () => {
    seteditSubCtgDialog(false);
  };
  return (
    <>
      <Table className="rounded-lg overflow-hidden mb-2">
        <TableHeader>
          <TableRow>
            <TableHead>Category Name</TableHead>
            <TableHead>Sub Category Name</TableHead>
            <TableHead className={`text-right`}>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visiblesubCategories?.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item?.name}</TableCell>
              <TableCell>{item?.parent?.name}</TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <PenLine
                    onClick={() => {
                      seteditSubCtgDialog(true);
                      setItem(item);
                    }}
                    className="w-4 h-4 cursor-pointer text-cyellow"
                  />
                  <Trash2
                    onClick={() => {
                      setDeleteDialog(true), setSelectedId(item?.id);
                    }}
                    className="w-4 h-4 cursor-pointer text-cred"
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        {/* dialog */}
        <DeleteConfirmDialog
          onClose={closeDeleteDialog}
          isOpen={deleteDialog}
          onConfirm={() => {
            deleteHandler(selectedId);
          }}
          isLoading={createLoading}
        />
        <EditSubCategoryDialog
          item={item}
          setItem={setItem}
          isOpen={editSubCtgDialog}
          onClose={closeSubCtgDialog}
        />
      </Table>
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};
