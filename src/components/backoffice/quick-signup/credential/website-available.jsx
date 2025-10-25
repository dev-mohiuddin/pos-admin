import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { use, useEffect, useRef, useState } from "react";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { DownloadIcon, X } from "lucide-react";
import FileUploader from "@/components/utils/file-uploder";
import fileUpload, { adminWebsiteCodeFile, deleteFileApi } from "@/api/fileUpload";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { onlineOrderingCredentials } from "@/api/hot-lead";

function WebsiteAvailable({onlineOrderingCredential}) {
  const credentialSchema = useForm({
    // resolver: zodResolver(dateSchema),
    defaultValues: {
      website_code_access: onlineOrderingCredential?.website_code_access || false,
      domain_access: onlineOrderingCredential?.domain_access || false,
      hosting_access: onlineOrderingCredential?.hosting_access || false,
      github_url: onlineOrderingCredential?.github_url || "",
      domain_username: onlineOrderingCredential?.domain_username || "",
      domain_password: onlineOrderingCredential?.domain_password || "",
      domain_provider_link: onlineOrderingCredential?.domain_provider_link || "",
      hosting_username: onlineOrderingCredential?.hosting_username || "",
      hosting_password: onlineOrderingCredential?.hosting_password || "",
      hosting_provider_link: onlineOrderingCredential?.hosting_provider_link || "",


    },
  });
  const websiteAvailableCartRef = useRef(null);
  const websiteCredential = credentialSchema.watch();
  const [file, setFile] = useState({file_id: "", file_name: "", file_url: "", file_type: "", file_size: ""});
  const restaurant_id = useSelector((state) => state.quick_signup.restaurant_id);
  const [dataSaved, setDataSaved] = useState(true);
  const [fileChanged, setFileChanged] = useState(false);


  console.log("onlineOrderingCredential--->>>", onlineOrderingCredential);


  function handleFileChange(e) {
    console.log(e.target.files[0]);
     
    
    fileUpload(e.target.files[0], adminWebsiteCodeFile(restaurant_id)).then((res) => {
      console.log(res);
      if(res.status == "success"){
        setFileChanged(true);
        toast.success("File uploaded successfully");
        setFile(res?.data)
      }
    });
  }


  function removeFile(){
    deleteFileApi(file?.file_id).then((res) => { 
      console.log(res);
      if(res.status == "success"){
        setFile({ 
          file_id: "", 
          file_name: "", 
          file_url: "", 
          file_type: "", 
          file_size: "" 
        })
        toast.success("File deleted successfully");
      }
    });
  }


  useEffect(() => {
    if(onlineOrderingCredential?.file_manager_url && onlineOrderingCredential?.file_manager_url != null && onlineOrderingCredential?.file_manager_url != ""){
      setFile({
        file_id: onlineOrderingCredential?.file_manager_id || "",
        file_name: onlineOrderingCredential?.file_name || "",
        file_url: onlineOrderingCredential?.file_manager_url || "",
        file_type: onlineOrderingCredential?.file_type || "",
        file_size: onlineOrderingCredential?.file_size || ""
      });
    }

  }, [onlineOrderingCredential])


  console.log("website Available Component")


  useEffect(()=>{
    const subscription = credentialSchema.watch((value) => {

      setDataSaved(false);
      
    });
    return () => subscription.unsubscribe();
  }, [credentialSchema]);


    useOnClickOutside(websiteAvailableCartRef, () => {
      
      if(!dataSaved || fileChanged){
      
        const websiteAvailableData = credentialSchema.watch();

        onlineOrderingCredentials({restaurant_id, ...websiteAvailableData, file_manager_id: file?.file_id }).then((data) => {
            // console.log(data);
            if(data.status == "success"){
              toast.success("Online Ordering Information & Credential updated successfully!"); 
              setDataSaved(true);
              setFileChanged(false);
            }
          })
          .catch((error) => {
            console.error("Error updating online ordering information & credential :", error);
        })

      }

      console.log("Website Available Data:", websiteAvailableData);
      console.log("Website Available Data Saved:", dataSaved);

    });




  return (
    <div className="mt-3" ref={websiteAvailableCartRef}>
      <Form {...credentialSchema}>
        <form className="flex flex-col gap-6">
          <FormInput
            name="website_code_access"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"website code assess"}
          />
          {websiteCredential.website_code_access && (
            <div className="flex gap-5 justify-between items-center">
              <FormInput
                name="github_url"
                style="w-full"
                placeholder={"Enter Github URL"}
                form={credentialSchema}
                type="text"
                label={"Github URL"}
              />
              <div className="w-full">
                {
                  file?.file_id && file?.file_id != "" ?
                  <div className=" flex flex-wrap gap-4">
                    <a href={file?.file_url} target="_blank" rel="noreferrer" download={file?.file_url.split("/").pop()}>{file?.file_url.split("/").pop()}</a>
                    <span onClick={removeFile} className=" border rounded-md border-red-500 cursor-pointer text-red-500 hover:text-red-600">
                      <X />
                    </span>
                  </div>
                  :
                  <div className=" flex flex-col gap-1">
                    <label htmlFor="file" className=" font-semibold text-white">Zip File</label>
                    <input
                      className="w-full border py-[5px] px-3 rounded-md bg-cgray2/60 text-cgray1 cursor-pointer"
                        type="file"
                        name="file"
                        accept=".zip"
                        onChange={(e) => handleFileChange(e)}
                      />
                  </div>
                  // <"
                  // <FileUploader
                  //   label="Zip File"
                  //   accept=".zip"
                  //   name="zipFile"
                  //   onChange={(e) => handleFileChange(e)}
                  // />
                }
              </div>
            </div>
          )}
          <FormInput
            name="domain_access"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Domain access"}
          />
          {websiteCredential.domain_access && (
            <div className="grid grid-cols-3 gap-5">
              <FormInput
                name="domain_username"
                style="w-full"
                placeholder={"Enter Username"}
                form={credentialSchema}
                type="text"
                label={"Username"}
              />
              <FormInput
                name="domain_password"
                style="w-full"
                placeholder={"Enter Password"}
                form={credentialSchema}
                type="password"
                label={"Password"}
              />
              <FormInput
                name="domain_provider_link"
                style="w-full"
                placeholder={"Enter Domain Provider Link"}
                form={credentialSchema}
                type="text"
                label={"Domain Provider Link"}
              />
            </div>
          )}
          <FormInput
            name="hosting_access"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Hosting access"}
          />
          {websiteCredential.hosting_access && (
            <div className="grid grid-cols-3 gap-5">
              <FormInput
                name="hosting_username"
                style="w-full"
                placeholder={"Enter Username"}
                form={credentialSchema}
                type="text"
                label={"Username"}
              />
              <FormInput
                name="hosting_password"
                style="w-full"
                placeholder={"Enter Password"}
                form={credentialSchema}
                type="password"
                label={"Password"}
              />
              <FormInput
                name="hosting_provider_link"
                style="w-full"
                placeholder={"Enter Hosting Provider Link"}
                form={credentialSchema}
                type="text"
                label={"Hosting Provider Link"}
              />
            </div>
          )}
        </form>
      </Form>
    </div>
  );
}

export default WebsiteAvailable;
