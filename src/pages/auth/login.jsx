import { useEffect, useState} from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { logo } from "@/assets";
import { z } from "zod";
import FormInput from "@/components/common/form-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { signInUser } from "@/redux/slice/auth-slice";
import { useSelector } from "react-redux";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

function Login() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  useEffect(() => {
    if (isAuthenticated) {
      // If authenticated, redirect to the quick signup page
      window.location.href = "/back-office/dashboard";
    }
  }, [isAuthenticated]);

  const onSubmit = (data) => {
    setLoading(true);
    // Dispatch the signInUser action with the form data
    dispatch(signInUser(data))
      .unwrap()
      .then((res) => {
        setLoading(false);
        // Check if the response indicates success
        if (res.status === "success") {
          toast.success("Login successful");
          window.location.href = "/back-office/dashboard";
        } else {
          toast.error(res.message || "Login failed");
        }
      })
      .catch((error) => {
        toast.error(error.message || "An error occurred during login");
        setLoading(false);
      });
  };

  return (
    <div className="dark:bg-black h-screen w-screen flex justify-center items-center">
      <Card className="dark:bg-inherit max-w-screen-sm w-full">
        <CardHeader>
          <div className="flex flex-col gap-3 items-center justify-center">
            <img className="w-52" src={logo} alt="logo" />
            <div className="text-center space-y-3">
              <CardDescription>Welcome Back</CardDescription>
              <CardTitle className=" ">Login your account !</CardTitle>
              <CardDescription>
                Please enter your credentials below to continue
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="max-w-[500px] w-full mx-auto">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              <FormInput
                name="email"
                style="bg-cblack1"
                placeholder={"email"}
                form={form}
                type="email"
                label={"Email"}
              />
              <FormInput
                name="password"
                style="bg-cblack1"
                placeholder={"Password"}
                form={form}
                type="password"
                label={"Password"}
              />
              <Button isLoading={loading} className=" w-full my-6">Log in</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
