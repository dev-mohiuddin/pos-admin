import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDispatch } from "react-redux";
import { addKeyContact } from "@/redux/slice/quick-signup-slice";
import { addEquipment } from "@/api/quick-signup";
import { toast } from "sonner";

export function EquipmentDialog({ isOpen, onClose, getAllEquipmentList }) {


const equipmentSchema = z.object({
  name: z.string().min(1, "Required"),
  description:z.string(),
});

  const form = useForm({
    resolver: zodResolver(equipmentSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });


    const {
    formState: { isDirty, errors },
    handleSubmit,
    reset,
    
  } = form;
  const dispatch = useDispatch();

  // console.log(errors)
  // console.log(isDirty)

  function submit(values){
    // console.log(values)
    // dispatch(addKeyContact(values))
    addEquipment(values).then((data) => {
      if(data.status == "success"){
        getAllEquipmentList();
        onClose(true)
      }
    }).catch((error) => {
      toast.error(error?.response?.data?.message);
      console.log(error)
    })

  } 

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
           Add New Equipment
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={handleSubmit(submit)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"name"}
                placeholder={"Enter name"}
                form={form}
                label={"Name"}
                type="text"
              />
              <FormInput
                name={"description"}
                placeholder={"Enter description"}
                form={form}
                label={"Description"}
                type="text"
              />

              <Button className="bg-cyellow w-full text-cblack">Confirm</Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}



export default EquipmentDialog;