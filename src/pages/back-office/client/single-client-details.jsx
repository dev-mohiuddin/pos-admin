import React from "react";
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
import OutletRequirmentsTabs from "./tabs/outlet-requirments-tabs";
import BusinessLoactionTabs from "./tabs/business-location-tabs";
import InvoiceTabs from "./tabs/invoice-tabs";

function SingleClientDetails() {
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Single Client Details" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              { name: "Client", path: "/back-office/client" },
              {
                name: "Client Details",
                path: "/back-office/client/single-client-details",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <Button variant="destructive">Cancel</Button>
            <Button className="bg-cpink hover:bg-cpink/90 text-white">
              Save Hot Lead
            </Button>
            <Button className="bg-cblue hover:bg-cblue/90 text-white">
              Send Demo
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full gap-4 py-5">
          {/* Left Side Profile */}
          <Card className="w-full md:w-60 dark:bg-cblack1">
            <CardHeader>
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 flex-col xl:flex-row ">
                  <div>
                    <Avatar className="w-16 h-16 rounded-md">
                      <AvatarImage
                        className="h-full w-full object-cover"
                        src="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
                      />
                    </Avatar>
                  </div>
                  <div>
                    <h2 className="text-lg font-medium">Jems</h2>
                    <Label>User Id : 12345678</Label>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <Button size="sm">Upload Image</Button>
                  <Button size="sm" variant="link" className="text-cgreen1">
                    Edit
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <h2 className="text-white font-medium">Client Details</h2>
              <Separator />

              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Name</Label>
                <p className="text-muted-foreground mt-2">Md. Mohiuddin</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Phone</Label>
                <p className="text-muted-foreground mt-2">+1 234 567 890</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Email</Label>
                <p className="text-muted-foreground mt-2">
                  mohiuddin@example.com
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Post Code</Label>
                <p className="text-muted-foreground mt-2">12345</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Address</Label>
                <p className="text-muted-foreground mt-2">
                  48 - 50 St Augustines Street
                </p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Name</Label>
                <p className="text-muted-foreground mt-2">Md Rasel Mahmud</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Key contact Phone number</Label>
                <p className="text-muted-foreground mt-2">+98765432</p>
              </div>
              <div className="py-3.5 border-t-0 border-b border-x-0">
                <Label>Business Type</Label>
                <p className="text-muted-foreground mt-2">Restaurant</p>
              </div>
            </CardContent>
          </Card>

          {/* Right Side Tabs */}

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
              <TabsTrigger value="invoice">Invoice</TabsTrigger>
              <TabsTrigger value="agreement">Agreement</TabsTrigger>
              <TabsTrigger value="followup-notes">
                Follow up & Notes
              </TabsTrigger>
            </TabsList>
            <AssignessTabs />
            <FollowNotes />
            <BusinessLoactionTabs />
            <OutletRequirmentsTabs />
            <InvoiceTabs />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default SingleClientDetails;
