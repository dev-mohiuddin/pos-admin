import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import TopCard from "@/components/backoffice/dashboard/top-card";
import {
  RevenueComparisonChart,
  ClientGrowthChart,
  FollowUpTable,
  LeadComparisonChart,
  InvoiceAnalysisChart,
  LeadComparisonYearChart,
  DuePaymentTable,
} from "@/components/backoffice/dashboard/charts";

const cardData = [
  { title: "Total Client", amount: 1050, color: "cyellow" },
  { title: "Total Outlet", amount: 100, color: "cgreen1" },
  { title: "Total in progress", amount: 1050, color: "cyellow" },
  { title: "Active Outlet", amount: 1050, color: "cgreen2" },
  { title: "Inactive Outlet", amount: 1050, color: "cyellow" },
  { title: "Total Issue Token", amount: 50, color: "cred" },
];

function Dashboard() {
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <Breadcrumb
          paths={[
            { name: "Backoffice", path: "/backoffice" },
            { name: "Dashboard", path: "/backoffice/dashboard" },
          ]}
        />
        <div className="flex flex-col gap-5 mt-5">
          <div className="grid grid-cols-6 gap-5">
            {cardData?.map((data, val) => (
              <TopCard key={val} data={data} />
            ))}
          </div>
          <RevenueComparisonChart />
          <div className="flex gap-5 lg:flex-row flex-col w-full">
            <div className="w-full">
              <ClientGrowthChart />
            </div>
            <FollowUpTable />
          </div>
          <div className="flex gap-5 lg:flex-row flex-col w-full">
            <LeadComparisonChart />
            <LeadComparisonYearChart />
          </div>
          <div className="flex gap-5 lg:flex-row flex-col w-full">
            <DuePaymentTable />
            <InvoiceAnalysisChart />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
