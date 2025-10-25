import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Eye, Pencil, Trash2, ArrowUpDown } from "lucide-react";
import { blankImage } from "@/assets";
import { dateFormater } from "@/lib/utils";
import DeleteConfirmDialog from "../dialog/utils/delete-confirm-dialog";
import { Link } from "react-router-dom";
import {
  deleteEmployeeById,
  clearEmployeeMessages,
} from "@/redux/slice/employees-sllice";
import { useDispatch } from "react-redux";
import { handleThunkApi } from "@/lib/utils";

export default function APIKeyTable({ data: initialData }) {
  const dispatch = useDispatch();
  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(false);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setData(sortedData);
  };

  const toggleStatus = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item?.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  const handleDelete = async (id) => {
    await handleThunkApi({
      type: "delete",
      payload: id,
      dispatch,
      thunks: {
        delete: deleteEmployeeById,
      },
      onSuccess: () => setDeleteDialog(false),
      clearAction: clearEmployeeMessages,
      successMsg: "Employee deleted successfully.",
      errorMsg: "Failed to delete employee",
    });
  };

  return (
    <div className="">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("Restaurant ID")}
            >
              Restaurant ID <ArrowUpDown className="inline w-4 h-4 ml-1" />
            </TableHead>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("name")}
            >
              Restaurant Name <ArrowUpDown className="inline w-4 h-4 ml-1" />
            </TableHead>
            <TableHead>Key</TableHead>
            <TableHead>Api Secret</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Expires_at</TableHead>
            <TableHead className={"text-right"}>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data && data?.length > 0 ? (
            data?.map((item, key) => (
              <TableRow key={key}>
                <TableCell>{item?.unique_id}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <img
                    src={item?.file_manager_url ?? blankImage}
                    alt="avatar"
                    className="w-6 h-6 rounded-full"
                  />
                  {item?.user?.first_name}
                </TableCell>
                <TableCell>{item?.designation}</TableCell>
                <TableCell>{item?.user?.phone}</TableCell>
                <TableCell>
                  {dateFormater(item?.joining_date, "dd MMM yyyy")}
                </TableCell>
                <TableCell>
                  <Switch
                    checked={item?.status}
                    onCheckedChange={() => toggleStatus(item?.id)}
                  />
                </TableCell>
                <TableCell className="flex gap-2 justify-end">
                  <Eye className="cursor-pointer " />
                  <Link state={item} to={`/back-office/employee/update`}>
                    <Pencil size={20} className="cursor-pointer text-cyellow" />
                  </Link>
                  <Trash2
                    onClick={() => {
                      setSelectedItem(item);
                      setDeleteDialog(true);
                    }}
                    size={20}
                    className="cursor-pointer text-cred"
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="text-center">
                No data available.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <DeleteConfirmDialog
        isOpen={deleteDialog}
        onClose={() => {
          setSelectedItem(null);
          setDeleteDialog(false);
        }}
        onConfirm={() => handleDelete(selectedItem?.id)}
      />
    </div>
  );
}
