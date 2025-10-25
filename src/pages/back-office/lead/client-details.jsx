import React, { use } from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import AssignessTabs from "../quick-signup/tabs/assigned-tabs";
import FollowNotes from "../quick-signup/tabs/follow-notes";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { defaultImage } from "@/assets";
import { sendToHotLead } from "@/api/lead";
import { toast } from "sonner";
import { clearLead } from "@/redux/slice/lead";

function ClientDetails() {
  const lead = useSelector((state) => state.lead.data);
  const navigate = useNavigate(); 
  const dispatch = useDispatch(); 
  console.log("lead", lead);


  function SendToHotLead(){
    console.log("SendToHotLead", "SendToHotLead")
    sendToHotLead(lead.id).then((data) => {
      if (data.status === "success") {
        toast.success("Client details saved successfully!");
        dispatch(clearLead()); 
        navigate("/back-office/hot-lead");
      } else {
        toast.error(data.message || "Failed to save client details.");
      }
    })
    .catch((error) => {
      console.error("Error fetching business details:", error);
      toast.error("An error occurred while fetching business details.");
    });
    

  }



  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Lead Details" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              { name: "Lead", path: "/back-office/lead" },
              {
                name: "Client Details",
                path: "/backoffice/lead/client-details",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <Button variant="destructive">Cancel</Button>
            <Button onClick={SendToHotLead} className="bg-cpink hover:bg-cpink/90 text-white">
              Save Hot Lead
            </Button>
            <Button  className="bg-cblue hover:bg-cblue/90 text-white">
              Send Demo
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full gap-4 py-5">
          {/* Left Side Profile */}
          <Card className="w-full md:w-80">
            <CardHeader>
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 flex-col xl:flex-row ">
                  <div>
                    <Avatar className="w-16 h-16 rounded-md">
                      <AvatarImage
                        className="h-full w-full object-cover"
                        src={lead.file_manager_url ? lead.file_manager_url : defaultImage}
                      />
                    </Avatar>
                  </div>
                  <div>
                    <h2 className="text-lg font-medium">{lead.first_name} {lead.last_name}</h2>
                    <Label>User Id : {lead.id}</Label>
                  </div>
                </div>
                {/* <div className="flex justify-start items-start"> */}
                  {/* <Button size="sm">Upload Image</Button> */}
                  <Button onClick={() => {navigate("/back-office/lead/edit"); console.log("edit");}} size="sm" variant="link" className=" mt-1 border border-cgreen1 text-cgreen1 hover:bg-cgreen1 hover:text-white">
                    Edit
                  </Button>
                {/* </div> */}
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <h2 className="text-white font-medium">Client Details</h2>
              <Separator />

              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Name</Label>
                <p className="text-muted-foreground mt-2">{lead.first_name} {lead.last_name}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Phone</Label>
                <p className="text-muted-foreground mt-2">{lead.phone_number}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Email</Label>
                <p className="text-muted-foreground mt-2">
                  {lead.email}
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Post Code</Label>
                <p className="text-muted-foreground mt-2">{lead.postcode}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Address</Label>
                <p className="text-muted-foreground mt-2">
                  {lead.address}
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Name</Label>
                <p className="text-muted-foreground mt-2">{lead.key_contact_name}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Phone number</Label>
                <p className="text-muted-foreground mt-2">{lead.key_contact_phone}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Business Type</Label>
                <p className="text-muted-foreground mt-2">{lead.business_type}</p>
              </div>
            </CardContent>
          </Card>

          {/* Right Side Tabs */}

          <Tabs className="relative md:flex-1 w-full" defaultValue="followup-notes">
            <TabsList className="grid md:grid-cols-4 xl:grid-cols-5 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="assignees">Assignees</TabsTrigger>
              <TabsTrigger value="followup-notes">
                Follow up & Notes
              </TabsTrigger>
            </TabsList>
            <AssignessTabs />
            <FollowNotes />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default ClientDetails;
