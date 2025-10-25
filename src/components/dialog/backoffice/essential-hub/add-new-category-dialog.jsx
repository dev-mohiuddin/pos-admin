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
import {
  createCategory,
  clearMessages,
} from "@/redux/slice/restaurant-categories-slice";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
});

function AddNewCategoryDialog({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { createLoading, success, error } = useSelector(
    (state) => state.categories
  );
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
    },
  });

  const add = async(data) => {
    const res = await dispatch(createCategory(data));
    if (createCategory.fulfilled.match(res)) {
      toast.success(success);
      onClose()
    } else if (createCategory.rejected.match(res)) {
      toast.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add New Category
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(add)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"name"}
                placeholder={"Enter Category Name"}
                form={form}
                label={"Category Name"}
                type="text"
              />

              <div className="mt-3">
                <Button
                  isLoading={createLoading}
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

export default AddNewCategoryDialog;
