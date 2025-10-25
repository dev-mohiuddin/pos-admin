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
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Eye, PenLine, Trash2 } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";
import AddNewSubscriptionDialog from "@/components/dialog/backoffice/client/add-new-subscription";

function SubscriptionTabs() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [subscriptionDialog, setSubscriptionDialog] = useState(false);

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };
  const closeSubscriptionDialog = () => {
    setSubscriptionDialog(false);
  };
  return (
    <TabsContent
      className={"bg-white dark:bg-transparent"}
      value="subscription"
    >
      <div className="px-4 py-2 w-full">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium">Subscription pack</h3>
          <Button onClick={() => setSubscriptionDialog(true)}>Add New</Button>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Outlet</TableHead>
              <TableHead>Legal Name</TableHead>
              <TableHead>Join date</TableHead>
              <TableHead>First Month</TableHead>
              <TableHead>Following Month</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(0)
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="flex items-center gap-2">
                    Bonoful
                  </TableCell>
                  <TableCell>ABC LTD</TableCell>
                  <TableCell>12/05/25</TableCell>
                  <TableCell>£ 50</TableCell>
                  <TableCell>£ 40</TableCell>
                  <TableCell>
                    <div className="text-cgreen1">Active</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <PenLine className="text-cyellow cursor-pointer w-4 h-4" />
                      <Trash2 className="text-cred cursor-pointer w-4 h-4" />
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
      <AddNewSubscriptionDialog
        isOpen={subscriptionDialog}
        onClose={closeSubscriptionDialog}
      />
    </TabsContent>
  );
}

export default SubscriptionTabs;
