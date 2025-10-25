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
import { useState } from "react";
import { Eye, PenLine, Trash2 } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";

function InvoiceListTabs() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;
  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate();

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };
  return (
    <TabsContent
      className={"bg-white dark:bg-transparent"}
      value="invoice-list"
    >
      <div className="p-4 w-full">
        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Issue date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Outlet</TableHead>
              <TableHead>Legal Name</TableHead>
              <TableHead>Pay Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Issued by</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(0)
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="flex items-center gap-2">
                    MS0002
                  </TableCell>
                  <TableCell>12/05/25</TableCell>
                  <TableCell>12/05/25</TableCell>
                  <TableCell>DEF</TableCell>
                  <TableCell>ABC LTD</TableCell>
                  <TableCell>Bank</TableCell>
                  <TableCell>
                    <div className="text-cgreen1">Paid</div>
                  </TableCell>
                  <TableCell>Admin</TableCell>
                  <TableCell>
                    <div className="flex justify-end">
                      <Eye
                        onClick={() =>
                          navigate("/back-office/client/invoice-details")
                        }
                        className="w-4 h-4 cursor-pointer"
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
    </TabsContent>
  );
}

export default InvoiceListTabs;
