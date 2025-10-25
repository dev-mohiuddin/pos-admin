import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description required"),
});

function AddNewApiKeyDialog({ isOpen, onClose }) {
  const { loading } = useSelector((state) => state.equipments);
  const dispatch = useDispatch();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const { reset } = form;

  const add = async (data) => {};

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add New Api Key
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(add)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={""}
                placeholder={"Select Client"}
                form={form}
                label={"Client"}
                selectOption={[]}
                type="select"
              />
              <FormInput
                name={"description"}
                placeholder={"Enter description"}
                form={form}
                selectOption={[]}
                label={"Rastaurant"}
                type="select"
              />
              <FormInput
                name={"Name"}
                placeholder={"Enter Api Name"}
                form={form}
                selectOption={[]}
                label={"Name"}
                type="text"
              />
              <FormInput
                name={"description"}
                placeholder={"Enter description"}
                form={form}
                selectOption={[]}
                label={"Expires_at (Optional)"}
                type="date"
              />

              <div className="mt-3">
                <Button
                  isLoading={loading}
                  className="bg-cgreen1 w-full  hover:bg-cgreen1/90 cursor-pointer"
                >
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

export default AddNewApiKeyDialog;
