import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import ClientDetailsTabs from "./tabs/client-details-tabs";
import { Button } from "@/components/ui/button";
import AssignessTabs from "./tabs/assigned-tabs";
import FollowNotes from "./tabs/follow-notes";
import { useState } from "react";
import BusinessLocationTabs from "./tabs/business-location-details";
import OutletRequirements from "./tabs/outlet-requirements";
import Breadcrumb from "@/components/common/breadcrumb";
import { SendDemoDialog } from "@/components/dialog/backoffice/quick-signup/quick-signup-dialog";
import InvoiceTabs from "./tabs/invoice-tabs";
import { cancel} from "../../../redux/slice/quick-signup-slice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function QuickSignUp() {
  const [tabValue, setTabValue] = useState('client-details');
  const [sendDemoModal, setSendDemoModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const closeSendDemoModal = () => {
    setSendDemoModal(false);
  };

  const activeTap = (tab) => {
    setTabValue(tab);
    console.log(tab);
  }

  console.log("tabValue", tabValue);

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex items-center justify-between">
          <Breadcrumb
            pageName={{ title: "Quick Sign Up" }}
            paths={[
              { name: "Back Office", path: "/back-office/dashboard" },
              { name: "Quick Sign Up", path: "/back-office/quick-signup" },
            ]}
          />

          <div className="flex justify-end items-center gap-3 ">
            <Button onClick={() =>{ dispatch(cancel()); navigate("/back-office/dashboard") }} className="text-white bg-cred">Cancel</Button>
            <Button className="text-white bg-cgreen1">
              Save for Client List
            </Button>
            <Button className="text-white bg-cpink">Save Hot Lead</Button>
            <Button className="text-white bg-cpurple">
              Save as work in-progress
            </Button>
            <Button onClick={() => setSendDemoModal(true)} className="text-white bg-cgray1">Send Demo</Button>
          </div>
        </div>

        <div className=" mt-3 col-span-1 md:col-span-2">
          <Tabs
            className="bg-transparent relative"
            value={tabValue}
            onValueChange={setTabValue}
            defaultValue="client-details"
          >
            <TabsList className="flex items-start justify-start w-full">
              {/* <Separator className="absolute top-8" /> */}
              <TabsTrigger className="bg-transparent" value="client-details">
                Client Details
              </TabsTrigger>
              <TabsTrigger value="assignees">Assignees</TabsTrigger>
              <TabsTrigger value="followup-notes">
                Follow up & Notes
              </TabsTrigger>
              <TabsTrigger value="business-location">
                Business & location Details
              </TabsTrigger>
              <TabsTrigger value="outlet-requirements">
                Outlet & requirements
              </TabsTrigger>
              <TabsTrigger value="invoice">Invoice</TabsTrigger>
              <TabsTrigger value="agreement">Agreement</TabsTrigger>
            </TabsList>
            <ClientDetailsTabs activeTap={activeTap} />
            <AssignessTabs activeTap={activeTap} />
            <FollowNotes activeTap={activeTap} />
            <BusinessLocationTabs activeTap={activeTap} />
            <OutletRequirements activeTap={activeTap} />
            <InvoiceTabs activeTap={activeTap} />
          </Tabs>
        </div>
      </div>
      {/* dialog */}
      <SendDemoDialog
        isOpen={sendDemoModal}
        onClose={closeSendDemoModal}
      />
    </MainLayout>
  );
}

export default QuickSignUp;
