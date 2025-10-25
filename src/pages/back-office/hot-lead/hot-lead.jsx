import MainLayout from "@/components/layout/main-layout";
import Breadcrumb from "@/components/common/breadcrumb";
import { backOfficeAdminLink } from "@/assets/constants";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import HotLeadList from "./tabs/hot-lead-list";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getHotLeadStatistics } from "@/api/hot-lead";

function HotLead() {
  const [statistics, setStatistics] = useState({total_hot_leads: 0, this_month_hot_leads: 0, percentage_last_year: 0, percentage_different_month: 0, move_to_in_progress: 0, last_year_hot_leads: 0, last_month_hot_leads: 0});
  const navigate = useNavigate();


    useEffect(() => {
    // Fetch statistics or any other data if needed
    getHotLeadStatistics()
      .then((response) => {
        // console.log(response);
        if (response?.status == "success") {
          setStatistics(response?.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);




  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
    <div className="flex items-center justify-between ">
          <Breadcrumb
          pageName={{ title: "Hot Lead" }}
          paths={[
            { name: "Back Office", path: "/back-office" },
            { name: "Hot Lead", path: "/back-office/hot-lead" },
          ]}
        />
    </div>
        <div className="grid grid-cols-4 gap-5 mt-3">
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Total hot lead</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.total_hot_leads}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>This Month</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.this_month_hot_leads}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Diffrents of last year</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.percentage_last_year}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Move to in-progress</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics.move_to_in_progress}</h1>
          </div>
        </div>
        <div className="mt-3 w-full ">
          <Tabs
            className="bg-transparent relative w-full"
            defaultValue="hot-lead-list"
          >
            <TabsList className="grid grid-cols-7 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="hot-lead-list">Hot Lead List</TabsTrigger>
            </TabsList>
            <HotLeadList />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default HotLead;
