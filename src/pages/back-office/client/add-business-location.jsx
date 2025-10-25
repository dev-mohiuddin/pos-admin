import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const dateSchema = z.object({
  date: z.string().min(1, "Date is required"),
});

function AddBusinessLocation() {
  const form = useForm({
    resolver: zodResolver(dateSchema),
    defaultValues: {
      date: "",
    },
  });

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center gap-5">
          <Breadcrumb
            pageName={{ title: "Add new Business & Location Details" }}
            paths={[
              { name: "Back Office", path: "/back-office" },
              { name: "All Client", path: "/back-office/client" },
              {
                name: "Single Client Details",
                path: "/back-office/client/single-client-details",
              },
              {
                name: "Add new Business & Location Details",
                path: "/back-office/client/add-business-location",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <Button variant="destructive">Cancel</Button>
            <Button className="bg-cgreen1 text-white hover:bg-cgreen1/90">
              Save
            </Button>
            <Button className="bg-cblue text-white hover:bg-cblue/90">
              Send Demo
            </Button>
          </div>
        </div>

        <Card className="mt-5">
          <CardHeader>
            <h2 className="text-lg">Business & Location Details</h2>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="flex flex-col gap-6">
                <FormInput
                  name="tradingName"
                  style="bg-cblack7"
                  placeholder={"Enter Trading Name"}
                  form={form}
                  type="text"
                  label={"Trading Name"}
                />
                <div className="flex items-center w-full gap-5 flex-col md:flex-row">
                  <div className="w-[240px]">
                    {" "}
                    <FormInput
                      name="legalEntity"
                      style="bg-cblack7"
                      placeholder={"Select legal entity"}
                      form={form}
                      type="select"
                      selectOption={[
                        {
                          label: "Pvt. LTD",
                          value: "pvtLtd",
                        },
                        { label: "Sole Trader", value: "soloTrader" },
                        { label: "Partnership", value: "partnership" },
                      ]}
                      label={"Business Type"}
                    />
                  </div>
                  <div className="flex-1  w-full">
                    <FormInput
                      name="legalName"
                      style="bg-cblack7 w-full"
                      placeholder={"Enter legal name"}
                      form={form}
                      type="text"
                      label={"Legal Name"}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <FormInput
                    name="registeredAddress"
                    style="bg-cblack7"
                    placeholder={"Enter registered address"}
                    form={form}
                    type="text"
                    label={"Registered Address"}
                  />
                  <FormInput
                    name="city"
                    style="bg-cblack7"
                    placeholder={"Enter Email City"}
                    form={form}
                    type="text"
                    label={"City"}
                  />
                  <FormInput
                    name="post-code"
                    style="bg-cblack7"
                    placeholder={"Enter Post code"}
                    form={form}
                    type="text"
                    label={"Post Code"}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <FormInput
                    name="trading-location"
                    style="bg-cblack7"
                    placeholder={"Enter Trading/Location Address"}
                    form={form}
                    type="text"
                    label={"Trading/Location Address"}
                  />
                  <FormInput
                    name="city-2"
                    style="bg-cblack7"
                    placeholder={"Enter Email City"}
                    form={form}
                    type="text"
                    label={"City"}
                  />
                  <FormInput
                    name="post-code2"
                    style="bg-cblack7"
                    placeholder={"Enter Post code"}
                    form={form}
                    type="text"
                    label={"Post Code"}
                  />
                </div>
                <FormInput
                  name="sameOutlet"
                  style="bg-cblack7"
                  placeholder={"Same as outlet 1 address"}
                  form={form}
                  type="checkbox"
                  label={"Same as outlet 1 address"}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <FormInput
                    name="phone"
                    style="bg-cblack7"
                    placeholder={"Enter phone number"}
                    form={form}
                    type="text"
                    label={"Phone Number"}
                  />
                  <FormInput
                    name="mobile"
                    style="bg-cblack7"
                    placeholder={"Enter Mobile Number"}
                    form={form}
                    type="text"
                    label={"Mobile Number"}
                  />
                  <FormInput
                    name="email"
                    style="bg-cblack7"
                    placeholder={"Enter Email Address"}
                    form={form}
                    type="text"
                    label={"Email Address"}
                  />
                </div>
                <div className="flex items-center w-full gap-5 flex-col md:flex-row">
                  <div className="w-[240px]">
                    <FormInput
                      name="numberOfOutlet"
                      style="bg-cblack7"
                      placeholder={"2"}
                      form={form}
                      type="text"
                      disabled
                      label={"Number of Outlet"}
                    />
                  </div>
                  <div className="flex-1  w-full">
                    <FormInput
                      name="description"
                      style="bg-cblack7 w-full"
                      placeholder={"Enter Description"}
                      form={form}
                      type="text"
                      label={"Description"}
                    />
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>

          <div className="p-3 mx-4 border rounded">
            <div className="flex justify-between items-center">
              <h2 className="text-lg"> Key Contact</h2>
              <Button className="bg-cgreen2 hover:bg-cgreen2/90">
                <Plus /> Create Key Contact
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-5">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Enter Decision Maker name" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input placeholder="Enter phone number" />
              </div>
              <div className="space-y-1.5">
                <Label>Mobile</Label>
                <Input placeholder="Enter Mobile" />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input placeholder="Enter email" />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-5">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Enter Decision Maker name" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input placeholder="Enter phone number" />
              </div>
              <div className="space-y-1.5">
                <Label>Mobile</Label>
                <Input placeholder="Enter Mobile" />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input placeholder="Enter email" />
              </div>
            </div>
          </div>
          <div className="p-3 mx-4 border rounded">
            <div className="flex justify-between items-center gap-5">
              <div className="flex gap-5 items-center">
                <h2 className="text-lg">Decision Maker</h2>
                <div className="flex items-center gap-3">
                  <Checkbox id="decision-maker" />
                  <Label htmlFor="decision-maker">
                    Same as outlet 1 address
                  </Label>
                </div>
              </div>
              <Button className="bg-cgreen2 hover:bg-cgreen2/90">
                <Plus /> + Create Decision Maker
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-5">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Enter Decision Maker name" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input placeholder="Enter phone number" />
              </div>
              <div className="space-y-1.5">
                <Label>Mobile</Label>
                <Input placeholder="Enter Mobile" />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input placeholder="Enter email" />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-5">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Enter Decision Maker name" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input placeholder="Enter phone number" />
              </div>
              <div className="space-y-1.5">
                <Label>Mobile</Label>
                <Input placeholder="Enter Mobile" />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input placeholder="Enter email" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}

export default AddBusinessLocation;
