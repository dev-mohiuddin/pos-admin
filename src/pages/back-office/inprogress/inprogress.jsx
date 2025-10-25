// import MainLayout from "@/components/layout/main-layout";
// import Breadcrumb from "@/components/common/breadcrumb";
// import { backOfficeAdminLink } from "@/assets/constants";
// import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
// import { Separator } from "@/components/ui/separator";
// import InprogressList from "./tabs/inprogres-list";
// import { Plus } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useNavigate } from "react-router-dom";

// function Inprogress() {
//   const navigate = useNavigate();
//   return (
//     <MainLayout sidebar={backOfficeAdminLink}>
//       <div className="container">
//     <div className="flex items-center justify-between ">
//           <Breadcrumb
//           pageName={{ title: "In Progress" }}
//           paths={[
//             { name: "Back Office", path: "/back-office" },
//             { name: "In Progress", path: "/back-office/in-progress" },
//           ]}
//         />
//     </div>
//         <div className="grid grid-cols-4 gap-5 mt-3">
//           <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
//             <p>Total in progress</p>
//             <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
//           </div>
//           <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
//             <p>This Month</p>
//             <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
//           </div>
//           <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
//             <p>Diffrents of last year</p>
//             <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
//           </div>
//           <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 border rounded">
//             <p>Move to client</p>
//             <h1 className={` text-2xl text-cyellow font-semibold`}>2400</h1>
//           </div>
//         </div>
//         <div className="mt-3 w-full ">
//           <Tabs
//             className="bg-transparent relative w-full"
//             defaultValue="hot-lead-list"
//           >
//             <TabsList className="grid grid-cols-7 items-start justify-start w-full">
//               <Separator className="absolute top-8" />
//               <TabsTrigger value="hot-lead-list">In Progress List</TabsTrigger>
//             </TabsList>
//             <InprogressList />
//           </Tabs>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default Inprogress





import MainLayout from "@/components/layout/main-layout";
import Breadcrumb from "@/components/common/breadcrumb";
import { backOfficeAdminLink } from "@/assets/constants";
import { TabsList, Tabs, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getHotLeadStatistics } from "@/api/hot-lead";
import InprogressList from "./tabs/inprogres-list";
import { getInprogressLeadStatistics } from "@/api/inprogress";

function Inprogress() {
  const [statistics, setStatistics] = useState({last_month_in_progress: 0, "last_year_in-progress": 0, move_to_in_progress: 0, percentage_different_month: 0, percentage_last_year: 0, 
"this_month_in-progress": 0, "ltotal_in-progress": 0});
  const navigate = useNavigate();


    useEffect(() => {
    // Fetch statistics or any other data if needed
    getInprogressLeadStatistics()
      .then((response) => {
        console.log(response);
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
           pageName={{ title: "In Progress" }}
           paths={[
             { name: "Back Office", path: "/back-office" },
             { name: "In Progress", path: "/back-office/in-progress" },
           ]}
         />
    </div>
        <div className="grid grid-cols-4 gap-5 mt-3">
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Total in progress</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics["total_in-progress"]}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>This Month</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics["this_month_in-progress"]}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Last Month In Progress</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics["last_month_in-progress"]}</h1>
          </div>
          <div className="dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border">
            <p>Move to client</p>
            <h1 className={` text-2xl text-cyellow font-semibold`}>{statistics["move_to_client"]}</h1>
          </div>
        </div>
        <div className="mt-3 w-full ">
          <Tabs
            className="bg-transparent relative w-full"
            defaultValue="hot-lead-list"
          >
            <TabsList className="grid grid-cols-7 items-start justify-start w-full">
              <Separator className="absolute top-8" />
              <TabsTrigger value="hot-lead-list">Inprogress List</TabsTrigger>
            </TabsList>
            <InprogressList />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default Inprogress;
