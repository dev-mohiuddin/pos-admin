import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Switch } from "@/components/ui/switch";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

const schema = z.object({
  emploayId: z.string().min(1, "Emploay name is required"),
  transport: z.string().min(1, "Required"),
  medical: z.string().min(1, "Required"),
  bonus: z.string().min(1, "Required"),
  mobileAllowance: z.string().min(1, "Required"),
});

function EditPayDialog({ isOpen, onClose }) {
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
            Edit Pay Naw Getway
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Enter Category Name"}
                form={form}
                label={"Category Name"}
                type="text"
              />
              <FormInput
                name={"emploayId"}
                placeholder={"Enter URL"}
                form={form}
                label={"URL"}
                type="text"
              />

              <div className="mt-3">
                <Button className="bg-cgreen1 w-full  hover:bg-cgreen1/90 cursor-pointer">
                  Update
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default EditPayDialog;
