import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Loader2 } from "lucide-react";

function Loading() {
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex items-center justify-between">
          <Breadcrumb
            pageName={{ title: "Loading..." }}
            paths={[{ name: "Loading..." }, { name: "Loading..." }]}
          />
        </div>
        <div className="flex justify-center items-center h-[500px]">
          <Loader2 className="animate-spin" />
        </div>
      </div>
    </MainLayout>
  );
}

export default Loading;
