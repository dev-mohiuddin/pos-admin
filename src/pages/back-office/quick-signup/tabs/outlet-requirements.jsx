import React, { useEffect, useRef } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { ChevronRight, X } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { z } from "zod";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Plus } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import { Button } from "@/components/ui/button";
import { RecommendedLink } from "@/components/dialog/backoffice/quick-signup/quick-signup-dialog";
import OnlineOrderingInfoCredential from "@/components/backoffice/quick-signup/online-ordering-info-credential";
import FileUploader from "@/components/utils/file-uploder";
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
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { useDispatch, useSelector } from "react-redux";
import { savedOutletRequirements, setOutletRequirements, setRestaurantId } from "@/redux/slice/quick-signup-slice";
import { toast } from "sonner";
import BusinessTypeDialog from "@/components/dialog/backoffice/quick-signup/buseness-type-dialog";
import BusinessSubTypeDialog from "@/components/dialog/backoffice/quick-signup/buseness-sub-type-dialog";
import EquipmentDialog from "@/components/dialog/backoffice/quick-signup/equipment-dialog";
import { addEquipmentToRestaurant, addMenuItemToRestaurant, addModulesToRestaurant, createRestaurant, getAllEquipment, getAllMenuItems, getAllModules, getBusinessSubTypes, getBusinessTypes, setEquipmentSupplyStatus } from "@/api/quick-signup";
import { Input } from "@/components/ui/input";
import fileUpload, { adminBusinessImageDirectory, deleteFileApi } from "@/api/fileUpload";
import { getRestaurantByBusinessId } from "@/api/hot-lead";


const dateSchema = z.object({
  trading_name: z.string().min(1, "Trading name is required"),
  legal_name: z.string().min(1, "Legal name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  postcode: z.string().min(1, "Postcode is required"),
  phone: z.string().min(1, "Phone is required"),
  mobile: z.string().min(1, "Mobile is required"),
  email: z.string().email("Invalid email address"),
  website: z.string().min(1, "Website URL is required"),
  category: z.string().min(1, "Category is required"),
  sub_category: z.string().min(1, "Sub category is required"),
  // restaurant_logo: z.string(),
  // restaurant_description: z.string().min(1, "Description is required"),
  // restaurant_status: z.enum(["active", "inactive"])
});





function OutletRequirements() {


  console.log("OutletRequirements component rendered");
  const dispatch = useDispatch(); 
  const client_id = useSelector((state) => state.quick_signup.client_id);
  const hotLeadClientId = useSelector((state) => state?.hotLead?.data?.client_id) || null;
  const business_id = useSelector((state) => state.quick_signup.business_id);
  const restaurant_id = useSelector((state) => state.quick_signup.restaurant_id);
  const [isSaving, setIsSaving] = useState(false);
  const [isConfirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const saved = useSelector((state) => state.quick_signup.outletRequirements.saved);
  const outletRequirements = useSelector((state) => state.quick_signup.outletRequirements.data);
  const [businessType, setBusinessType] = useState([]);
  const [businessSubType, setBusinessSubType] = useState([]);
  const [menuOption, setMenuOption] = useState([]);
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [menuOptionListSaved, setMenuOptionListSaved] = useState(false);
  const [moduleListSaved, setModuleListSaved] = useState(false);
  const [isEquipmentListSaved, setIsEquipmentListSaved] = useState(false);
  const [businessTypeModal, setBusinessTypeModal] = useState(false);
  const [businessSubTypeModal, setBusinessSubTypeModal] = useState(false);
  const [equipmentModal, setEquipmentModal] = useState(false);
  const cardRef = useRef(null);
  const equipmentCardRef = useRef(null);
  const menuOptionCardRef = useRef(null);
  const moduleCardRef = useRef(null);
  const [menuItems, setMenuItems] = useState([]);
  const [modules, setModules] = useState([]);
  const [modulesFromDB, setModulesFromDB] = useState([]);
  const [menuOptionFromDB, setMenuOptionFromDB] = useState([]);
  const [equipmentItemsFromDB, setEquipmentItemsFromDB] = useState([]);
  const [equipmentCondition, setEquipmentCondition] = useState([
          {slag:"is_fully_supplied_by_amanaah", name:"Items Fully Supplied By Amaanah", value:false},
          {slag:"is_fully_supplied_by_client", name:"Items Fully Supplied By Client", value:false},
          {slag:"is_partially_supplied_by_amanaah", name:"Items Partially Supplied By Amaanah", value:false},
          {slag:"is_partially_supplied_by_client", name:"Items Partially Supplied By Client", value:false}
        ]);
  
  // ---------for equipment-------
  const [quantities, setQuantities] = useState({});
  const [equipmentList, setEquipmentList] = useState([]);
  const [equipmentListFromDB, setEquipmentListFromDB] = useState([]);
  const [firstLoadModule, setFirstLoadModule] = useState(false);
  const [firstLoadMenuOption, setFirstLoadMenuOption] = useState(false);
  const [firstLoadEquipment, setFirstLoadEquipment] = useState(false);
  const [onlineOrdering, setOnlineOrdering] = useState(false);
  const [onlineOrderingCredential, setOnlineOrderingCredential] = useState({});




  // ***************************************START OUTLET DETAILS HANDLERS **************************************

  const outletDetailsForm = useForm({
  resolver: zodResolver(dateSchema),
  defaultValues: {
    trading_name: "",
    legal_name: "",
    address: "",
    city: "",
    postcode: "",
    phone: "",
    mobile: "",
    email: "",
    website: "",
    category: "",
    sub_category: "",
    restaurant_logo: "",
    restaurant_description: "",
    restaurant_status: "active",
    date: "",
  },
});

const {
  formState: { isDirty, errors, dirtyFields },
  handleSubmit,
  reset,
  getValues,
  watch,
} = outletDetailsForm;

const hasUnsavedChanges = !saved && isDirty;




// save outlet details
  const onSubmit = (values) => {
    console.log("Outlet Details Form submitted with data:", values);

    if("/back-office/hot-lead/client-details" === location.pathname) {
      dispatch(setOutletRequirements({ ...values}));
      dispatch(savedOutletRequirements(true));

      createRestaurant({...values, file_manager_id:file, category_id: values.category, sub_category_id: values.sub_category, client_id: hotLeadClientId, business_id, restaurant_status: "active" })
        .then((data) => {
          console.log(data);
          if(data.status == "success"){
            toast.success("Restaurant created successfully!");
            dispatch(setRestaurantId(data?.data?.restaurant?.id))
          }else{
            console.log("ERROR", data);
            toast.error(data?.message);
          }
          
        })
        .catch((error) => {
          console.error("Error creating restaurant:", error);
          toast.error(error?.response?.data?.message);
        });

    }else{

      dispatch(setOutletRequirements({ ...values}));
      dispatch(savedOutletRequirements(true));

      createRestaurant({...values, file_manager_id:file, category_id: values.category, sub_category_id: values.sub_category, client_id, business_id, restaurant_status: "active" })
        .then((data) => {
          console.log(data);
          if(data.status == "success"){
            toast.success("Restaurant created successfully!");
            dispatch(setRestaurantId(data?.data?.restaurant?.id))
          }else{
            console.log("ERROR", data);
            toast.error(data?.message);
          }
          
        })
        .catch((error) => {
          console.error("Error creating restaurant:", error);
          toast.error(error?.response?.data?.message);
        });

    }



    // Handle form submission logic here
    // reset(); // Reset the form after submission
  }

  // Effect to log errors
  useEffect(()=>{

    console.log("error", errors)

  }, [errors])

  // if data is in redux store, set the form values
  useEffect(() => {
     
    if ( ("/back-office/quick-signup" === location.pathname) && outletRequirements && Object.keys(outletRequirements).length > 0) {

      // console.log(outletRequirements, "outletRequirements");
      outletDetailsForm.reset(outletRequirements);

    }
  }, [outletRequirements, outletDetailsForm]);



    // get data from api, set the form values
  useEffect(() => {
     
    console.log("Restaurant->> api called----->>>>")
    if ( (("/back-office/hot-lead/client-details" === location.pathname || "/back-office/in-progress/client-details" === location.pathname) && business_id)) {

      
      getRestaurantByBusinessId(business_id).then((data) => {
        console.log("Restaurant->> ", data);
        if(data.status == "success"){
          // dispatch(setOutletRequirements(data?.data?.restaurants[0]));
          setFirstLoadModule(true);
          setFirstLoadEquipment(true);
          setFirstLoadMenuOption(true);
          // console.log("firstLoadModule: --->>> -1", firstLoadModule);
          // console.log("firstLoadEquipment: --->>> -1", firstLoadEquipment);
          // console.log("firstLoadMenuOption: --->>> -1", firstLoadMenuOption);

          dispatch(savedOutletRequirements(true));
          dispatch(setRestaurantId(data?.data?.restaurants[0]?.id))
          
          let formatData = {...data?.data?.restaurants[0], sub_category: data?.data?.restaurants[0]?.sub_category_id, category: data?.data?.restaurants[0]?.category_id}
          console.log("formatData -->>", formatData);
          outletDetailsForm.reset(formatData);


          
          setImages([{ id: formatData?.file_manager_id, url: formatData?.file_manager_url }]);

          // console.log("module_access",formatData?.module_access)
          if(formatData?.module_access && formatData?.module_access.length > 0){
            const formatModuleId = formatData?.module_access.map((item) => {
              if(item?.module_id == 4){
                setOnlineOrdering(true);
              }
              return item?.module_id;
            }, {})
            setModulesFromDB(formatModuleId);
          }

          // console.log("menu_items",formatData?.menu_items)
          if(formatData?.menu_items && formatData?.menu_items.length > 0){
            const formatMenuId = formatData?.menu_items.map((item) => {
              return item?.id;
            }, {})
            setMenuOptionFromDB(formatMenuId);
          }

          setEquipmentCondition([
            {slag:"is_fully_supplied_by_amanaah", name:"Items Fully Supplied By Amaanah", value:!!formatData?.is_fully_supplied_by_amanaah},
            {slag:"is_fully_supplied_by_client", name:"Items Fully Supplied By Client", value:!!formatData?.is_fully_supplied_by_client},
            {slag:"is_partially_supplied_by_amanaah", name:"Items Partially Supplied By Amaanah", value:!!formatData?.is_partially_supplied_by_amanaah},
            {slag:"is_partially_supplied_by_client", name:"Items Partially Supplied By Client", value:!!formatData?.is_partially_supplied_by_client}
          ])

          if(formatData?.equipment && formatData?.equipment.length > 0){
            const formatEquipmentId = formatData?.equipment.map((item) => {
              return item?.id;
            }, {})
            setEquipmentItemsFromDB(formatEquipmentId); 

            const formattedQuantities = formatData?.equipment?.reduce((acc, item) => {
              acc[item.id] = item?.pivot?.quantity ?? 0;
              return acc;
            }, {});

            setQuantities(formattedQuantities);
          }


          if(data?.data?.restaurants[0]?.online_ordering_credentials){
            setOnlineOrderingCredential({...data?.data?.restaurants[0]?.online_ordering_credentials, online_ordering_status:data?.data?.restaurants[0]?.online_ordering_status ||""});
          }
          

        }
        
        
      })
      // outletDetailsForm.reset(outletRequirements);

    }
  }, [business_id, outletDetailsForm]);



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



  //  clicking outside the form
  useOnClickOutside(cardRef, () => {  
    // Only trigger the dialog if there are unsaved changes
    if (hasUnsavedChanges && businessTypeModal === false && businessSubTypeModal === false && equipmentModal === false) {
      console.log("Clicked outside the form with unsaved changes!");
      setConfirmDialogOpen(true);
    }
  });





// ****************************************END OUTLET DETAILS HANDLERS **************************************






  // console.log("saved", saved);
  // console.log("isDirty", isDirty);










  // ************************************** START EQUIPMENT HANDLERS **************************************

  // This schema can be used if you decide to add form submission/validation for equipment
  const equipmentSchema = z.object({
    equipment: z.record(z.boolean()),
  });

  const equipmentForm = useForm({
    resolver: zodResolver(equipmentSchema),
    defaultValues: {
      equipment: equipmentList.reduce((acc, item) => {
        acc[item] = false; // Initialize all equipment as unchecked
        return acc;
      }, {}),
    },
  });

  const {
    control: equipmentControl,
    watch: watchEquipment,
    getValues: getEquipmentValues,
  } = equipmentForm;


    // --- State and Form for Equipment ---

  const handleQuantityChange = (item, direction) => {
    setIsEquipmentListSaved(false); 
    setQuantities((prev) => {
      const current = prev[item] || 1;
      const updated =
        direction === "inc" ? current + 1 : Math.max(current - 1, 1);
      return { ...prev, [item]: updated };
    });
  };

  // Reset the saved state whenever equipment values change
  useEffect(() => {
    const subscription = equipmentForm.watch((value) => {
      if(firstLoadEquipment){
        setFirstLoadEquipment(false);
      }else{
        setIsEquipmentListSaved(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [equipmentForm, firstLoadEquipment]);

 
  useOnClickOutside(equipmentCardRef, () => {
    // Get the current state of checkboxes from the form
    const selectedEquipmentBooleans = getEquipmentValues().equipment;

    // console.log("quantities -->>", quantities)
    // console.log("selectedEquipmentBooleans----->>>>>", selectedEquipmentBooleans)



    // Filter and map to get the final list with names and quantities
    const selectedEquipmentWithQuantities = Object.keys(
      selectedEquipmentBooleans
    )
      .filter((key) => selectedEquipmentBooleans[key] === true) // Filter for only checked items
      .map((key) => ({
        id: key,
        quantity: quantities[key],
      }));

    if (selectedEquipmentWithQuantities.length > 0 && !isEquipmentListSaved && !firstLoadEquipment) {
      console.log(
        "Clicked outside. Selected Equipment with Quantities:",
        selectedEquipmentWithQuantities
      );
      addEquipmentToRestaurant(restaurant_id,{equipment:selectedEquipmentWithQuantities }).then((data) => {
        console.log(data);
        if(data.status == "success"){
          toast.success("Equipment list saved successfully!");
          setIsEquipmentListSaved(true);
        }
      })
      .catch((error) => {
        console.error("Error saving equipment list:", error);
      })
    }
  });


  const getAllEquipmentList = () => {
    getAllEquipment().then((data) => {

      if(data.status == "success"){
        setEquipmentList(data?.data?.equipment);
           const equipmentQuantity = data?.data?.equipment.reduce((acc, item) => {
              acc[item.id] = 1;
              return acc;
            }, {})

          setQuantities(equipmentQuantity);   
      }
    })
    .catch((error) => {
      console.error("Error fetching equipment items:", error);
    });
  }
  
  useEffect(() => {
    getAllEquipmentList();
  }, [])


  useEffect(() => {
  // console.log("equipmentItemsFromDB:->>>>>>", equipmentItemsFromDB);
  setIsEquipmentListSaved(true);
  if (equipmentItemsFromDB && equipmentItemsFromDB.length > 0) {
    const newDefaults = {
      equipment: equipmentList.reduce((acc, item) => {
        // console.log(item.id, modulesFromDB.includes(item.id))
        acc[item.id.toString()] = equipmentItemsFromDB.includes(item.id);
        return acc;
      }, {}),
    };

  // console.log("New defaults:->>>>>>", newDefaults);
    

    equipmentForm.reset(newDefaults); // update form values
  }
}, [equipmentItemsFromDB, equipmentList, equipmentForm]);





  //**************************************END EQUIPMENT HANDLERS **************************************



  // **************************************START MENU OPTION HANDLERS **************************************

  //  menu option schema
  const menuOptionSchema = z.object({
    menuOption: z.record(z.boolean()),
  });

  const menuOptionForm = useForm({
    resolver: zodResolver(menuOptionSchema),
    defaultValues: {
      menuOption: menuOption.reduce((acc, item) => {
        acc[item.slug] = false; // Initialize all menu options as unchecked
        return acc;
      }, {}),
    },
  });

  // get the control and watch from the form
  const {
    control: menuOptionControl,
    watch: watchMenuOption,
    getValues: getMenuOptionValues,
  } = menuOptionForm;

  // Reset the saved state whenever menu option values change
  useEffect(() => {
    const subscription = menuOptionForm.watch((value) => {

       if(firstLoadMenuOption){
        setFirstLoadMenuOption(false);
      }else{
        setMenuOptionListSaved(false);
      }
      // console.log("Menu option values changed:", value);
    });

    return () => subscription.unsubscribe();
  }, [menuOptionForm, firstLoadMenuOption]);

  useOnClickOutside(menuOptionCardRef, () => {
    // Get the current state of checkboxes from the form
    const selectedMenuOptionBooleans = getMenuOptionValues().menuOption;

    // console.log("selectedMenuOptionBooleans-----", selectedMenuOptionBooleans)


    // Filter and map to get the final list with names and true/false
    const selectedMenuOption = Object.keys(selectedMenuOptionBooleans)
      .filter((key) => selectedMenuOptionBooleans[key] === true) // Filter for only checked items
      .map((key) => ({
        name: key,
        selected: true,
      }));

    if (selectedMenuOption.length > 0 && !menuOptionListSaved && !firstLoadMenuOption) {
      console.log("Clicked outside. Selected Menu Option:", selectedMenuOption);
      const menus = selectedMenuOption.map((item) => {
        return(item.name)
      })

      // console.log("selected menus", menus);
      addMenuItemToRestaurant({restaurant_id, menu_items:menus }).then((data) => {
        if(data.status == "success"){
          toast.success("Menu option list saved successfully!");
          dispatch(setMenuOptionListSaved(true));
        }
      })
      .catch((error) => {
        console.error("Error saving menu option list:", error);
      })
      
      setMenuOptionListSaved(true);
    }
  });


  
  useEffect(() => {
    getAllMenuItems().then((data) => {

      if(data.status == "success"){
        setMenuItems(data?.data?.menuItems);
      }
    })
    .catch((error) => {
      console.error("Error fetching menu items:", error);
    });
  }, [])


  useEffect(() => {
  // console.log("menuOptionFromDB:->>>>>>", menuOptionFromDB);
  setMenuOptionListSaved(true);
  if (menuOptionFromDB && menuOptionFromDB.length > 0) {
    const newDefaults = {
      menuOption: menuItems.reduce((acc, item) => {
        // console.log(item.id, modulesFromDB.includes(item.id))
        acc[item.id.toString()] = menuOptionFromDB.includes(item.id);
        return acc;
      }, {}),
    };

  // console.log("New defaults:->>>>>>", newDefaults);
    

    menuOptionForm.reset(newDefaults); // update form values
  }
}, [menuOptionFromDB, menuItems, menuOptionForm]);





  // ************************************** END MENU OPTION HANDLERS **************************************


  // ************************************** START MODULE HANDLERS **************************************

  
  //  menu option schema
  const moduleSchema = z.object({
    moduleOption: z.record(z.boolean()),
  });

  const moduleForm = useForm({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      moduleOption: modules.reduce((acc, item) => {
        acc[item.slug] = false; // Initialize all menu options as unchecked
        return acc;
      }, {}),
    },
  });

  // get the control and watch from the form
  const {
    control: moduleControl,
    watch: watchModule,
    getValues: getModuleValues,
  } = moduleForm;

  // Reset the saved state whenever menu option values change
  useEffect(() => {
    console.log("software-module-changed")
    const subscription = moduleForm.watch((value) => {

       if(firstLoadModule){
        setFirstLoadModule(false);
      }else{
        setModuleListSaved(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [moduleForm, firstLoadModule]);

  useOnClickOutside(moduleCardRef, () => {
    // Get the current state of checkboxes from the form
    const selectedModulesBooleans = getModuleValues().moduleOption;

    // console.log("selectedModulesBooleans-----", selectedModulesBooleans)

    // Filter and map to get the final list with names and true/false
    const selectedModulesOption = Object.keys(selectedModulesBooleans)
      .filter((key) => selectedModulesBooleans[key] === true) // Filter for only checked items
      .map((key) => ({
        name: key,
        selected: true,
      }));

    if (selectedModulesOption.length > 0 && !moduleListSaved && !firstLoadModule) {
      // console.log("Clicked outside. Selected Modules Option:", selectedModulesOption);
      const modules = selectedModulesOption.map((item) => {
        return(item.name)
      })

      // console.log("selected modules", modules);
      addModulesToRestaurant({restaurant_id, client_id, modules:modules }).then((data) => {
        if(data.status == "success"){
          toast.success("Modules list saved successfully!");
          setModuleListSaved(true);
        }
      })
      .catch((error) => {
        console.error("Error saving Modules list:", error);
      })
      
    }
  });


  // console.log(" Online Ordering ->>>>", moduleForm.getValues("4"))

  
  useEffect(() => {
    getAllModules().then((data) => {

      if(data.status == "success"){
        setModules(data?.data?.modules);
      }
    })
    .catch((error) => {
      console.error("Error fetching Module items:", error);
    });
  }, [])


  // console.log("Modules -->>", modules)

  // console.log("getModuleValues().moduleOption", getModuleValues().moduleOption)

useEffect(() => {
  // console.log("modulesFromDBs:->>>>>>", modulesFromDB);
  setModuleListSaved(true);
  if (modulesFromDB && modulesFromDB.length > 0) {
    const newDefaults = {
      moduleOption: modules.reduce((acc, item) => {
        // console.log(item.id, modulesFromDB.includes(item.id))
        acc[item.id.toString()] = modulesFromDB.includes(item.id);
        return acc;
      }, {}),
    };

  // console.log("New defaults:->>>>>>", newDefaults);
    

    moduleForm.reset(newDefaults); // update form values
  }
}, [modulesFromDB, modules, moduleForm]);



  // ************************************** END MODULE HANDLERS **************************************




  // **************************************START EQUIPMENT CONDITION HANDLERS **************************************
  const equipmentConditionSchema = z.object({
    moduleOption: z.record(z.boolean()),
  });

  const equipmentConditionForm = useForm({
    resolver: zodResolver(equipmentConditionSchema),
    defaultValues: {
      // moduleOption: menuOption.reduce((acc, item) => {
      //   acc[item.slug] = false; // Initialize all menu options as unchecked
      //   return acc;
      // }, {}),
    },
  });



  // const {
  //   // control: moduleControl,
  //   watch: watchEquipmentCondition,
  //   getValues: getEquipmentConditionValues,
  // } = equipmentConditionForm;


// useEffect(() => {
//   const subscription = equipmentConditionForm.watch((_, { name }) => {
//     if (name) {

//       console.log({[name]:equipmentConditionForm.getValues(name)});

//       setEquipmentSupplyStatus( restaurant_id, {[name]:equipmentConditionForm.getValues(name)}).then((data) => {
//           // console.log(data);
//           if(data.status == "success"){
//             toast.success("Equipment condition updated successfully!");
//           }
//         })
//         .catch((error) => {
//           console.error("Error updating equipment condition:", error);
//       })
//     }
//     // console.log("Full form state:", equipmentConditionForm.getValues());
//   });

//   return () => subscription.unsubscribe();
// }, [equipmentConditionForm, restaurant_id]);




// useEffect(() => {
//   // console.log("modulesFromDBs:->>>>>>", modulesFromDB);
  
//   if (setEquipmentCondition && setEquipmentCondition.length > 0) {
//     // const newDefaults = {
//     //   moduleOption: modules.reduce((acc, item) => {
//     //     // console.log(item.id, modulesFromDB.includes(item.id))
//     //     acc[item.id.toString()] = setEquipmentCondition.includes(item.id);
//     //     return acc;
//     //   }, {}),
//     // };

//   console.log("setEquipmentConditions:->>>>>>", setEquipmentCondition);
    

//     equipmentConditionForm.reset(setEquipmentCondition); // update form values
//   }
// }, [setEquipmentCondition, equipmentConditionForm]);



  // useEffect(() => {
  //   const subscription = equipmentConditionForm.watch((value) => {
 
  //     console.log("Equipment Condition changed: --->>>", value);
  //   });

  //   return () => subscription.unsubscribe();
  // }, [equipmentConditionForm]);





  // **************************************END EQUIPMENT CONDITION HANDLERS **************************************






    // Function to close the business type modal
  const closeBusinessTypeModal = () => {
    setBusinessTypeModal(false);
  };

  // Function to close the business sub-type modal
  const closeBusinessSubTypeModal = () => {
    setBusinessSubTypeModal(false);
  };

  // Function to close the equipment modal
  const closeEquipmentModal = () => {
    setEquipmentModal(false);
  };

  const closeRecommendedLinkModal = () => {
    setRecommendedLinkModal(false);
  };


  const [recommendedLinkModal, setRecommendedLinkModal] = useState(false);




  useEffect(() => {
    // Fetch business types when the component mounts
    getBusinessTypes() 
      .then((data) => {
        if (data.status === "success") {
          setBusinessType(data?.data?.restaurant_categories);
        }
      })
      .catch((error) => {
        console.error("Error fetching business types:", error);
      });

  }, []); // Empty dependency array to run only once on mount


  // console.log("businessSubType", businessSubType)

useEffect(() => {
  const subscription = outletDetailsForm.watch((values) => {
    if (values.category && values.category !== "") {
      getBusinessSubTypes(values.category)
        .then((data) => {
          setBusinessSubType(data?.data?.subcategories);
        })
        .catch((error) => {
          console.error("Error fetching business sub-types:", error);
        });
    }
  });

  // Cleanup subscription on unmount
  return () => subscription.unsubscribe();
}, []); 





  // *************************************** Image Handlers Start ***************************************


  const fileInputRef = useRef(null);

  const clearFileInputField = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImageChange = (e) => {

    fileUpload(e.target.files[0], adminBusinessImageDirectory(business_id))
    .then((response) => {
      console.log("File uploaded successfully:", response);
      if(response.status == "success") {
        
        setFile(response?.data?.file_id);
        setImages((prev) => [...prev, { id: response?.data.file_id, url: response?.data.file_url }]);
        setFile(response?.data.file_id);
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
        setFile(null);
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


  // console.log("GetValues", getValues())



  return (
    <>
    <TabsContent value="outlet-requirements" className={`flex flex-col gap-5`} ref={cardRef}>
      <Card className="mt-3" >
        <CardHeader>
          <h2 className="text-lg">Outlet-1 Details</h2>
        </CardHeader>
        <CardContent>
          <Form {...outletDetailsForm}>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
              <FormInput
                name="trading_name"
                placeholder={"Enter Trading Name"}
                form={outletDetailsForm}
                type="text"
                label={"Trading Name"}
              />
              <FormInput
                name="legal_name"
                placeholder={"Enter Legal Name"}
                form={outletDetailsForm}
                type="text"
                label={"Legal Name"}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <FormInput
                  name="address"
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
                  name="postcode"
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
                <div className=" flex flex-col gap-2 -mt-3">
                  <div className="flex items-center justify-between">
                    <Label>Business Type</Label>
                    <button onClick={() => setBusinessTypeModal(true)} className=" py-1 px-2 bg-cgreen1 text-black rounded-md">+ Add</button>
                  </div>
                  <select className=" w-[100%] py-[5px] px-6 border-1 outline-none rounded-md bg-secondary " {...outletDetailsForm.register('category')}>
                    <option value="">Select option</option>
                    {
                      businessType.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))
                    }
                  </select>
                </div>

                <div className=" flex flex-col gap-2 -mt-3">
                  <div className="flex items-center justify-between">
                    <Label>Sub Type</Label>
                    <button onClick={() => setBusinessSubTypeModal(true)} className=" py-1 px-2 bg-cgreen1 text-black rounded-md ">+ Add</button>
                  </div>

                  <select className=" w-[100%] py-[5px] px-6 border-1 outline-none rounded-md bg-secondary " {...outletDetailsForm.register('sub_category')}>
                    <option value="">Select option</option>
                    {
                      businessSubType.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))
                    }
                  </select>
                   
                </div>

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
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Save Changes
                </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      {/* <Card className="" ref={moduleCardRef}>
        <CardHeader>
          <h2 className="text-lg">Software Module - Outlet-1</h2>
        </CardHeader>
        <CardContent>
          <Form {...moduleForm}>
            <form className="grid grid-cols-3 gap-5">
              <FormInput
                name="callLog"
                form={moduleForm}
                type="checkbox"
                label={"Call Log"}
              />
              <FormInput
                name="onlineOrdering"
                form={moduleForm}
                type="checkbox"
                label={"Online Ordering"}
              />

 
            </form>
          </Form>
        </CardContent>
      </Card> */}
      <Card className="" ref={moduleCardRef}>
        <CardHeader>
          <h2 className="text-lg">Software Module Outlet-1</h2>
        </CardHeader>
          <CardContent>
            <Form {...moduleForm}>
            <form className="grid grid-cols-3 gap-5">
              {modules.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-3 py-1 rounded-md border"
              >
                <Controller
                name={`moduleOption.${item.id.toString()}`}
                control={moduleControl}
                render={({ field }) => (
                  <Checkbox
                  id={item.id}
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked);
                    if(item.module_name == "Online Ordering"){
                      setOnlineOrdering(checked);
                    }
                    console.log({ [item.module_name]: checked });
                  }}
                  className="mr-2"
                  />
                )}
                />
                <label htmlFor={item.id} className="flex-1 select-none">
                {item.module_name}
                </label>
              </div>
              ))}
            </form>
            </Form>
          </CardContent>
      </Card>
      {onlineOrdering && (
        <OnlineOrderingInfoCredential onlineOrderingCredential={onlineOrderingCredential} />
      )}

      <Card className="" ref={menuOptionCardRef}>
        <CardHeader>
          <h2 className="text-lg">Menu option</h2>
        </CardHeader>
          <CardContent>
            <Form {...menuOptionForm}>
            <form className="grid grid-cols-3 gap-5">
              {menuItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-3 py-1 rounded-md border"
              >
                <Controller
                name={`menuOption.${item.id.toString()}`}
                control={menuOptionControl}
                render={({ field }) => (
                  <Checkbox
                  id={item.id}
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked);
                    console.log({ [item.name]: checked });
                  }}
                  className="mr-2"
                  />
                )}
                />
                <label htmlFor={item.slug} className="flex-1 select-none">
                {item.name}
                </label>
              </div>
              ))}
            </form>
            </Form>
          </CardContent>
      </Card>

      <Card className="">
        <CardHeader>
          <h2 className="text-lg">Equipment Condition - Outlet-1</h2>
        </CardHeader>
        <CardContent>
          <Form >
            <form className="grid grid-cols-2 gap-5">

              {/* <div
                className="flex items-center justify-between px-3 py-1 rounded-md border"
              >
                <Controller
                name="is_fully_supplied_by_amanaah"
                control={equipmentConditionForm}
                render={({ field }) => (
                  <Checkbox
                  id="is_fully_supplied_by_amanaah"
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked);
                    console.log(checked);
                  }}
                  className="mr-2"
                  />
                )}
                />
                <label htmlFor="is_fully_supplied_by_amanaah" className="flex-1 select-none">
                Items Fully Supplied By Amaanah
                </label>
              </div> */}
              {
                equipmentCondition.map((item) => {
                  return(
                    <div key={item.slag}>
                      <Checkbox
                        id={item.slag}
                        checked={equipmentCondition.find(i => i.slag === item.slag)?.value ?? false}
                        onCheckedChange={(checked) => {
                          setEquipmentSupplyStatus(restaurant_id, { [item.slag]: checked }).then((data) => {
                            console.log(data);
                            if (data.status) {
                              toast.success("Equipment condition updated successfully!");
                              const newCondition = equipmentCondition.map(data =>
                                data.slag !== item.slag ? { ...data, value: false } : { ...data, value: checked }
                              );
                              setEquipmentCondition(newCondition);
                            }
                          });
                        }}
                        className="mr-2"
                      />
                      <label htmlFor={item.slag}>{item.name}</label>
                  </div>
                  )
                }
                  
              )}
              


              {/* <FormInput
                name="is_fully_supplied_by_amanaah"
                form={equipmentConditionForm}
                type="checkbox"
                value={true}
                label={"Items Fully Supplied By Amaanah"}
              />
              <FormInput
                name="is_fully_supplied_by_client"
                form={equipmentConditionForm}
                type="checkbox"
                label={"Fully Supplied by customer"}
              />
              <FormInput
                name="is_partially_supplied_by_amanaah"
                form={equipmentConditionForm}
                type="checkbox"
                label={"Items Partially supplied by Amanaah"}
              />
              <FormInput
                name="is_partially_supplied_by_client"
                form={equipmentConditionForm}
                type="checkbox"
                label={"Items Partially supplied by Customer"}
              /> */}
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="">
        <CardContent>
          <Form {...equipmentConditionForm}>
            <form className="flex justify-between items-center">
              <div className="flex justify-between w-full items-center">
                <Label className={`flex-shrink-0`}>Items by Third Party</Label>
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
        <Card ref={equipmentCardRef}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-lg">Equipment Required outlet-1</h2>
              <Button onClick={() => setEquipmentModal(true)} className="bg-cgreen1 hover:bg-cgreen1/90">
                <Plus className="mr-1 text-black" /> Add new Equipment
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <form className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {equipmentList.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-3 py-1 rounded-md border"
                >
                  <Controller
                    name={`equipment.${item.id}`}
                    control={equipmentControl} // Use the correct control
                    render={({ field }) => (
                      <Checkbox
                        id={item.id}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="mr-2"
                      />
                    )}
                  />
                  <label htmlFor={item.id} className="flex-1 select-none">
                    {item.name}
                  </label>
                  <div className="flex items-center gap-2 bg-muted px-2 rounded-md">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="px-2 text-lg"
                      disabled={!watchEquipment(`equipment.${item.id}`)} // Use the correct watch
                      onClick={() => handleQuantityChange(item.id, "dec")}
                    >
                      -
                    </Button>
                    <span className="w-4 text-center">{quantities[item.id] || 1}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="px-2 text-lg"
                      disabled={!watchEquipment(`equipment.${item.id}`)} // Use the correct watch
                      onClick={() => handleQuantityChange(item.id, "inc")}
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
                handleSubmit(onSubmit)();
              }}
            >
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save & Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <BusinessTypeDialog
        isOpen={businessTypeModal}
        onClose={closeBusinessTypeModal}
      />

      <BusinessSubTypeDialog
        isOpen={businessSubTypeModal}
        onClose={closeBusinessSubTypeModal}
      />

      <EquipmentDialog
        isOpen={equipmentModal}
        onClose={closeEquipmentModal}
        getAllEquipmentList={getAllEquipmentList}
      />
    </>
  );
}

export default OutletRequirements;
