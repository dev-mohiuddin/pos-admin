import MainLayout from "@/components/layout/main-layout";
import { useState } from "react";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import FileUploader from "@/components/utils/file-uploder";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ChevronRight } from "lucide-react";
import { RecommendedLink } from "@/components/dialog/backoffice/quick-signup/quick-signup-dialog";
import OnlineOrderingInfoCredential from "@/components/backoffice/quick-signup/online-ordering-info-credential";

const dateSchema = z.object({
  date: z.string().min(1, "Date is required"),
});

const EQUIPMENT_LIST = [
  "Till",
  "Printer",
  "Cash Drawyer",
  "Wifi Booster",
  "iPAD",
  "Cable",
  "Special Router",
  "Caller Display",
  "Tablet",
  "Other",
];

function AddNewOutletRequirements() {
  const [recommendedLinkModal, setRecommendedLinkModal] = useState(false);

  const outletDetailsForm = useForm({
    resolver: zodResolver(dateSchema),
    defaultValues: {
      date: "",
    },
  });

  const { control, watch } = useForm();
  const [quantities, setQuantities] = useState(
    EQUIPMENT_LIST.reduce((acc, item) => {
      acc[item] = 1;
      return acc;
    }, {})
  );

  const handleQuantityChange = (item, direction) => {
    setQuantities((prev) => {
      const current = prev[item] || 1;
      let updated =
        direction === "inc" ? current + 1 : Math.max(current - 1, 1);
      return { ...prev, [item]: updated };
    });
  };

  const softwareModuleForm = useForm({
    // resolver: zodResolver(dateSchema),
    defaultValues: {
      onlineOrdering: false,
    },
  });

  const form = useForm({
    resolver: zodResolver(dateSchema),
    defaultValues: {
      date: "",
    },
  });

  const closeRecommendedLinkModal = () => {
    setRecommendedLinkModal(false);
  };

  const handleImageChange = (images) => {
    console.log("Uploaded images:", images);
    // images = [File, File, ...]
  };

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container ">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Add new Outlet & Requirements" }}
            paths={[
              { name: "Back Office", path: "/back-office" },
              { name: "Client", path: "/back-office/client" },
              {
                name: "Single Client Details",
                path: "/back-office/client/single-client-details",
              },
              {
                name: "Add new business & Location Details",
                path: "/back-office/client/outlet-requirements-details",
              },
            ]}
          />
          <div className="flex gap-3 items-center">
            <Button variant="destructive">Cancel</Button>
            <Button className="bg-cgreen1 hover:bg-cgreen1/90 text-white">Save</Button>
            <Button className="bg-cblue hover:bg-cblue/90 text-white">Send Demo</Button>
          </div>
        </div>
        <div className={`flex flex-col gap-5`}>
          <Card className="mt-3">
            <CardHeader>
              <h2 className="text-lg">Outlet-1 Details</h2>
            </CardHeader>
            <CardContent>
              <Form {...outletDetailsForm}>
                <form className="flex flex-col gap-6">
                  <FormInput
                    name="tradingName"
                    placeholder={"Enter Trading Name"}
                    form={outletDetailsForm}
                    type="text"
                    label={"Trading Name"}
                  />
                  <FormInput
                    name="legalName"
                    placeholder={"Enter Legal Name"}
                    form={outletDetailsForm}
                    type="text"
                    label={"Legal Name"}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <FormInput
                      name="registeredAddress"
                      placeholder={"Enter trading/ location Address"}
                      form={outletDetailsForm}
                      type="text"
                      label={"Trading/Location Address"}
                    />
                    <FormInput
                      name="city"
                      placeholder={"Enter Email City"}
                      form={outletDetailsForm}
                      type="text"
                      label={"City"}
                    />
                    <FormInput
                      name="post-code"
                      placeholder={"Enter Post code"}
                      form={outletDetailsForm}
                      type="text"
                      label={"Post Code"}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <FormInput
                      name="phone"
                      placeholder={"Enter Phone Number"}
                      form={outletDetailsForm}
                      type="text"
                      label={"Phone"}
                    />
                    <FormInput
                      name="mobile"
                      placeholder={"Enter Mobile Number"}
                      form={outletDetailsForm}
                      type="text"
                      label={"Mobile"}
                    />
                    <FormInput
                      name="email"
                      placeholder={"Enter Email Address"}
                      form={outletDetailsForm}
                      type="email"
                      label={"Email"}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <FormInput
                      name="website"
                      placeholder={"Enter webebsite link (if have)"}
                      form={outletDetailsForm}
                      type="text"
                      label={"Website"}
                    />
                    <FormInput
                      name="category"
                      style="w-full"
                      placeholder={"Select here"}
                      form={outletDetailsForm}
                      type="select"
                      selectOption={[
                        {
                          label: "Restaurant",
                          value: "restaurant",
                        },
                        { label: "Takeaway", value: "takeaway" },
                        { label: "Fast Food", value: "fastFood" },
                      ]}
                      label={"Category"}
                    />
                    <FormInput
                      name="gender"
                      style="w-full"
                      placeholder={"Select here"}
                      form={outletDetailsForm}
                      type="select"
                      selectOption={[
                        {
                          label: "Indian Food",
                          value: "indianFood",
                        },
                        { label: "Chines Food", value: "chinesFood" },
                        { label: "Turkish Food", value: "trukishFood" },
                      ]}
                      label={"Sub-category"}
                    />
                  </div>
                  <FileUploader
                    label="Upload Images"
                    name="images"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card className="">
            <CardHeader>
              <h2 className="text-lg">Software Module - Outlet-1</h2>
            </CardHeader>
            <CardContent>
              <Form {...softwareModuleForm}>
                <form className="grid grid-cols-3 gap-5">
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Call Log"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Orders History"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Take Orders"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Backoffice"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Deshbaord"}
                  />
                  <FormInput
                    name="onlineOrdering"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Online Ordering"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Table"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Reservation"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Drivers"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Loyalty-offer"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Table-Side Self Ordering"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Resbook"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Kiosk"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Micro-View"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"Marketing"}
                  />
                  <FormInput
                    name="check1"
                    form={softwareModuleForm}
                    type="checkbox"
                    label={"CDB"}
                  />
                </form>
              </Form>
            </CardContent>
          </Card>
          {softwareModuleForm.watch("onlineOrdering") && (
            <OnlineOrderingInfoCredential />
          )}

          <Card className="">
            <CardHeader>
              <h2 className="text-lg">Equipment Condition - Outlet-1</h2>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form className="grid grid-cols-2 gap-5">
                  <FormInput
                    name="check1"
                    form={form}
                    type="checkbox"
                    label={"Items Fully Supplied By Amaanah"}
                  />
                  <FormInput
                    name="check1"
                    form={form}
                    type="checkbox"
                    label={"Fully Supplied by customer"}
                  />
                  <FormInput
                    name="check1"
                    form={form}
                    type="checkbox"
                    label={"Items Partially supplied by Amanaah"}
                  />
                  <FormInput
                    name="check1"
                    form={form}
                    type="checkbox"
                    label={"Items Partially supplied by Customer"}
                  />
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card className="">
            <CardContent>
              <Form {...form}>
                <form className="flex justify-between items-center">
                  <div className="flex justify-between w-full items-center">
                    <Label className={`flex-shrink-0`}>
                      Items by Third Party
                    </Label>
                    <div>
                      <div
                        className="flex items-center gap-5 border bg-input px-4 h-10 rounded cursor-pointer"
                        onClick={() => setRecommendedLinkModal(true)}
                      >
                        Recommended Link <ChevronRight />{" "}
                      </div>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <h2 className="text-lg">Equipment Required outlet-1</h2>
                <Button className="bg-cgreen2 hover:bg-cgreen2/90">
                  <Plus className="mr-1" /> Add new Equipment
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {EQUIPMENT_LIST.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between px-3 py-1 rounded-md"
                  >
                    <Controller
                      name={`equipment.${item}`}
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          id={item}
                          checked={field.value || false}
                          onCheckedChange={(checked) => field.onChange(checked)}
                          className="mr-2"
                        />
                      )}
                    />
                    <label htmlFor={item} className="flex-1">
                      {item}
                    </label>
                    <div className="flex items-center gap-2 bg-muted px-2 rounded-md">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="px-2 text-lg"
                        disabled={!watch(`equipment.${item}`)}
                        onClick={() => handleQuantityChange(item, "dec")}
                      >
                        -
                      </Button>
                      <span className="w-4 text-center">
                        {quantities[item]}
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="px-2 text-lg"
                        disabled={!watch(`equipment.${item}`)}
                        onClick={() => handleQuantityChange(item, "inc")}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                ))}
              </form>
            </CardContent>
          </Card>

          {/* dialog */}
          <RecommendedLink
            isOpen={recommendedLinkModal}
            onClose={closeRecommendedLinkModal}
          />
        </div>
      </div>
    </MainLayout>
  );
}

export default AddNewOutletRequirements;
