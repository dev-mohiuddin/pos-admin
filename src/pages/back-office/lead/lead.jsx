import MainLayout from "@/components/layout/main-layout";
import Breadcrumb from "@/components/common/breadcrumb";
import { backOfficeAdminLink } from "@/assets/constants";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import LeadList from "./tabs/lead-list";
import DraftList from "./tabs/draft-list";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLeadStatistics } from "@/api/lead";

function Lead() {
  const navigate = useNavigate();
  const [statistics, setStatistics] = useState({total_leads: 0, draft_leads: 0, this_month_leads: 0, lastMonthLeads: 0, percentage_different_month: 0, last_year_leads: 0, percentage_last_year: 0, move_to_hot_leads: 0});

  useEffect(() => {
    getLeadStatistics()
      .then((data) => {
        // console.log(data);
        if(data.status == "success"){
          setStatistics(data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching lead statistics:", error);
      });
  }, []);


  // console.log("statistics", statistics);

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex items-center justify-between ">
          <Breadcrumb
            pageName={{ title: "Lead" }}
            paths={[
              { name: "Backoffice", path: "/backoffice" },
              { name: "Lead", path: "/backoffice/lead" },
            ]}
          />
          <Button onClick={() => navigate("/back-office/lead/add")}>
            <Plus /> Add New Lead
          </Button>
        </div>
        <div className="grid grid-cols-4 gap-5 mt-3">
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Total lead</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.total_leads}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>This Month</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.this_month_leads}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Difference of last year</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.percentage_last_year}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Move to Hot Lead</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.move_to_hot_leads}</h1>
          </div>
        </div>
        <div className="mt-3 w-full ">
          <Tabs
            className="bg-transparent relative w-full"
            defaultValue="lead-list"
          >
            <TabsList className="grid grid-cols-7 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="lead-list">Lead List</TabsTrigger>
              <TabsTrigger value="draft-list">Draft List</TabsTrigger>
            </TabsList>
            <LeadList  />
            <DraftList  />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default Lead;
