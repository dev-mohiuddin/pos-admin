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

export function BusinessTypeDialog({ isOpen, onClose }) {


const keyContactSchema = z.object({
  name: z.string().min(1, "Required"),
  email:z.string().email("Invalid email address"),
  phone: z.string().min(1, "Required"),
  mobile: z.string().min(1, "Required"),
});

  const form = useForm({
    resolver: zodResolver(keyContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      mobile: ""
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
            Add New Business Type
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={handleSubmit(submit)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"name"}
                placeholder={"Enter business type"}
                form={form}
                label={"Business Type"}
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



export default BusinessTypeDialog;