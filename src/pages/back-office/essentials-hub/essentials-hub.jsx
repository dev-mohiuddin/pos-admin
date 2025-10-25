import React, { useEffect } from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import OutletCategoryTabs from "./tabs/outlet-category-tabs";
import RecommendedLinkTabs from "./tabs/recomended-link-tabs";
import PayNewGetwayTabs from "./tabs/pay-new-gatway-tabs";
import EquipmentsTabs from "./tabs/equipments-tabs";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllEquipment } from "@/redux/slice/equipments-slice";
import { fetchAllRecommendedLinks } from "@/redux/slice/recommendedlink-slice";
import Loading from "@/components/common/loading";
import {
  fetchAllCategories,
  fetchSubCategories,
  fetchSingleCategory,
} from "@/redux/slice/restaurant-categories-slice";

function EssentialsHub() {
  const dispatch = useDispatch();
  const { loading: recommendedLinkLoading } = useSelector(
    (state) => state.recommendedlink
  );
  const { loading: equipmentLoading } = useSelector(
    (state) => state.equipments
  );
  const { loading: categoryLoading } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchAllEquipment());
    dispatch(fetchAllRecommendedLinks());
    dispatch(fetchAllCategories());
    dispatch(fetchSubCategories());
  }, []);

  const globalLoading =
    recommendedLinkLoading || equipmentLoading || categoryLoading;
  if (globalLoading) return <Loading />;

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Software Module" }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              {
                name: "Software Module",
                path: "/back-office/module-permission",
              },
            ]}
          />
        </div>

        <div className="mt-5">
          <Tabs className="relative w-full" defaultValue="outlet">
            <TabsList className="flex gap-2 items-start justify-start w-[600px]">
              <Separator className="absolute top-8" />
              <TabsTrigger value="outlet">
                Outlet category/sub category
              </TabsTrigger>
              <TabsTrigger value="link">Recommended company link</TabsTrigger>
              <TabsTrigger value="pay">Pay Now Getway</TabsTrigger>
              <TabsTrigger value="equipments">Equipment's</TabsTrigger>
            </TabsList>
            <OutletCategoryTabs />
            <RecommendedLinkTabs />
            <PayNewGetwayTabs />
            <EquipmentsTabs />
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default EssentialsHub;
