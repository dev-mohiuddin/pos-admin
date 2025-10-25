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
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Eye, PenLine, Trash2, Plus, Grid3X3, List } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";

const data = [
  {
    tradingName: "ABC",
    legalEntry: "LTD",
    legalName: "Bonoful",
    phone: "8123456789",
    outlet: "2",
  },
  // ... Add rest of your data here
];

function BusinessLocationTabs() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;
  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate();

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };
  return (
    <TabsContent className={'bg-white dark:bg-transparent'} value="business-location">
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-3">
          <Input placeholder="Search by customer name" className="max-w-sm flex-1" />
          <div className="flex items-center gap-4">
            <Button variant="outline">
              <Grid3X3 className="" />
            </Button>
            <Button >
              <List className="" />
            </Button>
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
            <Button onClick={() => navigate("/back-office/client/add-business-location")}>
              <Plus /> Add new Business
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Trading Name</TableHead>
              <TableHead>Legal Entry</TableHead>
              <TableHead>Legal Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Outlet</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(data[0])
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.tradingName}</TableCell>
                  <TableCell>{item.legalEntry}</TableCell>
                  <TableCell>{item.legalName}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.outlet}</TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <Eye
                        onClick={() =>
                          navigate("/back-office/client/business-location-details")
                        }
                        className="w-4 h-4 cursor-pointer"
                      />
                      <PenLine className="w-4 h-4 cursor-pointer text-cyellow" />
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
    </TabsContent>
  );
}

export default BusinessLocationTabs;
