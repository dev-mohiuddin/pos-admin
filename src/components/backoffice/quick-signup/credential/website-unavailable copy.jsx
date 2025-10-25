import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/common/form-input";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import FileUploader from "@/components/utils/file-uploder";

function WebsiteUnavailable() {
  const credentialSchema = useForm({
    // resolver: zodResolver(dateSchema),
    defaultValues: {
      websiteCodeAssess: false,
      domainAccess: false,
      hostingAccess: false,
    },
  });
  const websiteCredential = credentialSchema.watch();

  return (
    <div className="mt-3">
      <Form {...credentialSchema}>
        <form className="flex flex-col gap-6">
          <FormInput
            name="websiteProvideByAmaanah"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Website Provide by Amaanah"}
          />
          <FormInput
            name="websiteProvideByCustomer"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Website Provide by Customer"}
          />
          <FormInput
            name="domainAccess"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Domain access"}
          />
          <FormInput
            name="hostingAccess"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Hosting access"}
          />
          <FormInput
            name="domainProvidedByAmaanah"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Domain Provide by Amaanah"}
          />
          <FormInput
            name="hostingProvidedByAmaanah"
            style="w-full"
            form={credentialSchema}
            type="checkbox"
            label={"Hosting Provide by Amaanah"}
          />
        </form>
      </Form>
    </div>
  );
}

export default WebsiteUnavailable;
