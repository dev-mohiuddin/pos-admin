import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { updateExistingRecommendedLink } from "@/redux/slice/recommendedlink-slice";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  url: z.string(),
});

function UpdateRecommendedLinkDialog({ isOpen, onClose, item }) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      url: "",
    },
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.recommendedlink);
  const { setValue } = form;

  useEffect(() => {
    if (item?.name && isOpen) {
      setValue("name", item.name);
      setValue("url", item.url);
    }
  }, [item?.name, isOpen, setValue]);

  const update = async (data) => {
    const res = await dispatch(
      updateExistingRecommendedLink({
        id: item.id,
        data: { name: data.name, url: data.url },
      })
    );
    if (updateExistingRecommendedLink.fulfilled.match(res)) {
      toast.success("Recommended link updated successfully!");
      onClose();
    } else if (updateExistingRecommendedLink.rejected.match(res)) {
      toast.error("Recommended link update failed!");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Edit Recommended company link
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(update)}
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

export default UpdateRecommendedLinkDialog;
