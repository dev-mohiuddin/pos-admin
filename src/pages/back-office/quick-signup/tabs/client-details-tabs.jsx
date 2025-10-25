// src/components/ClientDetailsTabs.jsx

import { useState, useEffect } from "react";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import FormInput from "@/components/common/form-input";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner"; // Assuming you use a toast library like sonner
import { useRef } from 'react';
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { setClientDetails, setId, savedClientDetails, setClientId } from "@/redux/slice/quick-signup-slice";
import { useDispatch, useSelector } from "react-redux";
import { createQuickSignup } from "@/api/quick-signup";
import fileUpload, { adminLeadImageDirectory, deleteFileApi } from "@/api/fileUpload";
import { useLocation, useNavigate } from "react-router-dom";
import { setLead, setLeadId } from "@/redux/slice/lead";
import { createLead, updateLead } from "@/api/lead";
import { updateHotLead } from "@/api/hot-lead";
import { setHotLead, setHotLeadId } from "@/redux/slice/hot-lead";
import { updateInprogressLead } from "@/api/inprogress";

// 1. Expanded Zod Schema to match all your form fields
const clientDetailsSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  "phone_number": z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  "postcode": z.string().min(1, "Post code is required"),
  address: z.string().min(1, "Address is required"),
  "key_contact_name": z.string().optional(),
  "key_contact_phone": z.string().optional(),
  business_type: z.string().min(1, "Business type is required"),
  // Note: 'date' was in your original schema but not in the form, I've removed it.
  // Images will be handled separately and are not part of the zod schema.
});

function ClientDetailsTabs({ activeTap }) {
  const form = useForm({
    resolver: zodResolver(clientDetailsSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      "phone_number": "",
      email: "",
      "postcode": "",
      address: "",
      "key_contact_name": "",
      "key_contact_phone": "",
      business_type: "",
    },
  });

  // 2. State management
  const location = useLocation();
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [isConfirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const cardRef = useRef();
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.quick_signup.clientDetails.saved);
  const client = useSelector((state) => state.quick_signup.clientDetails.data);
  const leadData = useSelector((state) => state.lead.data);
  const hotLeadData = useSelector((state) => state.hotLead.data);
  const navigate = useNavigate();

  // console.log("saved client details ->",saved);

  // Destructure isDirty to easily check if form values have changed
  const {
    formState: { isDirty },
    handleSubmit,
    reset,
  } = form;

  // Combine form dirtiness with image changes to get overall "unsaved" status 
  // const hasUnsavedChanges = isDirty || images.length > 0 || saved;

  const hasUnsavedChanges = !saved & isDirty;


  console.log(location, "location");
  // 3. API Save Handler
  const handleSave = async (values) => {

    try {

      console.log(location.pathname, "location.pathname");

      if("/back-office/quick-signup" === location.pathname) {
        // *************************************** For Quick Signup Creation ***************************************

        console.log("Form saved");
        setIsSaving(true);

        console.log(values, "values");

        createQuickSignup({
          ...values,
          is_draft: false, 
          file_manager_id: file, 
        }).then((data) => {
          if (data.status == "success") {
            toast.success("Client details saved successfully!");
            console.log("Client details saved successfully:", data);

            dispatch(setId(data.data.client.client_detail_id)); 
            dispatch(setClientId(data.data.client.id)); // Set client ID in Redux
            dispatch(setClientDetails(data.data.client_detail));
            dispatch(savedClientDetails(true));
            activeTap("followup-notes"); // Navigate to the next tab
            
            reset(); // Reset form to initial state
            setImages([]); // Clear images after successful upload
            setFile(null); // Clear file state
            clearFormAndImages();
            setConfirmDialogOpen(false);
    
          } else {
            toast.error(data.message || "Failed to save client details.");
          }
        });
      } else {
        // *************************************** For New Lead Creation ***************************************
        console.log("*************************************** For New Lead Creation ***************************************")
        if("/back-office/lead/add" === location.pathname) {
        // console.log("From create new lead");
          createLead({
            ...values,
            is_draft: false, 
            file_manager_id: file, 
          }).then((data) => {
            if (data.status == "success") {
              toast.success("lead saved successfully!");
              console.log("lead saved successfully:", data);

              dispatch(setLeadId(data.data.lead.id)); 
              dispatch(setLead(data.data.lead));
              // dispatch(setClientId(data.data.client.id)); // Set client ID in Redux
              // dispatch(setClientDetails(data.data.client_detail));
              dispatch(savedClientDetails(true));
              activeTap("followup-notes"); // Navigate to the next tab

              // reset(); // Reset form to initial state
              // setImages([]); // Clear images after successful upload
              // setFile(null); // Clear file state
              // clearFormAndImages();
              setConfirmDialogOpen(false);
      
            } else {
              toast.error(data.message || "Failed to save lead.");
            }
          });
        }

              // *************************************** Update Lead ***************************************
        if("/back-office/lead/edit" === location.pathname) {
          console.log("From update lead");
            updateLead(leadData.id, {
              ...values,
              is_draft: false, 
              file_manager_id: file, 
            }).then((data) => {
              if (data.status == "success") {
                toast.success("lead updated successfully!");
                console.log("lead updated successfully:", data);

                dispatch(setLeadId(data.data.lead.id)); 
                dispatch(setLead(data.data.lead));
                // dispatch(setClientId(data.data.client.id)); // Set client ID in Redux
                // dispatch(setClientDetails(data.data.client_detail));
                dispatch(savedClientDetails(true));
                activeTap("followup-notes"); // Navigate to the next tab

                // reset(); // Reset form to initial state
                // setImages([]); // Clear images after successful upload
                // setFile(null); // Clear file state
                // clearFormAndImages();
                setConfirmDialogOpen(false);
        
              } else {
                toast.error(data.message || "Failed to save lead.");
              }
            });
        }

        if("/back-office/hot-lead/client-details/edit" === location.pathname) {
          console.log("From update lead");
            updateHotLead(hotLeadData.id, {
              ...values,
              is_draft: false, 
              file_manager_id: file, 
            }).then((data) => {
              if (data.status == "success") {
                toast.success("Client Details updated successfully!");
                console.log("Client Details updated successfully:", data);

                dispatch(setHotLeadId(data.data.hot_lead.id)); 
                dispatch(setHotLead(data.data.hot_lead));
                // dispatch(setClientId(data.data.client.id)); // Set client ID in Redux
                // dispatch(setClientDetails(data.data.client_detail));
                dispatch(savedClientDetails(true));
                activeTap("followup-notes"); // Navigate to the next tab

                // reset(); // Reset form to initial state
                // setImages([]); // Clear images after successful upload
                // setFile(null); // Clear file state
                // clearFormAndImages();
                setConfirmDialogOpen(false);
                navigate(-1);
        
              } else {
                toast.error(data.message || "Failed to save lead.");
              }
            });
        }

        


        if("/back-office/in-progress/client-details/edit" === location.pathname) {
          console.log("From update lead");
            updateInprogressLead(hotLeadData.id, {
              ...values,
              is_draft: false, 
              file_manager_id: file, 
            }).then((data) => {
              if (data.status == "success") {
                toast.success("Client Details updated successfully!");
                console.log("Client Details updated successfully:", data);

                dispatch(setHotLeadId(data.data.in_progress.id)); 
                dispatch(setHotLead(data.data.in_progress));
                // dispatch(setClientId(data.data.client.id)); // Set client ID in Redux
                // dispatch(setClientDetails(data.data.client_detail));
                dispatch(savedClientDetails(true));
                activeTap("followup-notes"); // Navigate to the next tab

                // reset(); // Reset form to initial state
                // setImages([]); // Clear images after successful upload
                // setFile(null); // Clear file state
                // clearFormAndImages();
                setConfirmDialogOpen(false);
                navigate(-1);
        
              } else {
                toast.error(data.message || "Failed to save lead.");
              }
            });
        }

      }

        

      } catch (error) {
        console.error("API Error:", error);
        toast.error("An error occurred while saving. Please try again.");
      } finally {
        setIsSaving(false);
        setConfirmDialogOpen(false);
      }
    
  };

  useEffect(() => {
    console.log("errors", form.formState.errors);
  }, [form.formState.errors]);

  // 4. Effect for 'beforeunload' event (closing tab/browser)
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (hasUnsavedChanges) {
        // Standard way to trigger the browser's native confirmation dialog
        event.preventDefault();
        // Required for legacy browsers
        event.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]); // Dependency array ensures the latest state is used







  // *************************************** Image Handlers Start ***************************************

  console.log("file", file)

  const fileInputRef = useRef(null);

  const clearFileInputField = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


  const handleImageChange = (e) => {


    fileUpload(e.target.files[0], adminLeadImageDirectory)
      .then((response) => {
        console.log("File uploaded successfully:", response);
        if(response.status == "success") {
          
          setFile(response?.data?.file_id);
          setImages((prev) => [...prev, { id: response?.data.file_id, url: response?.data.file_url }]);
        }
      })
      .catch((error) => {
        console.error("Error uploading file:", error);
        toast.error("Failed to upload image. Please try again.");
      });


  };

  const handleRemoveImage = (id) => {
    deleteFileApi(id)
      .then((response) => {
        console.log("File deleted successfully:", response);
        toast.success("Image removed successfully.");
        setImages((prev) => prev.filter((img) => img.id !== id));
        setFile(null); // Clear the file state after deletion
        clearFileInputField();
      })
      .catch((error) => {
        console.error("Error deleting file:", error);
        toast.error("Failed to remove image. Please try again.");
      });
  };

  // clear the form and images 
  const clearFormAndImages = () => {
    reset();
    setImages([]);
  };



    // *************************************** Image Handlers End ***************************************



  // This function is triggered when you want to leave this component
  // for in-app navigation (e.g., clicking a "Cancel" or "Back" button)
  const handleAttemptToLeave = () => {
    if (hasUnsavedChanges) {
      setConfirmDialogOpen(true);
    } else {
      // If no changes, just perform the action (e.g., navigate away)
      console.log("No changes, leaving page.");
      // router.push('/dashboard'); // Example of navigation
    }
  };


  useOnClickOutside(cardRef, () => {
    // Only trigger the dialog if there are unsaved changes
    if (hasUnsavedChanges) {
      console.log("Clicked outside the form with unsaved changes!");
      setConfirmDialogOpen(true);
    }
  });



  // if data is in redux store, set the form values
  useEffect(() => {
    const clientDetails = client;

    // console.log("Client Details from Redux:", clientDetails);
    if (clientDetails && Object.keys(clientDetails).length > 0) {

      // console.log(clientDetails, "clientDetails");
      form.reset(clientDetails);
      // setImages(clientDetails.images || []);
    }
  }, []);


  // if Lead data is available, set the form values
  // This is useful when editing an existing lead
  useEffect(() => {
    console.log("lead",  leadData);
    if("/back-office/lead/edit" === location.pathname) {
      if(leadData && Object.keys(leadData).length > 0) {
        form.reset(leadData);

        if( leadData.file_manager_url && leadData.file_manager_id && leadData.file_manager_url !== "null") {
          setImages([{id:leadData?.file_manager_id, url:leadData?.file_manager_url}]);
        }
        if(leadData?.file_manager_id && leadData?.file_manager_id !== "null") {
          setFile(leadData?.file_manager_id);
        }
      }
    }

    if("/back-office/hot-lead/client-details/edit" === location.pathname || "/back-office/in-progress/client-details/edit" === location.pathname) {
      if(hotLeadData && Object.keys(hotLeadData).length > 0) {
        form.reset(hotLeadData);

        if( hotLeadData.file_manager_url && hotLeadData.file_manager_id && hotLeadData.file_manager_url !== "null") {
          setImages([{id:hotLeadData?.file_manager_id, url:hotLeadData?.file_manager_url}]);
        }
        if(hotLeadData?.file_manager_id && hotLeadData?.file_manager_id !== "null") {
          setFile(hotLeadData?.file_manager_id);
        }
      }
    }


  }, [leadData, hotLeadData, form, location.pathname]);

  // console.log("images ->>", images);



  return (
    <>
      <TabsContent value="client-details" ref={cardRef}>
        <Card className="mt-3">
          <CardHeader>
            <h2 className="text-lg font-semibold">Client Details</h2>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              {/* Use handleSubmit from react-hook-form to trigger validation before saving */}
              <form
                onSubmit={handleSubmit(handleSave)}
                className="flex flex-col gap-6"
              >
                {/* ... all your FormInput components ... */}
                <div className="flex justify-between items-center w-full gap-5 flex-col md:flex-row">
                  <FormInput name="first_name" placeholder={"Enter Client full name"} form={form} type="text" label={"First Name"} />
                  <FormInput name="last_name" placeholder={"Enter last name"} form={form} type="text" label={"Last Name"} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <FormInput name="phone_number" placeholder={"Enter phone number"} form={form} type="text" label={"Phone Number"} />
                  <FormInput name="email" placeholder={"Enter Email Address"} form={form} type="text" label={"Email Address"} />
                  <FormInput name="postcode" placeholder={"Enter Post code"} form={form} type="text" label={"Post Code"} />
                </div>
                <FormInput name="address" placeholder={"Enter Your Address"} form={form} type="text" label={"Address"} />
                <div className="flex justify-between items-center gap-5 w-full flex-col md:flex-row">
                  <FormInput name="key_contact_name" placeholder={"Enter key contact name"} form={form} type="text" label={"Key Contact Name"} />
                  <FormInput name="key_contact_phone" placeholder={"Enter phone number"} form={form} type="text" label={"Key Contact phone number"} />
                </div>
                {/* <FormInput name="business_type" placeholder={"Select here"} form={form} type="select" selectOption={[ { label: "Restaurant", value: "restaurant", }, { label: "Takeaway", value: "takeaway" }, { label: "Cafe", value: "cafe", }, { label: "Pub", value: "pub", }, { label: "Bar", value: "bar", }, { label: "Other", value: "other", }, ]} label={"Business Type"} /> */}
                <div>
                  <Label htmlFor="business_type" className=" py-2 ">Business Type</Label>
                  <select name="business_type" id="business_type" className="w-[410px] h-9 bg-card px-3 border rounded-md focus:outline-3 " {...form.register("business_type")}>
                    <option value="">Select here</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="takeaway">Takeaway</option>
                    <option value="cafe">Cafe</option>
                    <option value="pub">Pub</option>
                    <option value="bar">Bar</option>
                    <option value="fast_food">Fast Food</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2.5">
                  <Label>Profile Picture</Label>
                  <div className="w-full rounded-md ">
                    <Input ref={fileInputRef} id="image-upload" type="file" accept="image/*" multiple onChange={handleImageChange} className="w-full text-neutral-400 font-medium text-sm file:cursor-pointer cursor-pointer file:border-0 h-10 file:pt-1 file:px-4 file:mr-4 file:bg-transparent file:hover:/50 file:text-neutral-400 rounded" />
                    {images.length > 0 && (
                      <div className="flex flex-wrap gap-3 p-2 mt-4 border rounded-md">
                        {images.map((img) => (
                          <div key={img.id} className="relative group w-24 h-24 aspect-square rounded-lg overflow-hidden border">
                            <img src={img.url} alt="Preview" className="w-full h-full object-cover" />
                            <button type="button" onClick={() => handleRemoveImage(img.id)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-75 group-hover:opacity-100 transition-opacity">
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 5. Action Buttons */}
                <div className="flex justify-end gap-4 mt-4">
                  {/* <Button
                    type="button"
                    variant="outline"
                    onClick={handleAttemptToLeave}
                  >
                    Cancel
                  </Button> */}
                  <Button type="submit" disabled={isSaving}>
                    {isSaving ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    Save Changes
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 6. Confirmation Dialog for In-App Navigation */}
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
                clearFormAndImages();
                setConfirmDialogOpen(false);
                console.log("Leaving without saving.");
                // e.g., router.push('/dashboard');
              }}
            >
              Don't Save
            </AlertDialogCancel>
            <AlertDialogAction
              // disabled={isSaving}
              onClick={() => {
                // handleSave(form.getValues());
                handleSubmit(handleSave)();
              }}
            >
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save & Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default ClientDetailsTabs;