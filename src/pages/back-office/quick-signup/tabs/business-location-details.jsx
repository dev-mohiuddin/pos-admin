import React, { useEffect, useRef, useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { savedBusinessLocation, setBusinessId, setBusinessLocation } from "@/redux/slice/quick-signup-slice";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import KeyContactDialog from "@/components/dialog/backoffice/quick-signup/key-contact-dialog";
import DecisionMakerDialog from "@/components/dialog/backoffice/quick-signup/decision-maker-dialog";
import { addBusiness, createQuickSignup, deleteDecisionMakerApi, deleteKeyContactApi, updateBusiness } from "@/api/quick-signup";
import { useLocation, useNavigate } from "react-router-dom";
import { getBusinessByClientId } from "@/api/hot-lead";



const businessLocationSchema = z.object({
  trading_name: z.string().min(1, "Trading name is required"),
  legal_entity: z.enum([
    "pvt. ltd",
    "sole trader",
    "partnership",
    "corporation",
    "limited_liability_company",
  ]),
  legal_name: z.string().min(1, "Legal name is required"),
  registered_address: z.string().min(1, "Registered address is required"),
  registered_city: z.string().min(1, "Registered city is required"),
  registered_postcode: z.string().min(1, "Registered postcode is required"),
  location_address: z.string().min(1, "Location address is required"),
  location_city: z.string().min(1, "Location city is required"),
  location_postcode: z.string().min(1, "Location postcode is required"),
  phone: z.string().min(1, "Phone number is required"),
  mobile: z.string().min(1, "Mobile number is required"),
  email: z.string().email("Invalid email address"),
  number_of_outlets: z
    .union([z.string(), z.number()])
    .transform((value) => Number(value))
    .refine((value) => !isNaN(value) && value >= 1, "At least 1 outlet is required"),
  description: z.string().min(1, "Description is required")
});

const defaultValues = {
  trading_name: "",
  legal_entity: "pvt. ltd", 
  legal_name: "",
  registered_address: "",
  registered_city: "",
  registered_postcode: "",
  location_address: "",
  location_city: "",
  location_postcode: "",
  phone: "",
  mobile: "",
  email: "",
  number_of_outlets: "1",
  description: ""
};

function BusinessLocationTabs() {
  const form = useForm({
    resolver: zodResolver(businessLocationSchema),
    defaultValues,
  });

  const clientId = useSelector((state) => state.quick_signup.client_id);
  const hotLeadClientId = useSelector((state) => state?.hotLead?.data?.client_id) || null;
  const business_id = useSelector((state) => state.quick_signup.business_id) || null;
  const [isConfirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const cardRef = useRef(null);
  const dispatch = useDispatch();
  const [keyContactModal, setKeyContactModal] = useState(false);
  const [decisionMakerModal, setDecisionMakerModal] = useState(false);
  const [keyContact, setKeyContact] = useState([]);
  const [decisionMaker, setDecisionMaker] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();


  const closeKeyContactModal = () => {
    setKeyContactModal(false);
  };

  const closeDecisionMakerModal = () => {
    setDecisionMakerModal(false);
  };

  const {
    formState: { isDirty, errors },
    handleSubmit,
    reset,
    
  } = form;

  const saved = useSelector((state) => state.quick_signup.businessLocation.saved);
  const businessLocation = useSelector((state) => state.quick_signup.businessLocation.data);

  const hasUnsavedChanges = !saved & isDirty;


  console.log("hotLeadClientId", hotLeadClientId)
  console.log("location.pathname", location.pathname)

    // 3. API Save Handler
  const handleSaveBusiness = async (values) => {

    try {

    // console.log("Form saved");
    setIsSaving(true);
    
    // if("/back-office/hot-lead/client-details" === location.pathname) {
    //   // console.log(values, "values");
    //   addBusiness({
    //     client_id: hotLeadClientId,
    //     business_status: "active",
    //     ...values,
    //     is_draft: false,  
    //   }).then((data) => {
    //     if (data.status == "success") {
    //       toast.success("Client details saved successfully!");

    //       // console.log("Business Location Data:", data.data.business);



    //       dispatch(setBusinessLocation(data?.data?.business));

    //       // console.log("Client details saved successfully:", data);


    //       dispatch(savedBusinessLocation(true)); // Set saved state to true 

    //       dispatch(setBusinessId(data?.data?.business?.id));

    //       // console.log("Client details saved successfully:", data);


    //     } else {
    //       toast.error(data.message || "Failed to save client details.");
    //     }
    //   });
    // } else{

      if(business_id){
        updateBusiness( business_id, {
                  client_id: clientId,
                  business_status: "active",
                  ...values,
                  is_draft: false,  
        }).then((data) => {
          if (data.status == "success") {
            toast.success(" Business details saved successfully!");

            // console.log("Business Location Data:", data.data.business);



            dispatch(setBusinessLocation(data?.data?.business));

            // console.log("Client details saved successfully:", data);


            dispatch(savedBusinessLocation(true)); // Set saved state to true 

            dispatch(setBusinessId(data?.data?.business?.id));

            // console.log("Client details saved successfully:", data);


          } else {
            toast.error(data.message || "Failed to save client details.");
          }
        });


      }else{

        addBusiness({
          client_id: clientId,
          business_status: "active",
          ...values,
          is_draft: false,  
        }).then((data) => {
          if (data.status == "success") {
            toast.success("Client details saved successfully!");

            // console.log("Business Location Data:", data.data.business);



            dispatch(setBusinessLocation(data?.data?.business));

            // console.log("Client details saved successfully:", data);


            dispatch(savedBusinessLocation(true)); // Set saved state to true 

            dispatch(setBusinessId(data?.data?.business?.id));

            // console.log("Client details saved successfully:", data);


          } else {
            toast.error(data.message || "Failed to save client details.");
          }
        });

      }
    // }

    } catch (error) {
      console.error("API Error:", error);
      toast.error("An error occurred while saving. Please try again.");
    } finally {
      setIsSaving(false);
      setConfirmDialogOpen(false);
    }
  };



  // Effect for 'beforeunload' event (closing tab/browser)
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (hasUnsavedChanges) {
        event.preventDefault();
        event.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };

  }, [hasUnsavedChanges]);


  useOnClickOutside(cardRef, () => { 
    // Only trigger the dialog if there are unsaved changes
    if (hasUnsavedChanges && decisionMakerModal === false && keyContactModal === false) {
      // console.log("Clicked outside the form with unsaved changes!");
      setConfirmDialogOpen(true);
    }
  });

    
    
  // if data is in redux store, set the form values
  useEffect(() => {
    

    console.log("Client Details from Redux:", businessLocation);

      if (businessLocation && Object.keys(businessLocation).length > 0) {

        console.log(businessLocation, "businessLocation");
        form.reset(businessLocation);

        if(businessLocation?.key_contacts){
          setKeyContact(businessLocation?.key_contacts);
        }

        if(businessLocation.decision_makers){
          setDecisionMaker(businessLocation.decision_makers)
        }
          

      }


  }, [businessLocation]);


  useEffect(()=>{

    console.log(errors)

  }, [errors])


  function deleteKeyContact(id) {
    deleteKeyContactApi(id)
      .then((data) => {
        if (data.status === "success") {
          toast.success("Key contact deleted successfully!");
          setKeyContact((prev) => prev.filter((item) => item.id !== id));
        } else {
          toast.error(data.message || "Failed to delete key contact.");
        }
      })
      .catch((error) => {
        console.error("Error deleting key contact:", error);
        toast.error("An error occurred while deleting key contact.");
      });
  }

    function deleteDecisionMaker(id) {
    deleteDecisionMakerApi(id)
      .then((data) => {
        if (data.status === "success") {
          toast.success("Decision maker deleted successfully!");
          setDecisionMaker((prev) => prev.filter((item) => item.id !== id));
        } else {
          toast.error(data.message || "Failed to delete decision maker.");
        }
      })
      .catch((error) => {
        console.error("Error deleting decision maker:", error);
        toast.error("An error occurred while deleting decision maker.");
      });
  }


  return (
    <>
    <TabsContent value="business-location" ref={cardRef}>
      <Card className="mt-3">
        <CardHeader>
          <h2 className="text-lg">Business & Location Details</h2>
        </CardHeader>
        <CardContent>
          <Form {...form}>
              <form
                // onSubmit={handleSubmit(handleSaveBusiness)}
                className="flex flex-col gap-6"
              >
              <FormInput
                name="trading_name"
                style="bg-cblack7"
                placeholder={"Enter Trading Name"}
                form={form}
                type="text"
                label={"Trading Name"}
              />
              <div className="flex items-center w-full gap-5 flex-col md:flex-row">
                <div className=" flex flex-col ">
                  <label htmlFor="legal_entity" className=" font-semibold">Business Type</label>
                  <select name="legal_entity" id="business_type" className="w-[410px] h-9 px-3 border rounded-md focus:outline-3 " {...form.register("legal_entity")}>
                    <option value="">Select here</option>
                    <option value="pvt. ltd">pvt. ltd</option>
                    <option value="sole trader">sole trader</option>
                    <option value="partnership">partnership</option>
                    <option value="corporation">corporation</option>
                    <option value="limited_liability_company">limited liability company</option>
                  </select>
                </div>
                <div className="flex-1 w-full shrink-0">
                  <FormInput
                    name="legal_name"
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
                  name="registered_address"
                  style="bg-cblack7"
                  placeholder={"Enter registered address"}
                  form={form}
                  type="text"
                  label={"Registered Address"}
                />
                <FormInput
                  name="registered_city"
                  style="bg-cblack7"
                  placeholder={"Enter Email City"}
                  form={form}
                  type="text"
                  label={"City"}
                />
                <FormInput
                  name="registered_postcode"
                  style="bg-cblack7"
                  placeholder={"Enter Post code"}
                  form={form}
                  type="text"
                  label={"Post Code"}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <FormInput
                  name="location_address"
                  style="bg-cblack7"
                  placeholder={"Enter Trading/Location Address"}
                  form={form}
                  type="text"
                  label={"Trading/Location Address"}
                />
                <FormInput
                  name="location_city"
                  style="bg-cblack7"
                  placeholder={"Enter Email City"}
                  form={form}
                  type="text"
                  label={"City"}
                />
                <FormInput
                  name="location_postcode"
                  style="bg-cblack7"
                  placeholder={"Enter Post code"}
                  form={form}
                  type="text"
                  label={"Post Code"}
                />
              </div>
              {/* <FormInput
                name="sameOutlet"
                style="bg-cblack7"
                placeholder={"Same as outlet 1 address"}
                form={form}
                type="checkbox"
                label={"Same as outlet 1 address"}
              /> */}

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
                    name="number_of_outlets"
                    style="bg-cblack7"
                    form={form}
                    type="number"
                    disabled
                    label={"Number of Outlet"}
                  />
                </div>
                <div className="flex-1  w-full">
                  <FormInput
                    name="description"
                    style="bg-cblack7 w-full"
                    placeholder={"Enter description"}
                    form={form}
                    type="text"
                    label={"Description"}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4 my-4">
                <Button type="button"  onClick={()=> {handleSubmit(handleSaveBusiness)(); console.log("cliked")}} disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Save Changes
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>

        <div className="p-3 mx-4 border rounded">
          <div className="flex justify-between items-center">
            <h2 className="text-lg"> Key Contact</h2>
            <Button onClick={()=> setKeyContactModal(true)} className="bg-cgreen1 hover:bg-cgreen1/90">
              <Plus />
              Create Key contact
            </Button>
          </div>
          <Card className="px-4 mt-5">
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="">Name</TableHead>
                  <TableHead className="text-center">Phone</TableHead>
                  <TableHead className="text-center">Mobile</TableHead>
                  <TableHead className="text-end">Email</TableHead>
                  <TableHead className="text-end">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keyContact.map((keyContact, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{keyContact.name}</TableCell>
                      <TableCell className="text-center">{keyContact.email}</TableCell>
                      <TableCell className="text-center">
                        {keyContact.phone}
                      </TableCell>
                      <TableCell className="text-end">{keyContact.mobile}</TableCell>
                      <TableCell className="text-end">
                        <button
                          className="text-red-500 hover:text-red-700"
                          onClick={() => deleteKeyContact(keyContact.id)}
                        >
                          Delete
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Card>

        </div>
        <div className="p-3 mx-4 border rounded">
          <div className="flex justify-between items-center">
            <h2 className="text-lg">Decision Maker</h2>
            <Button onClick={()=> setDecisionMakerModal(true)} className=" bg-cgreen1 hover:bg-cgreen1/90">
              <Plus />
              Create Decision Maker
            </Button>
          </div>
          <Card className="px-4 mt-5">
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="">Name</TableHead>
                  <TableHead className="text-center">Phone</TableHead>
                  <TableHead className="text-center">Mobile</TableHead>
                  <TableHead className="text-end">Email</TableHead>
                  <TableHead className="text-end">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {decisionMaker.map((decisionMaker, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{decisionMaker.name}</TableCell>
                      <TableCell className="text-center">{decisionMaker.email}</TableCell>
                      <TableCell className="text-center">{decisionMaker.phone}</TableCell>
                      <TableCell className="text-end">{decisionMaker.mobile}</TableCell>
                      <TableCell className="text-end">
                        <button
                          className="text-red-500 hover:text-red-700"
                          onClick={() => deleteDecisionMaker(decisionMaker.id)}
                        >
                          Delete
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </Card>
    </TabsContent>
      <AlertDialog
        open={isConfirmDialogOpen}
        onOpenChange={setConfirmDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You have unsaved changes!</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to save your changes before leaving this page?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                // Here you would navigate away without saving
                setConfirmDialogOpen(false);
                reset();
                console.log("Leaving without saving.");
                // e.g., router.push('/dashboard');
              }}
            >
              Don't Save
            </AlertDialogCancel>
            <AlertDialogAction
              // disabled={isSaving}
              onClick={() => {
                // handleSaveBusiness(form.getValues());
                handleSubmit(handleSaveBusiness)();
              }}
            >
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save & Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <KeyContactDialog
        isOpen={keyContactModal}
        onClose={closeKeyContactModal}
        setKeyContact={setKeyContact}
      />
      <DecisionMakerDialog
        isOpen={decisionMakerModal}
        onClose={closeDecisionMakerModal}
        setDecisionMaker={setDecisionMaker}
      />
      </>
  );
}

export default BusinessLocationTabs;
