import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Search, FileDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, User } from "lucide-react";
import { Link } from "react-router-dom";
import APIKeyTable from "@/components/table/api-key-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import CustomPagination from "@/components/common/pagination";
import { Label } from "@/components/ui/label";
import AddNewApiKeyDialog from "@/components/dialog/backoffice/api-key/create-api-key-dialog";
import { useDispatch, useSelector } from "react-redux";
import Loading from "@/components/common/loading";
import { handleThunkApi } from "@/lib/utils";

function ApiKeyList() {
  const dispatch = useDispatch();
  const [openApiKeyDialog, setOpenApiKeyDialog] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState({
    status: "",
  });

  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // if (getLoading) return <Loading />;

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <Breadcrumb
          pageName={{ title: "API Key Management", icon: false }}
          paths={[
            { name: "Backoffice", path: "/backoffice" },
            {
              name: "API Key Management",
              path: "/backoffice/api-key-management",
            },
          ]}
        />
        <div className="flex flex-col gap-5 mt-5">
          <div className="flex justify-end">
            <Button onClick={() => setOpenApiKeyDialog(true)} className="">
              <Plus /> Add New API Key
            </Button>
          </div>
          <div className="grid grid-cols-4 gap-5"></div>

          <Card>
            <CardHeader>
              <div className="w-full flex justify-between lg:flex-row flex-col gap-5 items-start lg:items-center">
                <div className="w-[260px]">
                  <div className="flex flex-col gap-3">
                    <div className="relative">
                      <Search
                        size={18}
                        className="text-cwhite3 absolute top-2 left-2"
                      />
                      <Input
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search by Restaurant ID"
                        className="bg-cblack3 pl-8"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col  gap-2 justify-end items-end">
                  <div className="flex gap-3 justify-center items-center">
                    <div className="relative">
                      <Select
                        onValueChange={(value) =>
                          setFilters((prev) => ({
                            ...prev,
                            status: value === "0" ? "" : value,
                          }))
                        }
                      >
                        <SelectTrigger className="w-[100px]">
                          <SelectValue placeholder="Filter by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">All</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button variant={"outline"}>
                      <FileDown /> Export
                    </Button>
                    <div className="flex gap-1 justify-center items-center">
                      <Label>Show</Label>
                      <Select
                        onValueChange={(value) => setPerPage(Number(value))}
                        value={perPage.toString()}
                      >
                        <SelectTrigger className="w-[70px]">
                          <SelectValue placeholder="10" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="20">20</SelectItem>
                            <SelectItem value="40">40</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <APIKeyTable data={[]} />
            </CardContent>
            <CardFooter>
              {/* <CustomPagination
                currentPage={pagination?.current_page}
                totalPages={pagination?.last_page}
                onPageChange={handlePageChange}
              /> */}
            </CardFooter>
          </Card>
        </div>
      </div>

      <AddNewApiKeyDialog
        isOpen={openApiKeyDialog}
        onClose={() => setOpenApiKeyDialog(false)}
      />
    </MainLayout>
  );
}

export default ApiKeyList;
