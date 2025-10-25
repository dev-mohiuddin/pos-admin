import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { useSelector, useDispatch } from "react-redux";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  createCategory,
  clearMessages,
} from "@/redux/slice/restaurant-categories-slice";
import { toast } from "sonner";

const schema = z.object({
  name: z
    .string({
      required_error: "Name is required",
      invalid_type_error: "Name must be a string",
    })
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters"),

  description: z
    .string()
    .max(255, "Description must be at most 255 characters")
    .optional(),

  parent_id: z.coerce.number({
    required_error: "Category is required",
    invalid_type_error: "ID must be a number",
  }),
  is_active: z.preprocess((val) => {
    if (val === "true" || val === true) return true;
    if (val === "false" || val === false) return false;
    return true;
  }, z.boolean()),
  sort_order: z
    .number({
      invalid_type_error: "Sort order must be a number",
    })
    .int("Sort order must be an integer")
    .min(0, "Sort order must be 0 or greater")
    .default(1),
});

function AddSubCategoryDialog({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { categories, createLoading } = useSelector(
    (state) => state.categories
  );
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      parent_id: undefined,
      is_active: "true",
      sort_order: 1,
    },
  });

  const { reset } = form;

  const add = async (data) => {
    const res = await dispatch(createCategory(data));
    if (createCategory.fulfilled.match(res)) {
      toast.success("Sub-category created successfully!");
      dispatch(clearMessages());
      reset()
      onClose();
    } else if (createCategory.rejected.match(res)) {
      toast.error("Sub-category create failed!");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add New Sub Category
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(add)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name="parent_id"
                style="w-full"
                placeholder={"Select Category"}
                form={form}
                type="select"
                selectOption={
                  categories.length > 0
                    ? categories?.map((category) => ({
                        label: category.name,
                        value: String(category.id),
                      }))
                    : [{ label: "No category Avilable", value: null }]
                }
                label={"Category"}
              />

              <FormInput
                name={"name"}
                placeholder={"Enter Sub-Category Name"}
                form={form}
                label={"Sub-Category Name"}
                type="text"
              />
              <FormInput
                name="is_active"
                style="w-full"
                placeholder={"Select status"}
                form={form}
                type="select"
                selectOption={[
                  { label: "Active", value: "true" },
                  { label: "Archive", value: "false" },
                ]}
                label={"Status"}
              />
              <FormInput
                name={"description"}
                placeholder={"Enter description"}
                form={form}
                label={"Description"}
                type="textarea"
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

export default AddSubCategoryDialog;
