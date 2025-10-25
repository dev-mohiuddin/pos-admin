// pages/InvoiceForm.jsx
import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import { useForm, useFieldArray } from "react-hook-form";
import { logo } from "@/assets";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import Breadcrumb from "@/components/common/breadcrumb";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const invoiceSchema = z.object({
  billing: z.object({
    name: z.string().min(1, "Name is required"),
    company: z.string().optional(),
    address: z.string().min(1, "Address is required"),
    town: z.string().min(1, "Town is required"),
    postcode: z.string().min(1, "Postcode is required"),
    phone: z.string().min(1, "Phone is required"),
  }),
  delivery: z.object({
    name: z.string().min(1, "Name is required"),
    company: z.string().optional(),
    address: z.string().min(1, "Address is required"),
    town: z.string().min(1, "Town is required"),
    postcode: z.string().min(1, "Postcode is required"),
    phone: z.string().min(1, "Phone is required"),
  }),
  paymentInfo: z.string().optional(),
  deliveryMethod: z.string().optional(),
  additionalComments: z.string().optional(),
  terms: z.string().optional(),
  items: z
    .array(
      z.object({
        description: z.string().optional(),
        quantity: z.string().optional(),
        price: z.string().optional(),
        discount: z.string().optional(),
      })
    )
    .max(20),
});

const defaultValues = {
  billing: {
    name: "",
    company: "",
    address: "",
    town: "",
    postcode: "",
    phone: "",
  },
  delivery: {
    name: "",
    company: "",
    address: "",
    town: "",
    postcode: "",
    phone: "",
  },
  paymentInfo: "",
  deliveryMethod: "",
  additionalComments: "",
  terms: "",
  items: [{ description: "", quantity: "", price: "", discount: "" }],
};

function AddNewInvoice() {
  const form = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues,
  });
  const { control, handleSubmit } = form;
  const { fields, append } = useFieldArray({ name: "items", control });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <Breadcrumb
          pageName={{ title: "Add New Invoice", icon: true }}
          paths={[
            { name: "Backoffice", path: "/back-office" },
            { name: "client", path: "/back-office/client" },
            {
              name: "Single Client Details",
              path: "/back-office/client/single-client-details",
            },
            {
              name: "Invoice",
              path: "/back-office/client/add-new-invoice",
            },
          ]}
        />

        <div className="p-5 space-y-8">
          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 max-w-[1000px] mx-auto p-10 rounded-md bg-card"
            >
              <div className="flex justify-between items-start border-b pb-4 mb-4">
                <div className="">
                  <img className="w-40" src={logo} alt="logo" />
                </div>
                <div>
                  <span className="text-sm leading-5">
                    <p className="text-base font-medium">
                      Anaanah Epos Solution
                    </p>
                    48 - 50 St Augustines Street
                    <br />
                    Norwich
                    <br />
                    NR3 3AD
                    <br />
                    Tel: 0330 3904240
                    <br />
                    Email: amaanahsoft@gmail.com
                  </span>
                </div>
                <div className="text-right">
                  <p className="">Invoice #: MS00001052025</p>
                  <div className="font-semibold">
                    <FormInput
                      name="invoce-date"
                      placeholder="DD/MM/YY"
                      style="h-10"
                      type="date"
                    />
                  </div>
                  <h2 className="text-xl font-bold text-cyellow italic mt-2">
                    INVOICE
                  </h2>
                </div>
              </div>
              <Card className={"bg-muted"}>
                <CardHeader>
                  <CardTitle className="text-xl">Billing Address</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    name="billing.name"
                    form={form}
                    label="Name"
                    required
                  />
                  <FormInput
                    name="billing.company"
                    form={form}
                    label="Company"
                  />
                  <FormInput
                    name="billing.address"
                    form={form}
                    label="101 Address Street"
                    required
                  />
                  <FormInput
                    name="billing.town"
                    form={form}
                    label="Town"
                    required
                  />
                  <FormInput
                    name="billing.postcode"
                    form={form}
                    label="Postcode"
                    required
                  />
                  <FormInput
                    name="billing.phone"
                    form={form}
                    label="Phone"
                    required
                  />
                </CardContent>
              </Card>

              <Card className={"bg-muted"}>
                <CardHeader>
                  <CardTitle className="text-xl">Delivery Address</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    name="delivery.name"
                    form={form}
                    label="Name"
                    required
                  />
                  <FormInput
                    name="delivery.company"
                    form={form}
                    label="Company"
                  />
                  <FormInput
                    name="delivery.address"
                    form={form}
                    label="101 Address Street"
                    required
                  />
                  <FormInput
                    name="delivery.town"
                    form={form}
                    label="Town"
                    required
                  />
                  <FormInput
                    name="delivery.postcode"
                    form={form}
                    label="Postcode"
                    required
                  />
                  <FormInput
                    name="delivery.phone"
                    form={form}
                    label="Phone"
                    required
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  name="paymentInfo"
                  form={form}
                  label="Payment Information"
                />
                <FormInput
                  name="deliveryMethod"
                  form={form}
                  label="Delivery Method"
                />
              </div>

              <Card className={"bg-muted"}>
                <CardHeader>
                  <CardTitle className="text-xl">Items</CardTitle>
                </CardHeader>
                <CardContent>
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-8"
                    >
                      <FormInput
                        name={`items.${index}.description`}
                        form={form}
                        label="Description"
                      />
                      <FormInput
                        name={`items.${index}.quantity`}
                        form={form}
                        label="Qty/Hrs"
                      />
                      <FormInput
                        name={`items.${index}.price`}
                        form={form}
                        label="Price/Rate"
                      />
                      <FormInput
                        name={`items.${index}.discount`}
                        form={form}
                        label="Discount"
                      />
                      <div className="flex flex-col justify-between my-0.5">
                        <Label className="text-xs ">VAT%</Label>
                        <p>20%</p>
                      </div>
                      <div className="flex flex-col justify-between my-1">
                        <Label>Subtotal</Label>
                        <p>£ 0.00</p>
                      </div>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() =>
                      append({
                        description: "",
                        quantity: "",
                        price: "",
                        discount: "",
                      })
                    }
                  >
                    Add More
                  </Button>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button type="submit">Create & Send</Button>
              </div>
              <div>
                {/* Account Summary Footer */}
                <Card className="bg-muted ">
                  <CardContent className="grid md:grid-cols-2 grid-cols-1 gap-4 py-6">
                    <div className="bg-input p-4 rounded">
                      <div className="font-semibold mb-2">
                        OUR ACCOUNT DETAILS
                      </div>
                      <div className="text-sm">
                        <p>Name: Ammanah</p>
                        <p>S/C: 40-35-09</p>
                        <p>A/C: 24562771</p>
                      </div>
                    </div>
                    <div className="text-sm space-y-2">
                      <div>
                        <p className="font-semibold">VAT Rate</p>
                        <p>Standard 20%</p>
                      </div>
                      <div className="space-y-1">
                        <p className="flex justify-between font-semibold">
                          NET AMOUNT <span>£ 000.00</span>
                        </p>
                        <p className="flex justify-between font-semibold">
                          VAT AMOUNT <span>000.00</span>
                        </p>
                        <p className="flex justify-between font-semibold">
                          DELIVERY <span>£ 000.00</span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <div className="bg-input p-4 text-right font-bold text-lg">
                    TOTAL <span className="ml-4">£ 000.00</span>
                  </div>
                </Card>

                {/* Comments & Terms */}
                <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-5">
                  <FormInput
                    name="additionalComments"
                    label="Additional Comments:"
                    form={form}
                    type="textarea"
                  />
                  <FormInput
                    name="terms"
                    label="Terms and Condition:"
                    form={form}
                    type="textarea"
                  />
                </div>

                {/* Bottom Footer */}
                <div className="text-center text-white text-xl italic mt-10">
                  Thank you for your Business
                  <p className="text-sm font-normal">
                    VAT Registration Number: GBxxxxxxxxx
                  </p>
                </div>

                <div className="flex justify-end gap-4 mt-6">
                  <Button className="bg-yellow-500 text-black hover:bg-yellow-600">
                    Pay Now
                  </Button>
                  <Button className='bg-cblue text-white hover:bg-cblue/90' type="submit">Create & Send as PDF</Button>
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </MainLayout>
  );
}

export default AddNewInvoice;
