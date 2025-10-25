import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { updateExistingEquipment } from "@/redux/slice/equipments-slice";
import { useDispatch, useSelector } from "react-redux";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  description : z.string()
});

function EditEquipmentsDialog({ isOpen, onClose, item }) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
    },
  });
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.equipments);
  const { setValue, handleSubmit } = form;

  useEffect(() => {
    if (item?.name && isOpen) {
      setValue("name", item.name);
      setValue("description", item.description)
    }
  }, [item?.name, isOpen, setValue]);

  const update = async (data) => {
    const res = await dispatch(
      updateExistingEquipment({
        id: item.id,
        data: { name: data.name, description: data.description },
      })
    );
    if (updateExistingEquipment.fulfilled.match(res)) {
      toast.success("Equipment updated successfully!");
      onClose();
    } else if (updateExistingEquipment.rejected.match(res)) {
      toast.error("Equipment update failed!");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Edit Equipment
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={handleSubmit(update)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"name"}
                placeholder={"Enter Equipment Name"}
                form={form}
                label={"Equipment Name"}
                type="text"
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

export default EditEquipmentsDialog;
