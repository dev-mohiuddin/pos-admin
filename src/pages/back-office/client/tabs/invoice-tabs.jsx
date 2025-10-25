import React from "react";
import { TabsContent, Tabs, TabsTrigger, TabsList } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Plus} from "lucide-react";
import InvoiceListTabs from "./invoice-list-tabs";
import SubscriptionTabs from "./subscription-tabs";
import { useNavigate } from "react-router-dom";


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

function InvoiceTabs() {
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
      value="invoice"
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
              onClick={() => navigate("/back-office/client/add-new-invoice")}
            >
              <Plus /> Add New Invoice
            </Button>
          </div>
        </div>

        <Tabs className="relative mt-4" defaultValue="invoice-list">
          <TabsList className="flex w-72 gap-2 items-start justify-start">
            <Separator className="absolute top-8" />
            <TabsTrigger value="invoice-list">Invoice List</TabsTrigger>
            <TabsTrigger value="subscription">Subscription pack</TabsTrigger>
          </TabsList>
          <InvoiceListTabs />
          <SubscriptionTabs />
        </Tabs>
      </div>
    </TabsContent>
  );
}

export default InvoiceTabs;
