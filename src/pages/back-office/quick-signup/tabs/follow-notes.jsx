import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { CreateNewFollowNotesDialog } from "@/components/dialog/backoffice/quick-signup/quick-signup-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { getAllHotLeadFollowUps } from "@/api/quick-signup";
import { useSelector } from "react-redux";
import { getLeadFollowUps } from "@/api/lead";



function FollowNotes() {
  const location = useLocation(); 
  const [followNotesModal, setFollowNotesModal] = useState(false);
  const clientId = useSelector((state) => state.quick_signup.client_detail_id);
  const leadId = useSelector((state) => state.lead.lead_id);
  const [followUpNotes, setFollowUpNotes] = useState([]);
  const [followUpNotesLoading, setFollowUpNotesLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const closeFollowNotesModal = () => {
    setFollowNotesModal(false);
  };

  // console.log("follow up running");

  function getFollowUp(clientId, page, limit) {

      getAllHotLeadFollowUps(clientId, page, limit)
      .then((response) => {
        // console.log(response, "response");
        setFollowUpNotes(response?.data?.followUps);
      })
      .catch((error) => {
        console.error(error, "error");
      });

  }

  useEffect(() => {
    // console.log("Fetching follow ups");
    if("/back-office/quick-signup" === location.pathname) {
      if (clientId) {
        getFollowUp(clientId, page, limit);
      }
    }else{
      if (leadId) {
        getLeadFollowUps(leadId, page, limit).then((response) => {
          console.log(response, "response");
          if(response?.status === "success"){
            setFollowUpNotes(response?.data?.leadFollowUps);
          }
        });
      }
    }
      

  }, [ page, limit]);


  console.log("followUpNotes", followUpNotes);


  return (
    <TabsContent value="followup-notes">
      <div className="mt-3 flex justify-between items-center'">
        <h2 className="text-lg">Follow Up & Notes</h2>
        {
            "/back-office/lead/client-details" !== location.pathname && 
          
          <Button
            onClick={() => setFollowNotesModal(true)}
            className="bg-cgreen2 hover:bg-cgreen2/90"
          >
            <Plus size={20} />
            Create New Follow Up & Notes
          </Button>
        }
      </div>

      <Card className="px-4 mt-5">
        <Table className="w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="">Date</TableHead>
              <TableHead className="text-center">Time</TableHead>
              <TableHead className="text-center">Contact Preference</TableHead>
              <TableHead className="text-end">Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {followUpNotes.map((follow, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{follow.follow_up_date}</TableCell>
                  <TableCell className="text-center">{follow.follow_up_time}</TableCell>
                  <TableCell className="text-center">
                    {follow.communication_type}
                  </TableCell>
                  <TableCell className="text-end">{follow.notes}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Card>

      {/* dialog */}
      <CreateNewFollowNotesDialog
        isOpen={followNotesModal}
        onClose={closeFollowNotesModal}
        set={setFollowUpNotes}
      />
    </TabsContent>
  );
}

export default FollowNotes;
