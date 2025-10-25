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
import { deleteLeadApi, getAllLeads } from "@/api/lead";
import { useDispatch } from "react-redux";
import { setLead, setLeadId } from "@/redux/slice/lead";
import { toast } from "sonner";
import { defaultImage } from "@/assets";


function LeadList() {

  const [deleteDialog, setDeleteDialog] = useState(false);
  const navigate = useNavigate()
  const closeDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({ });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const dispatch = useDispatch();



  function getLead(page, limit, search) {

    getAllLeads(page, limit, search) 
      .then((data) => {
        console.log("Not Draft leads", data);
        if(data.status == "success") {
          setLeads(data.data.leads);
          setPagination(data.data.pagination);
        }
        
      })
      .catch((err) => {
        console.log(err);
      });
    }

    useEffect(() => {
      getLead(page, limit, search);

    }, [page, limit, search]);


    function deleteLead(id){
      console.log("delete lead");

      deleteLeadApi(id).then((data) => {
        console.log(data);
        
        if(data.status == "success"){
          toast.success("Lead deleted successfully"); 
          closeDeleteDialog();
          getLead(page, limit);
        }
      })
      .catch((err) => {
        console.log(err);
      }); 
    }

    console.log("page", page);
    console.log("limit", limit);

  return (
    <TabsContent className={'bg-white dark:bg-transparent'} value="lead-list">
      <div className="p-4 w-full">
        <div className="flex items-center justify-between mb-3">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search " className="max-w-sm" />
          <div className="flex items-center gap-4">
            <Button variant="outline">
              <FileDown /> Export
            </Button>
            <div className="flex items-center gap-2">
              <span>Show</span>
              <Select onValueChange={(value) => setLimit(value)} >
                <SelectTrigger className="w-[70px]">
                  <SelectValue placeholder={limit} />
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
            {leads && leads.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="flex items-center gap-2">
                    <img
                      src={item.file_manager_url ? item.file_manager_url : defaultImage} 
                      alt="avatar"
                      className="w-6 h-6 rounded-full"
                    />
                    {item.first_name? `${item.first_name} ${item.last_name}`: "N/A"}
                  </TableCell>
                  <TableCell>{item.phone_number || "N/A"} </TableCell>
                  <TableCell>{item.business_type || "N/A"} </TableCell>
                  <TableCell>{item.postcode || "N/A"} </TableCell>
                  <TableCell>{item.follow_up_date || "N/A"} </TableCell>
                  <TableCell>{item.assigned_by || "N/A"} </TableCell>
                  <TableCell>{item.assigned_to || "N/A"} </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Eye onClick={()=>{ dispatch(setLeadId(item.id)); dispatch(setLead(item)); navigate("/back-office/lead/client-details") }} className="w-4 h-4 cursor-pointer" />
                      <PenLine onClick={()=>{ dispatch(setLeadId(item.id)); dispatch(setLead(item)); navigate("/back-office/lead/edit") }} className="w-4 h-4 cursor-pointer text-cyellow" />
                      <Trash2
                        onClick={() =>{ setDeleteDialog(true); setSelectedLead(item.id)}}
                        className="w-4 h-4 cursor-pointer text-cred"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <CustomPagination
          currentPage={pagination?.current_page}
          totalPages={pagination?.last_page}
          onPageChange={(page) => setPage(page)}
        />
      </div>
      {/* dialog */}
      <DeleteConfirmDialog onClose={closeDeleteDialog} isOpen={deleteDialog} onConfirm={() => deleteLead(selectedLead)} />
    </TabsContent>
  );
}

export default LeadList;
