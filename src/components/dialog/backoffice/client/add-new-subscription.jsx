import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Input } from "@/components/ui/input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

function AddNewSubscriptionDialog({ isOpen, onClose }) {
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

  const add = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add new Subscription Pack
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(add)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Legal Name"}
                form={form}
                style="bg-cgray3"
                label={"Legal Name"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Outlet Name"}
                form={form}
                style="bg-cgray3"
                label={"Outlet Name"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Select Date"}
                form={form}
                style="bg-cgray3"
                label={"Date"}
                type="date"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Amount"}
                form={form}
                style="bg-cgray3"
                label={"First Month Subscription Amount"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Amount"}
                form={form}
                style="bg-cgray3"
                label={"Following Amount"}
                type="text"
              />

              <Button className="bg-cgreen1 w-full text-white hover:bg-cgreen1/90">
                Confirm
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewSubscriptionDialog;

const schema = z.object({
  emploayId: z.string().min(1, "Emploay name is required"),
  transport: z.string().min(1, "Required"),
  medical: z.string().min(1, "Required"),
  bonus: z.string().min(1, "Required"),
  mobileAllowance: z.string().min(1, "Required"),
});
