import React, { useEffect } from "react";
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
import { Eye, PenLine, Trash2, FileDown } from "lucide-react";
import CustomPagination from "@/components/common/pagination";
import DeleteConfirmDialog from "@/components/dialog/utils/delete-confirm-dialog";
import { useNavigate } from "react-router-dom";
import { deleteHotLeadApi, getAllHotLeads } from "@/api/hot-lead";
import { useDispatch } from "react-redux";
import { setHotLead, setHotLeadId } from "@/redux/slice/hot-lead";
import { toast } from "sonner";
import { get } from "react-hook-form";
import { setClientId } from "@/redux/slice/quick-signup-slice";

const data = [
  {
    name: "jems",
    phone: "+695986595",
    type: "Restaurant",
    postcode: "1245",
    followUp: "01.05.25",
    assignedBy: "Richard Patric",
    assignedTo: "Kutub Costa",
  },
  // ... Add rest of your data here
];

function HotLeadList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState();
  const [hotLeads, setHotLeads] = useState([]);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedHotLead, setSelectedHotLead] = useState(null);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");

  const navigate = useNavigate()
  const dispatch = useDispatch(); 

  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };


  function getHotLead(currentPage, limit, search){
    getAllHotLeads(currentPage, limit, search)
      .then((response) => {
        console.log(response);
        if (response?.status == "success") {
          setHotLeads(response?.data?.hot_leads || []);
          setPagination(response?.data?.pagination);
        }
      })
      .catch((error) => {
        console.log(error);
    });
  }


  useEffect(() => {
    getHotLead(currentPage, limit, search);
  }, [currentPage, limit, search]);


    function deleteLead(id){
      console.log("delete hot lead");

      deleteHotLeadApi(id).then((data) => { 
        // console.log(data);
        
        if(data.status == "success"){
          toast.success("Lead deleted successfully"); 
          closeDeleteDialog();
          getHotLead(currentPage, 10, "");
        }
      })
      .catch((err) => {
        console.log(err);
      }); 
    }





  return (
    <TabsContent className={'bg-white dark:bg-transparent'} value="hot-lead-list">
      <div className="p-4 w-full">
        <div className="flex items-center justify-between mb-3">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by customer name" className="max-w-sm" />
          <div className="flex items-center gap-4">
            <Button variant="outline">
              <FileDown /> Export
            </Button>
            <div className="flex items-center gap-2">
              <span>Show</span>
              <Select  onValueChange={setLimit}>
                <SelectTrigger className="w-[70px]">
                  <SelectValue placeholder="10" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="30">30</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Table className="rounded-lg overflow-hidden mb-2">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Business Type</TableHead>
              <TableHead>Post Code</TableHead>
              <TableHead>Follow Up Date</TableHead>
              <TableHead>Assigned By</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            { hotLeads.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="flex items-center gap-2">
                    {
                      item.file_manager_url ?
                      <img
                      src={item.file_manager_url}
                      alt="avatar"
                      className="w-6 h-6 rounded-full"
                    />
                    :
                    <img
                      src="https://placehold.co/28x28"
                      alt="avatar"
                      className="w-6 h-6 rounded-full"
                    />
                    }
                   { `${item.first_name} ${item.last_name}`}
                  </TableCell>
                  <TableCell>{item.phone_number}</TableCell>
                  <TableCell>{item.business_type}</TableCell>
                  <TableCell>{item.postcode}</TableCell>
                  <TableCell>{item.follow_up_date && new Date(item.follow_up_date).toLocaleDateString()}</TableCell>
                  <TableCell>{item.assignedBy}</TableCell>
                  <TableCell>{item.assignedTo}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Eye onClick={()=> { dispatch(setHotLead(item)); dispatch(setHotLeadId(item.id)); dispatch(setClientId(item.client_id)); navigate("/back-office/hot-lead/client-details")}} className="w-4 h-4 cursor-pointer" />
                      {/* <PenLine className="w-4 h-4 cursor-pointer text-cyellow" /> */}
                      <Trash2
                        onClick={() =>{ setDeleteDialog(true); setSelectedHotLead(item.id)}}
                        className="w-4 h-4 cursor-pointer text-cred"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <CustomPagination
          currentPage={pagination?.current_page || 1}
          totalPages={ Number(pagination?.last_page )|| 1}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
      {/* dialog */}
      <DeleteConfirmDialog onClose={closeDeleteDialog} isOpen={deleteDialog} onConfirm={() => deleteLead(selectedHotLead)} />
    </TabsContent>
  );
}

export default HotLeadList;
