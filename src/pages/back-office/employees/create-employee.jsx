import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { dateFormater } from "@/lib/utils";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { useState, useEffect } from "react";
import FileUploader from "@/components/common/file-uploder";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { blankImage } from "@/assets";
import { Link } from "react-router-dom";
import {
  createNewEmployee,
  clearEmployeeMessages,
  updateExistingEmployee,
} from "@/redux/slice/employees-sllice";
import { handleThunkApi } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { useNavigate, useLocation, useParams } from "react-router-dom";

function CreateEmployee() {
  const dispatch = useDispatch();
  const location = useLocation();
  const item = location.state;
  const navigate = useNavigate();
  const { type } = useParams();
  const { createLoading } = useSelector((state) => state.employee);
  const [files, setFiles] = useState([]);
  const form = useForm({
    resolver: zodResolver(createEmployee),
    mode: "onChange",
    defaultValues: {
      type: "create",
      first_name: "",
      last_name: "",
      designation: "Manager",
      joining_date: null,
      gender: "male",
      email: "",
      phone: "",
      address: "",
      employment_type: "permanent",
      salary_amount: "",
      bank_account_number: "",
      bank_branch_name: "",
      bank_name: "",
      currency: "GBP",
      password: "",
      viewable_status: "published",
      file_manager_id: undefined,
    },
  });

  const handleUploadComplete = (fileData) => {
    console.log("Uploaded file data:", fileData);
    form.setValue("file_manager_id", fileData.file_id);
  };

  useEffect(() => {
    if (type !== "update") return;

    if (!item) {
      navigate("/backoffice/employees");
      return;
    }
    form.reset({
      type: "update",
      first_name: item?.user?.first_name || "",
      last_name: item?.user?.last_name || "",
      designation: item?.designation || "Manager",
      joining_date: dateFormater(item?.joining_date) || null,
      gender: item?.gender || "male",
      email: item?.user?.email || "",
      phone: item?.user?.phone || "",
      address: item?.address || "",
      employment_type: item?.employment_type || "permanent",
      salary_amount: item?.salary_amount ?? "",
      bank_account_number: item?.bank_account_number || "",
      bank_branch_name: item?.bank_branch_name || "",
      bank_name: item?.bank_name || "",
      currency: item?.currency || "GBP",
      password: "",
      viewable_status: item?.viewable_status || "published",
      file_manager_id: item?.file_manager_id || undefined,
    });

    if (item?.file_manager_id && item?.file_manager_url) {
      setFiles([
        {
          file_manager_id: item.file_manager_id,
          preview: item.file_manager_url,
          name: item?.first_name + " " + item?.last_name,
        },
      ]);
    }
  }, [type, item?.id, form]);

  console.log(item);

  const onSubmit = async (data) => {
    let payload;
    if (type === "update") {
      payload = {
        id: item?.id,
        data: { ...data, employment_type: "Full Time" },
      };
    } else {
      payload = { ...data, employment_type: "Full Time" };
    }

    await handleThunkApi({
      type: data.id ? "update" : "create",
      payload,
      dispatch,
      thunks: {
        create: createNewEmployee,
        update: updateExistingEmployee,
      },
      form,
      onSuccess: () => navigate("/back-office/employee/all-employees"),
      clearAction: clearEmployeeMessages,
      errorMsg: "Employee operation failed",
      entity: "Employee",
    });
  };

  console.log(form.watch());

  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <Breadcrumb
          pageName={{ title: "Employees", icon: false }}
          paths={[
            { name: "Backoffice", path: "/backoffice" },
            {
              name: "All Employee",
              path: "/back-office/employee/all-employees",
            },
            { name: "Add New Employee", path: "/backoffice/employee/add" },
          ]}
        />
        <div className="w-full max-w-5xl mx-auto my-5 mb-10 px-4">
          <Card className="">
            <CardHeader>
              <CardTitle className=" text-cwhite">
                {type == "update" ? "Update" : "Add New "} Employee
              </CardTitle>
            </CardHeader>
            <Separator />
            <CardContent>
              <div className="relative">
                <span className="text-cyellow border-b-2 border-cyellow">
                  Basic Information
                </span>
                <Separator className="absolute" />
              </div>
              <div className="mt-5 flex gap-3 justify-start items-start bg-cblack3 p-4">
                <div className="h-28 w-28 overflow-hidden">
                  <img
                    src={files[0]?.preview || blankImage}
                    alt="Profile Image"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h2>Upload Profile Image</h2>
                  <CardDescription>Image Should be bellow 4 MB</CardDescription>
                  <div className="mt-3">
                    <FileUploader
                      className=""
                      files={files}
                      multiple={false}
                      restaurantId={1}
                      setFiles={setFiles}
                      onFilesChange={(updatedFiles) => setFiles(updatedFiles)}
                      onUploadComplete={handleUploadComplete}
                      label="Upload Photo"
                      type="button"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormInput
                        name="first_name"
                        placeholder={"Enter First Name"}
                        form={form}
                        type="text"
                        label={"First Name"}
                        // required={true}
                      />

                      <FormInput
                        name="last_name"
                        placeholder={"Enter Last Name"}
                        form={form}
                        type="text"
                        label={"Last Name"}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormInput
                        name="designation"
                        placeholder={"Designation/Role"}
                        form={form}
                        style="w-full"
                        parseAs="string"
                        type="select"
                        selectOption={[
                          {
                            label: "Manager",
                            value: "Manager",
                          },
                          { label: "Staff", value: "Staff" },
                          { label: "Cleaner", value: "Cleaner" },
                          { label: "Helper", value: "Helper" },
                        ]}
                        label={"Designation/Role"}
                        // required={true}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormInput
                        name="joining_date"
                        placeholder={"dd/mm/yy"}
                        form={form}
                        type="date"
                        label={"Joining Date"}
                      />
                      <FormInput
                        name="gender"
                        placeholder={"Gender"}
                        form={form}
                        style="w-full"
                        type="select"
                        parseAs="string"
                        selectOption={[
                          {
                            label: "Male",
                            value: "male",
                          },
                          { label: "Female", value: "female" },
                        ]}
                        label={"Gender"}
                        // required={true}
                      />

                      <FormInput
                        name="email"
                        placeholder={"Enter your Email"}
                        form={form}
                        type="text"
                        label={"Email Address"}
                        // required={true}
                      />

                      <FormInput
                        name="phone"
                        placeholder={"Enter your phone number"}
                        form={form}
                        type="text"
                        // required={true}
                        label={"Phonbe Number"}
                      />
                    </div>
                    <div>
                      <FormInput
                        name="address"
                        placeholder={"Enter Your full Adress"}
                        form={form}
                        type="text"
                        label={"Employee full Address"}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
                      <FormInput
                        name="employment_type"
                        placeholder={"Permanent"}
                        form={form}
                        type="select"
                        style="w-full"
                        parseAs="string"
                        selectOption={[
                          {
                            label: "Permanent",
                            value: "permanent",
                          },
                          { label: "Part Time", value: "part-time" },
                          {
                            label: "Contract",
                            value: "contract",
                          },
                          { label: "Temporary", value: "temporary" },
                        ]}
                        label={"Employee Type"}
                        // required={true}
                      />

                      {/* <FormInput
                        name="salary_type"
                        placeholder={"Salary"}
                        form={form}
                        type="select"
                        parseAs="string"
                        selectOption={[
                          {
                            label: "Monthly",
                            value: "monthly",
                          },
                          { label: "Weekly", value: "weekly" },
                          { label: "Hourly", value: "hourly" },
                        ]}
                        label={"Salary Type"}
                        // required={true}
                      /> */}

                      <FormInput
                        name="salary_amount"
                        placeholder={"Salary"}
                        form={form}
                        type="text"
                        label={"Salary Amount"}
                      />
                      <FormInput
                        name="bank_account_number"
                        placeholder={"Account Number"}
                        form={form}
                        type="text"
                        label={"Bank AC/Account Number"}
                      />
                      <FormInput
                        name="bank_name"
                        placeholder={"Bank Name"}
                        form={form}
                        type="text"
                        label={"Bank Name"}
                      />
                      <FormInput
                        name="bank_branch_name"
                        placeholder={"Branch Name"}
                        form={form}
                        type="text"
                        label={"Bank Branch Name"}
                      />

                      <FormInput
                        name="currency"
                        placeholder={"Currency"}
                        form={form}
                        type="select"
                        style="w-full"
                        parseAs="string"
                        selectOption={[
                          { label: "GBP", value: "GBP" },
                          {
                            label: "EUR",
                            value: "EUR",
                          },
                          { label: "USD", value: "USD" },
                        ]}
                        label={"Currency"}
                        // required={true}
                      />

                      {/* {type !== "update" && ( */}
                        <FormInput
                          name="password"
                          placeholder={"********"}
                          style={``}
                          form={form}
                          type="password"
                          label={"Pin"}
                        />
                      {/* )} */}
                      <FormInput
                        name="viewable_status"
                        placeholder={"Status"}
                        form={form}
                        type="select"
                        style="w-full"
                        parseAs="string"
                        selectOption={[
                          {
                            label: "Published",
                            value: "published",
                          },
                        ]}
                        label={"Status"}
                      />
                    </div>
                    <div className="mt-4 flex justify-between items-center gap-5 w-full">
                      <div className=" w-full">
                        <Link to={"/back-office/employee/all-employees"}>
                          <Button className="w-full" variant="destructive">
                            Cancel
                          </Button>
                        </Link>
                      </div>
                      <div className=" w-full">
                        <Button isLoading={createLoading} className="w-full">
                          {type == "update" ? "Update" : " Confirm"}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

export default CreateEmployee;

export const createEmployee = z
  .object({
    first_name: z
      .string()
      .min(1, "First name is required")
      .max(50, "First name must be under 50 characters"),

    last_name: z
      .string()
      .min(1, "Last name is required")
      .max(50, "Last name must be under 50 characters"),

    email: z.string().email("Invalid email address"),

    phone: z
      .string()
      .regex(
        /^[0-9]{7,20}$/,
        "Phone number must contain only numbers (7-20 digits)"
      ),

    password: z.string().optional(),
    joining_date: z.preprocess((val) => {
      // convert any valid string or Date to "YYYY-MM-DD"
      if (!val) return val;
      const formatted = dateFormater(val);
      return formatted || val;
    }, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Joining date must be in YYYY-MM-DD format" })),

    gender: z.enum(["male", "female", "other"], {
      required_error: "Gender is required",
    }),

    address: z.string().min(5, "Address is too short"),

    designation: z.enum(["Manager", "Staff", "Cleaner", "Helper"], {
      required_error: "Designation/Role is required",
    }),

    // employment_type: z.enum(["permanent", "contract", "temporary", "part-time"], {
    //   required_error: "Employment type is required",
    // }),

    salary_amount: z.preprocess(
      (val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        return Number(val); // string → number
      },
      z
        .number({
          required_error: "Salary is required",
          invalid_type_error: "Salary must be a number",
        })
        .positive("Salary must be a positive number")
        .max(1000000, "Salary too high")
    ),

    bank_account_number: z
      .string()
      .regex(/^[0-9]{6,20}$/, "Bank account number must be 6-20 digits"),

    bank_branch_name: z.string().min(2, "Branch name is required"),

    bank_name: z.string().min(2, "Bank name is required"),

    currency: z.enum(["EUR", "GBP", "USD"], {
      errorMap: () => ({ message: "Currency must be EUR, GBP, or USD" }),
    }),

    viewable_status: z.enum(["published", "draft", "archived"], {
      required_error: "Viewable status is required",
    }),
  })
  .superRefine((data, ctx) => {
   if (data.type === "create") {
    if (!data.password || data.password.length < 6) {
      ctx.addIssue({
        path: ["password"],
        message: "Password must be at least 6 characters",
        code: "custom",
      });
    }
  }
  });
