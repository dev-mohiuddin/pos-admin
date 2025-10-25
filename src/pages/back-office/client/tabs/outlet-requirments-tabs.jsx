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
import { Eye, PenLine, Trash2, Plus, Info } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const data = [
  {
    tradingName: "ABC",
    legalName: "Bonoful",
    address: "Dhaka",
    category: "PUB",
    module: "16",
    status: true,
    seDate: "2023-10-01",
    outlet: "2",
  },
  // ... Add rest of your data here
];

function OutletRequirmentsTabs() {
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
      value="outlet-requirements"
    >
      <div className="p-4 w-full">
        <div className="flex gap-5 items-center justify-between mb-3">
          <Input
            placeholder="Search by customer name"
            className="max-w-sm flex-1"
          />
          <div className="flex items-center gap-4">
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
            <Button
              onClick={() =>
                navigate("/back-office/client/add-new-outlet-requirements")
              }
            >
              <Plus /> Add New Outlet & Requirments
            </Button>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Trading Name</TableHead>
              <TableHead>Legal Name</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Module</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>S.E Date</TableHead>
              <TableHead className={`text-right`}>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array(8)
              .fill(data[0])
              .map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.tradingName}</TableCell>
                  <TableCell>{item.legalName}</TableCell>
                  <TableCell>
                    <div className="flex gap-1.5 items-center">
                      {item.address}

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info
                            className="text-muted-foreground cursor-pointer"
                            size={16}
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>48 - 50 St Augustines Street</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <div className="flex gap-1.5 items-center">
                      {item.module}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info
                            className="text-muted-foreground cursor-pointer"
                            size={16}
                          />
                        </TooltipTrigger>
                        <ModuleTooltip />
                      </Tooltip>
                    </div>
                  </TableCell>
                  <TableCell
                    className={`${
                      item.status ? "text-cgreen1" : "text-cred"
                    } flex gap-1.5 items-center`}
                  >
                    <Switch /> {item.status ? "Active" : "Inactive"}
                  </TableCell>
                  <TableCell>{item.seDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <Eye
                        onClick={() =>
                          navigate(
                            "/back-office/client/outlet-requirements-details"
                          )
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

export default OutletRequirmentsTabs;

const ModuleTooltip = () => {
  return (
    <TooltipContent className={`w-60`}>
      <h2 className="text-base font-medium pb-2 px-2 border-b">
        Software Module
      </h2>
      <div className="px-4 mt-3 pb-2">
        <ol className="list-decimal flex flex-col gap-2  pl-4 text-base">
          <li className="" >Call Log</li>
          <li className="" >Orders History</li>
          <li className="" >Take Orders</li>
          <li className="" >Backoffice</li>
          <li className="" >Deshbaord</li>
          <li className="" >Online Ordering</li>
          <li className="" >Table</li>
          <li className="" >Reservation</li>
          <li className="" >Drivers</li>
          <li className="" >Loyalty-offer</li>
          <li className="" >Table-Side Self Ordering</li>
          <li className="" >Resbook</li>
          <li className="" >Kiosk</li>
          <li className="" >Micro-View</li>
          <li className="" >Marketing</li>
          <li className="" >CDB</li>
        </ol>
      </div>
    </TooltipContent>
  );
};
