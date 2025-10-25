import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { addDecisionMaker } from "@/redux/slice/quick-signup-slice";
import { addDecisionMakerApi } from "@/api/quick-signup";

export function DecisionMakerDialog({ isOpen, onClose, setDecisionMaker }) {

    const business_id = useSelector((state) => state.quick_signup.business_id); 

const decisionMakerSchema = z.object({
  name: z.string().min(1, "Required"),
  email:z.string().email("Invalid email address"),
  phone: z.string().min(1, "Required"),
  mobile: z.string().min(1, "Required"),
  date_of_birth: z
    .coerce.date({
      required_error: " date is required.",
      invalid_type_error: "That's not a valid date!",
    })
    .transform((date) => {
      // The 'date' argument here is a validated JavaScript Date object.
      const year = date.getFullYear();
      // getMonth() is 0-indexed (0-11), so we must add 1.
      // padStart ensures the month is always 2 digits (e.g., "06").
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      
      // Return the formatted string
      return `${year}-${month}-${day}`;
    }),
  address: z.string().min(1, "Required"),
});

  const form = useForm({
    resolver: zodResolver(decisionMakerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      mobile: "",
      date_of_birth: "",
      address: ""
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
    addDecisionMakerApi({...values, business_id})
    .then((data)=>{
      // console.log(data)
      if(data.status === "success"){
        dispatch(addDecisionMaker(values))
        setDecisionMaker((prev) => [...prev, data?.data?.decisionMaker]);
        reset();
      }
    })
    .catch((error)=>{
      console.log(error)
    })
    
    // dispatch(addKeyContact(values))
    onClose(true)
  } 
  

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Create Decision Maker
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

              <FormInput
                name={"date_of_birth"}
                placeholder={"Enter date of birth"}
                form={form}
                label={"Date of Birth"}
                type="date"
              />

              <FormInput
                name={"address"}
                placeholder={"Enter address"}
                form={form}
                label={"Address"}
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



export default DecisionMakerDialog;