import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDispatch, useSelector } from "react-redux";
import { addKeyContact } from "@/redux/slice/quick-signup-slice";
import { addKeyContactApi } from "@/api/quick-signup";
import { toast } from "sonner";

export function KeyContactDialog({ isOpen, onClose, setKeyContact }) {

  const business_id = useSelector((state) => state.quick_signup.business_id);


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
    console.log(values)
    

    addKeyContactApi({...values, business_id})
    .then((data)=>{
      console.log(data)
      if(data.status === "success"){
        setKeyContact((prev) => [...prev, data?.data?.keyContact]);
        dispatch(addKeyContact(values))
        toast.success("Key contact added successfully!")
        reset();
      }else[
        toast.error(data.message)
      ]
    })
    .catch((error)=>{
      toast.error(error.message)
      console.log(error.message)
    })
    
    // dispatch(addKeyContact(values))
    onClose(true)
  } 

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Create New Key Contact
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={handleSubmit(submit)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"name"}
                placeholder={"Write full name"}
                form={form}
                label={"Name"}
                type="text"
              />
              <FormInput
                name={"phone"}
                placeholder={"Enter phone number"}
                form={form}
                label={"Phone"}
                type="text"
              />
              <FormInput
                name={"mobile"}
                placeholder={"Enter mobile number"}
                form={form}
                label={"Mobile"}
                type="text"
              />

              <FormInput
                name={"email"}
                placeholder={"Enter email address"}
                form={form}
                label={"Email"}
                type="email"
              />

              <Button className="bg-cyellow w-full text-cblack">Confirm</Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}



export default KeyContactDialog;