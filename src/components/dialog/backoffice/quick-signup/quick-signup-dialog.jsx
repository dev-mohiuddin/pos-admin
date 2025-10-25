import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/form-input";
import { Input } from "@/components/ui/input";
import { Form } from "@/components/ui/form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { addHotLeadFollowUp } from "@/api/quick-signup";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { addLeadFollowUp } from "@/api/lead";

export function CreateNewFollowNotesDialog({ isOpen, onClose, set }) {
const clientId = useSelector((state) => state.quick_signup.client_detail_id); 
  const leadId = useSelector((state) => state.lead.lead_id);

  const followUpSchema = z.object({
    follow_up_date: z
    .coerce.date({
      required_error: "Follow-up date is required.",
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
    follow_up_time: z.preprocess(
      (arg) => {
        // Check if the input is a string in HH:MM format
        if (typeof arg === "string" && /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(arg)) {
          // If it is, append ":00" to format it as HH:MM:SS
          return `${arg}:00`;
        }
        // For all other cases (already correct, empty, null, etc.), return it as is
        return arg;
      },
      // The preprocessed value is then passed to this validation
      z.string().regex(
          /^([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/,
          // Update the error message to be more helpful
          { message: "Invalid time. Please use HH:MM or HH:MM:SS format." }
      )
    ),
    communication_type: z.string().min(1, "Communication type is required"),
    notes: z.string().min(1, "Notes are required"),
  });



  const form = useForm({
    resolver: zodResolver(followUpSchema),
    defaultValues: {
      follow_up_date: "",
      follow_up_time: "",
      communication_type: "",
      notes: "",
    },
  });

  const {
    formState: { isDirty, errors },
    handleSubmit,
    reset,
  } = form;
  const location = useLocation();  





  const addFollowUp = (data) => {
    if("/back-office/quick-signup" === location.pathname) {
      addHotLeadFollowUp({client_details_id: clientId, stage: "quick_sign_up", status: "pending", ...data})
        .then((response) => {

          if(response?.status === "success") {
            set((prev) => [...prev, response?.data?.followUp]);
            toast.success("Follow up created successfully!");
            reset();
            onClose();
          }
        })
        .catch((error) => {
          console.error(error, "error");
        });
      
    }else{
      
      addLeadFollowUp({lead_id: leadId, status: "pending", ...data})
        .then((response) => {
          if(response?.status === "success") {
            set((prev) => [...prev, response?.data?.leadFollowUp]);
            toast.success("Follow up created successfully!");
            reset();
            onClose();
          }
        })
        .catch((error) => {
          console.error(error, "error");
        });
    }

  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Creating New Follow Up & Notes
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(addFollowUp)}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"follow_up_date"}
                placeholder={"Select Date"}
                form={form}
                style="bg-cgray3"
                label={"Date"}
                type="date"
              />

              <div className={`flex space-y-2 flex-col`}>
                <Label>Time</Label>
                <Input
                  name="follow_up_time"
                  placeholder="Select Time"
                  className={"!h-10 "}
                  // form={form}
                  {...form.register("follow_up_time")}
                  label={"Time"}
                  type="time"
                />
              </div>
              <FormInput
                name="communication_type"
                placeholder={"Communication type"}
                style="w-full"
                form={form}
                type="select"
                selectOption={[
                  { label: "No Call", value: "no_call" },
                  { label: "Call", value: "call" },
                  { label: "Email", value: "email" },
                  { label: "Meet", value: "meet" },
                  { label: "Call and Meet", value: "call_and_meet" },
                  { label: "Other", value: "other" },
                ]}
                label={"Contact Preference"}
                // required={true}
              />
              <FormInput
                name={"notes"}
                style="bg-cblack7 h-24"
                placeholder={"Write notes here..."}
                form={form}
                label={"Notes"}
                type="textarea"
              />

              <Button className="bg-cyellow w-full text-cblack">Confirm</Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const followUpSchema = z.object({
  emploayId: z.string().min(1, "Emploay name is required"),
  transport: z.string().min(1, "Required"),
  medical: z.string().min(1, "Required"),
  bonus: z.string().min(1, "Required"),
  mobileAllowance: z.string().min(1, "Required"),
});


export function SendDemoDialog({ isOpen, onClose }) {
  const form = useForm({
    resolver: zodResolver(followUpSchema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const addSalary = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Send Software Demo
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Email Address"}
                form={form}
                label={"Email Address"}
                type="text"
              />
              <Button className="bg-cgreen1 w-full mt-3 hover:bg-cgreen1/90 cursor-pointer">
                Confirm
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SendAsPDFDialog({ isOpen, onClose }) {
  const form = useForm({
    resolver: zodResolver(followUpSchema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const addSalary = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Send PDF
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Email Address"}
                form={form}
                label={"Email Address"}
                type="text"
              />

              <Button className="bg-cgreen1 w-full mt-3 hover:bg-cgreen1/90 cursor-pointer">
                Confirm
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function PayNowDialog({ isOpen, onClose }) {
  const form = useForm({
    resolver: zodResolver(followUpSchema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const addSalary = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            Send PDF
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Email Address"}
                form={form}
                label={"Email Address"}
                type="text"
              />
              <div>
                <Label className="text-sm">Select a payment link</Label>
                <div className="flex w-full gap-5 mt-2">
                  <FormInput
                    name={"paymentLink"}
                    form={form}
                    label={"Zorpix"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.zorpix.io/84hdk
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"glintar"}
                    form={form}
                    label={"Glintar"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.glintar.com/32hgf
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"nexolo"}
                    form={form}
                    label={"Nexolo"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.nexolo.org/56jkl
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"quorvex"}
                    form={form}
                    label={"Quorvex"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.quorvex.net/79mnp
                  </div>
                </div>
              </div>

              <Button className="bg-cgreen1 w-full mt-3 hover:bg-cgreen1/90 cursor-pointer">
                Confirm
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}


export function RecommendedLink({ isOpen, onClose }) {
  const form = useForm({
    resolver: zodResolver(followUpSchema),
    defaultValues: {
      emploayId: "",
      transport: "",
      medical: "",
      mobileAllowance: "",
      bonus: "",
    },
  });

  const addSalary = (data) => {
    console.log(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
          Recommended Link
          </DialogTitle>
          <Separator className="mt-4" />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit()}
              className="flex flex-col gap-5 mt-5"
            >
              <FormInput
                name={"emploayId"}
                placeholder={"Email Address"}
                form={form}
                label={"Email Address"}
                type="text"
              />
              <div>
                <div className="flex w-full gap-5 mt-2">
                  <FormInput
                    name={"paymentLink"}
                    form={form}
                    label={"Zorpix"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.zorpix.io/84hdk
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"glintar"}
                    form={form}
                    label={"Glintar"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.glintar.com/32hgf
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"nexolo"}
                    form={form}
                    label={"Nexolo"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.nexolo.org/56jkl
                  </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                  <FormInput
                    name={"quorvex"}
                    form={form}
                    label={"Quorvex"}
                    type="checkbox"
                  />
                  <div className="bg-input w-full border h-10 px-4 rounded flex justify-center items-center">
                    https://www.quorvex.net/79mnp
                  </div>
                </div>
              </div>

              <Button className="bg-cgreen1 w-full mt-3 hover:bg-cgreen1/90 cursor-pointer">
                Confirm
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
