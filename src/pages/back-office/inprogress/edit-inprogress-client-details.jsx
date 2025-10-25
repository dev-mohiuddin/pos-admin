import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Button } from "@/components/ui/button";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import FollowNotes from "../quick-signup/tabs/follow-notes";
import AssignessTabs from "../quick-signup/tabs/assigned-tabs";
import ClientDetailsTabs from "../quick-signup/tabs/client-details-tabs";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { sendToHotLead } from "@/api/lead";
import { toast } from "sonner";
import { clearLead } from "@/redux/slice/lead";


function EditInprogressClientDetails() {
  const [tabValue, setTabValue] = useState('client-details'); 
  const lead = useSelector((state) => state.lead.data);  
  const navigate = useNavigate(); 
  const dispatch = useDispatch();



  const activeTap = (tab) => {
    setTabValue(tab);
    console.log(tab);
  }

  console.log("tabValue", tabValue);


  

  // function SendToHotLead(){

  //   console.log("SendToHotLead", "SendToHotLead")
  //   if (!lead || !lead.id) {
  //     toast.error("Lead ID is missing. Cannot send to hot lead.");
  //     return;
  //   }

  //   sendToHotLead(lead.id).then((data) => { 
  //     if (data.status === "success") {
  //       toast.success("Client details saved successfully!");
  //         dispatch(clearLead());
  //       navigate("/back-office/hot-lead");
  //     } else {
  //       toast.error(data.message || "Failed to save client details.");
  //     }
  //   })
  //   .catch((error) => {
  //     console.error("Error fetching business details:", error);
  //     toast.error("An error occurred while fetching business details.");
  //   });
    
  // }


  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex items-center justify-between mb-4">
          <Breadcrumb
            pageName={{ title: "Update Hot Lead Client Details" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              { name: "In Progress", path: "/back-office/in-progress" },
              {
                name: "Client Details",
                path: "/back-office/in-progress/client-details",
              },
              {
                name: "Client Details Update",
                path: "/back-office/in-progress/client-details/edit",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <Button onClick={() => navigate(-1)} variant="destructive">Cancel</Button>
            {/* <Button className="bg-cgreen1 hover:bg-cgreen1/90 text-white">
              Save as Lead
            </Button> */}
            {/* <Button onClick={SendToHotLead} className="bg-cpink hover:bg-cpink/90 text-white">
              Save Hot Lead
            </Button> */}
            {/* <Button className="bg-cblue hover:bg-cblue/90 text-white">
              Send Demo
            </Button> */}
          </div>
        </div>

        <div className="mt-3 w-full">
          <Tabs
            className=" relative w-full"
            value={tabValue}
            onValueChange={setTabValue}
            defaultValue="client-details"
          >
            <TabsList className="grid grid-cols-7 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="client-details">Client Details</TabsTrigger>
              {/* <TabsTrigger value="assignees">Assignees</TabsTrigger>
              <TabsTrigger value="followup-notes">
                Follow up & Notes
              </TabsTrigger> */}
            </TabsList>
            <ClientDetailsTabs activeTap={activeTap} />
            {/* <AssignessTabs activeTap={activeTap} />
            <FollowNotes activeTap={activeTap} /> */}
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default EditInprogressClientDetails;
