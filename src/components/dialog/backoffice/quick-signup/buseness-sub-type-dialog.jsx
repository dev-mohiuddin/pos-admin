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

export function BusinessSubTypeDialog({ isOpen, onClose }) {


const keyContactSchema = z.object({
  name: z.string().min(1, "Required"),
});

  const form = useForm({
    resolver: zodResolver(keyContactSchema),
    defaultValues: {
      name: "",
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
    dispatch(addKeyContact(values))
    onClose(true)
  } 

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Add New Sub Type
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={handleSubmit(submit)}
              className="flex flex-col gap-5 mt-5"
            >

              <FormInput
                name="category"
                style="w-full"
                placeholder={"Select here"}
                form={form}
                type="select"
                selectOption={[
                  {
                    label: "Restaurant",
                    value: "restaurant",
                  },
                  { label: "Takeaway", value: "take_way" },
                  { label: "Cafe", value: "cafe" },
                  { label: "Bar", value: "bar" },
                  { label: "Pub", value: "pub" },
                  { label: "Fast Food", value: "fast_food" },
                  { label: "Other", value: "other" },
                ]}
                label={"Business Type"}
              />
           
              <FormInput
                name={"name"}
                placeholder={"Enter sub type"}
                form={form}
                label={"Sub Type"}
                type="text"
              />

              <Button className=" bg-cgreen1 hover:bg-cgreen1/90 w-full text-cblack">Confirm</Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}



export default BusinessSubTypeDialog;