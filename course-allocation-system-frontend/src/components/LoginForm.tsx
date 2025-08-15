import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import Swal from "sweetalert2";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { Link } from "react-router-dom";
import axios from "../../axios/axios";
import { useNavigate } from "react-router-dom";

const formSchema = z.object({
  username: z.string().min(1, {
    message: "Username is required",
  }),
  password: z.string().min(1, { message: "Password is required" }),
});

export function LoginForm() {
  const signIn = useSignIn();
  const navigate = useNavigate();
  // ...
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await axios.post("auth/login", {
        username: values.username,
        password: values.password,
      });
      if (
        signIn({
          auth: {
            token: response?.data?.token,
            type: "Bearer",
          },
          userState: {
            firstname: response?.data?.user?.firstname,
            lastname: response?.data?.user?.lastname,
            role: response?.data?.user?.role,
            email: response?.data?.user?.email,
            username: response?.data?.user?.username,
            uid: response?.data?.user?._id,
          },
        })
      ) {
        // Redirect or do-something
        navigate("/dashboard");
      } else {
        //Throw error
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Incorrect username/password",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2 w-full">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="raleway-bold text-base">Username</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className="focus:outline-none focus:border-none raleway-normal placeholder:raleway-normal text-sm"
                  placeholder="Enter username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="raleway-bold text-base">Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter password"
                  {...field}
                  className="focus:outline-none focus:border-none raleway-normal placeholder:raleway-normal text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center justify-between">
          <Link
            to={"/lecturer/register"}
            className="open-sans-normal text-sm flex items-center gap-1"
          >
            Are you a lecturer?
            <span className="text-[#026432]">Register here</span>
          </Link>
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="bg-[#026432] text-white raleway-bold w-24 mt-4 flex justify-center items-center"
          >
            {form.formState.isSubmitting ? (
              <div>
                <img src="../spinner.svg" alt="" />
              </div>
            ) : (
              "Sign in"
            )}
          </Button>
        </div>
        <h4 className="raleway-bold text-xl text-center py-4">OR</h4>
        <Link
          to={"/lecturers"}
          className="open-sans-normal text-sm flex items-center gap-1"
        >
          Already registered?
          <span className="text-[#026432]">
            Click here to view allocated courses
          </span>
        </Link>
      </form>
    </Form>
  );
}
