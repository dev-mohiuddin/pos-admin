// import React from "react";
// import MainLayout from "@/components/layout/main-layout";
// import { backOfficeAdminLink } from "@/assets/constants";
// import Breadcrumb from "@/components/common/breadcrumb";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Separator } from "@/components/ui/separator";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Label } from "@/components/ui/label";
// import AssignessTabs from "../quick-signup/tabs/assigned-tabs";
// import FollowNotes from "../quick-signup/tabs/follow-notes";
// import OutletRequirements from "../quick-signup/tabs/outlet-requirements";
// import BusinessLocationTabs from "../quick-signup/tabs/business-location-details";
// import InvoiceTabs from "../quick-signup/tabs/invoice-tabs";

// function InprogressClientDetails() {
//   return (
//     <MainLayout sidebar={backOfficeAdminLink}>
//       <div className="container">
//         <div className="flex justify-between items-center">
//           <Breadcrumb
//             pageName={{ title: "In Progress Lead" }}
//             paths={[
//               { name: "Backoffice", path: "/back-office" },
//               { name: "In Progress", path: "/back-office/in-progress" },
//               {
//                 name: "Client Details",
//                 path: "/back-office/in-progress/client-details",
//               },
//             ]}
//           />
//           <div className="flex items-center gap-3">
//             <Button variant="destructive">Cancel</Button>
//             <Button className="bg-cpink hover:bg-cpink/90 text-white">
//               Save Hot Lead
//             </Button>
//             <Button className="bg-cblue hover:bg-cblue/90 text-white">
//               Send Demo
//             </Button>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row w-full gap-4 py-5">
//           {/* Left Side Profile */}
//           <Card className="w-full md:w-60">
//             <CardHeader>
//               <div className="flex flex-col gap-2">
//                 <div className="flex gap-4 flex-col xl:flex-row ">
//                   <div>
//                     <Avatar className="w-16 h-16 rounded-md">
//                       <AvatarImage
//                         className="h-full w-full object-cover"
//                         src="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
//                       />
//                     </Avatar>
//                   </div>
//                   <div>
//                     <h2 className="text-lg font-medium">Jems</h2>
//                     <Label>User Id : 12345678</Label>
//                   </div>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <Button size="sm">Upload Image</Button>
//                   <Button size="sm" variant="link" className="text-cgreen1">
//                     Edit
//                   </Button>
//                 </div>
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-2 text-sm">
//               <h2 className="text-white font-medium">Client Details</h2>
//               <Separator />

//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Name</Label>
//                 <p className="text-muted-foreground mt-2">Md. Mohiuddin</p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Phone</Label>
//                 <p className="text-muted-foreground mt-2">+1 234 567 890</p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Email</Label>
//                 <p className="text-muted-foreground mt-2">
//                   mohiuddin@example.com
//                 </p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Post Code</Label>
//                 <p className="text-muted-foreground mt-2">12345</p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Address</Label>
//                 <p className="text-muted-foreground mt-2">
//                   48 - 50 St Augustines Street
//                 </p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Key contact Name</Label>
//                 <p className="text-muted-foreground mt-2">Md Rasel Mahmud</p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Key contact Phone number</Label>
//                 <p className="text-muted-foreground mt-2">+98765432</p>
//               </div>
//               <div className="py-3.5 border-t-0 border-b border-x-0">
//                 <Label>Business Type</Label>
//                 <p className="text-muted-foreground mt-2">Restaurant</p>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Right Side Tabs */}

//           <Tabs
//             className="relative md:flex-1 w-full"
//             defaultValue="business-location"
//           >
//             <TabsList className="flex gap-2 items-start justify-start w-full">
//               <Separator className="absolute top-8" />
//               <TabsTrigger value="business-location">
//                 Business & location Details
//               </TabsTrigger>
//               <TabsTrigger value="outlet-requirements">
//                 Outlet & requirements
//               </TabsTrigger>
//               <TabsTrigger value="assignees">Assignees</TabsTrigger>
//               <TabsTrigger value="followup-notes">
//                 Follow up & Notes
//               </TabsTrigger>
//               <TabsTrigger value="invoice">Invoice</TabsTrigger>
//               <TabsTrigger value="agreement">Agreement</TabsTrigger>
//             </TabsList>
//             <AssignessTabs />
//             <FollowNotes />
//             <BusinessLocationTabs />
//             <OutletRequirements />
//             <InvoiceTabs />
//           </Tabs>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default InprogressClientDetails;




import React, { useEffect } from "react";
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
import OutletRequirements from "../quick-signup/tabs/outlet-requirements";
import BusinessLocationTabs from "../quick-signup/tabs/business-location-details";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { defaultImage } from "@/assets";
import { getBusinessByClientId, sendToInprogress } from "@/api/hot-lead";
import { setBusinessId, setBusinessLocation, setDecisionMaker, setKeyContact } from "@/redux/slice/quick-signup-slice";
import { setHotLead, setHotLeadId } from "@/redux/slice/hot-lead";
import InvoiceTabs from "../client/tabs/invoice-tabs";

function InprogressClientDetails() {
  const hotLead = useSelector((state) => state.hotLead?.data);
  const navigate = useNavigate(); 
  const dispatch = useDispatch(); 
  const client_id = useSelector((state) => state.quick_signup.client_id);



  useEffect(() => {

    if("back-office/in-progress/client-details" === location.pathname && !client_id && !hotLead){
        navigate("/back-office/in-progress");
    }
    
    getBusinessByClientId(client_id).then((data) => {

      if(data.status == "success"){
        dispatch(setBusinessLocation(data?.data?.businesses[0]));
        dispatch(setBusinessId(data?.data?.businesses[0]?.id))
        dispatch(setKeyContact(data?.data?.businesses[0]?.key_contacts))
        dispatch(setDecisionMaker(data?.data?.businesses[0]?.decision_makers))
      }
    
    })
  }, [hotLead, client_id, dispatch, navigate])



  function sendItInprogress(){
    sendToInprogress(hotLead?.id).then((data) => {
      if(data.status == "success"){
        navigate("/back-office/in-progress");
      }
    }).catch((error) => {
      console.log(error);
    })
  }


  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "In Progress Lead" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              { name: "In Progress", path: "/back-office/in-progress" },
              {
                name: "Client Details",
                path: "/back-office/in-progress/client-details",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <Button variant="destructive">Cancel</Button>
            <Button onClick={sendItInprogress} className="bg-cpink hover:bg-cpink/90 text-white">
              Save Hot Lead
            </Button>
            <Button className="bg-cblue hover:bg-cblue/90 text-white">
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
                        src={hotLead?.file_manager_url ? hotLead?.file_manager_url : defaultImage}
                      />
                    </Avatar>
                  </div>
                  <div>
                    <h2 className="text-lg font-medium">{hotLead?.first_name} {hotLead?.last_name}</h2>
                    <Label>User Id : {hotLead?.id}</Label>
                  </div>
                </div>
                  <Button onClick={() => {navigate("/back-office/in-progress/client-details/edit"); console.log("edit"); dispatch(setHotLead(hotLead)); dispatch(setHotLeadId(hotLead?.id));}} size="sm" variant="link" className=" mt-1 border border-cgreen1 text-cgreen1 hover:bg-cgreen1 hover:text-white">
                          Edit
                  </Button>
                {/* <div className="flex justify-start items-start"> */}
                  {/* <Button size="sm">Upload Image</Button> */}
                  {/* <Button onClick={() => {navigate("/back-office/lead/edit"); console.log("edit");}} size="sm" variant="link" className=" mt-1 border border-cgreen1 text-cgreen1 hover:bg-cgreen1 hover:text-white">
                    Edit
                  </Button> */}
                {/* </div> */}
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <h2 className="text-white font-medium">Client Details</h2>
              <Separator />

              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Name</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.first_name} {hotLead?.last_name}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Phone</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.phone_number}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Email</Label>
                <p className="text-muted-foreground mt-2">
                  {hotLead?.email}
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Post Code</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.postcode}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Address</Label>
                <p className="text-muted-foreground mt-2">
                  {hotLead?.address}
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Name</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.key_contact_name}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Phone number</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.key_contact_phone}</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Business Type</Label>
                <p className="text-muted-foreground mt-2">{hotLead?.business_type}</p>
              </div>
            </CardContent>
          </Card>

          {/* Right Side Tabs */}

          {/* <Tabs className="relative md:flex-1 w-full" defaultValue="business-location">
            <TabsList className="grid md:grid-cols-4 xl:grid-cols-4 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="business-location">
                Business & location Details
              </TabsTrigger>
              <TabsTrigger value="outlet-requirements">
                Outlet & requirements
              </TabsTrigger>
              <TabsTrigger value="assignees">Assignees</TabsTrigger>
              <TabsTrigger value="followup-notes">
                Follow up & Notes
              </TabsTrigger>
              <TabsTrigger value="invoice">Invoice</TabsTrigger>
              <TabsTrigger value="agreement">Agreement</TabsTrigger>
            </TabsList>
            <AssignessTabs />
            <FollowNotes />
            <BusinessLocationTabs />
            <OutletRequirements />
          </Tabs> */}

          <Tabs
             className="relative md:flex-1 w-full"
             defaultValue="business-location"
           >
             <TabsList className="flex gap-2 items-start justify-start w-full">
               <Separator className="absolute top-8" />
               <TabsTrigger value="business-location">
                 Business & location Details
               </TabsTrigger>
               <TabsTrigger value="outlet-requirements">
                 Outlet & requirements
               </TabsTrigger>
               <TabsTrigger value="assignees">Assignees</TabsTrigger>
               <TabsTrigger value="followup-notes">
                 Follow up & Notes
               </TabsTrigger>
               <TabsTrigger value="invoice">Invoice</TabsTrigger>
               <TabsTrigger value="agreement">Agreement</TabsTrigger>
             </TabsList>
             <AssignessTabs />
             <FollowNotes />
             <BusinessLocationTabs />
             <OutletRequirements />
             <InvoiceTabs /> 
           </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default InprogressClientDetails;
