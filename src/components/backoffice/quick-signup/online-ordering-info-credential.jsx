import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { useState, useEffect } from "react";
import FormInput from "@/components/common/form-input";
import WebsiteAvailable from "./credential/website-available";
import WebsiteUnavailable from "./credential/website-unavailable";
import WebsiteHostingDomainProvided from "./credential/web-hos-dom-provided";
import { useSelector } from "react-redux";
import { onlineOrderingCredentials } from "@/api/hot-lead";
import { toast } from "sonner";

function OnlineOrderingInfoCredential({onlineOrderingCredential}) {
  const credentialSchema = useForm({
    // resolver: zodResolver(dateSchema),
    defaultValues: {
      // onlineOrdering: false,
      selectedOnlineOrdering: onlineOrderingCredential?.online_ordering_status || "",
    },
  });
  // const credential = credentialSchema.watch();

  console.log("onlineOrderingCredential", onlineOrderingCredential)

  const restaurant_id = useSelector((state) => state.quick_signup.restaurant_id); 

    const {
    // control: moduleControl,
    watch: credential,
    getValues: getCredentialValues,
  } = credentialSchema;


useEffect(() => {
  const subscription = credentialSchema.watch((_, { name }) => {
    if (name) {

      console.log(getCredentialValues(name));

      onlineOrderingCredentials({restaurant_id, online_ordering_status:getCredentialValues(name)}).then((data) => {
          // console.log(data);
          if(data.status == "success"){
            toast.success("Online Ordering Information & Credential updated successfully!"); 
          }
        })
        .catch((error) => {
          console.error("Error updating online ordering information & credential :", error);
      })
    }
    // console.log("Full form state:", credentialSchema.getValues());
  });

  return () => subscription.unsubscribe();
}, [restaurant_id, getCredentialValues]);



  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg">Online ordering Information & Credential</h2>
      </CardHeader>
      <CardContent>
        <Form {...credentialSchema}>
          <form className="flex flex-col gap-6">
            <FormInput
              name="selectedOnlineOrdering"
              style="w-full"
              placeholder={"Select Online Ordering Option"}
              form={credentialSchema}
              type="select"
              selectOption={[
                {
                  label: "Website Available",
                  value: "website_available",
                },
                { label: "Website Unavailable", value: "website_unavailable" },
                { label: "Website, Hosting, Domain provided by Amannah", value: "website_hosting_provided_by_amanaah" },
              ]}
              label={"Information"}
            />
          </form>
          {
            credential().selectedOnlineOrdering === "website_available" && (
              <WebsiteAvailable onlineOrderingCredential={onlineOrderingCredential} />
            )}
          {
            credential().selectedOnlineOrdering === "website_unavailable" && (
              <WebsiteUnavailable onlineOrderingCredential={onlineOrderingCredential} />
            )
          }
          {
            // credential().selectedOnlineOrdering === "websiteHostingDomainProvided" && (
            //   <WebsiteHostingDomainProvided />
            // )
          }
        </Form>
      </CardContent>
    </Card>
  );
}

export default OnlineOrderingInfoCredential;


