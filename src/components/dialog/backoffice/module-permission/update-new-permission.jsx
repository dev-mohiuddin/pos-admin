import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Switch } from "@/components/ui/switch";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const schema = z.object({
  emploayId: z.string().min(1, "Emploay name is required"),
  transport: z.string().min(1, "Required"),
  medical: z.string().min(1, "Required"),
  bonus: z.string().min(1, "Required"),
  mobileAllowance: z.string().min(1, "Required"),
});

function UpdateNewPermissionDialog({ isOpen, onClose }) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const addSalary = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Edit Permission
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Enter Module Name"}
                form={form}
                label={"Module Name"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Enter Feature Name"}
                form={form}
                label={"Feature Name"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Enter Permission Name"}
                form={form}
                label={"Permission Name"}
                type="text"
              />

              <FormInput
                name={"emploayId"}
                placeholder={"Enter Description"}
                form={form}
                label={"Description"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Route Name"}
                form={form}
                label={"Route Name"}
                type="text"
              />
              <div className="mt-3">
                <Button className="bg-cgreen1 w-full  hover:bg-cgreen1/90 cursor-pointer">
                  Confirm
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateNewPermissionDialog;
