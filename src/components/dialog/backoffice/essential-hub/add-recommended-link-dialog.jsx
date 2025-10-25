import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Switch } from "@/components/ui/switch";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { createNewRecommendedLink } from "@/redux/slice/recommendedlink-slice";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  url: z.string().min(1, "url required"),
});

function AddRecommendedLinkDialog({ isOpen, onClose }) {
  const { loading, success, error} = useSelector((state) => state.recommendedlink);
  const dispatch = useDispatch();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      url: "",
    },
  });
  const { reset } = form;

  const add = async (data) => {
    const res = await dispatch(createNewRecommendedLink(data));
    if (createNewRecommendedLink.fulfilled.match(res)) {
      toast.success(success);
      reset();
      onClose();
    } else if (createNewRecommendedLink.rejected.match(res)) {
      toast.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add New Recommended company link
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
              <FormInput
                name={"url"}
                placeholder={"Enter URL"}
                form={form}
                label={"URL"}
                type="text"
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

export default AddRecommendedLinkDialog;
