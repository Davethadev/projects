"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
// import { useRouter } from "next/navigation";
// import useSignIn from "react-auth-kit/hooks/useSignIn";
// import { signIn } from "next-auth/react";
// import { getSession } from "next-auth/react";
import { useAuth } from "@/hooks/useAuth";
import { LoginFormField } from "./FormField";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, UserLoginSchema } from "../types/types";

import { IconEye, IconEyeOff } from "@tabler/icons-react";

import Link from "next/link";
// import axios from "../../api/axios";
// import Swal from "sweetalert2";

const LoginForm = () => {
  // const signIn = useSignIn();
  // const router = useRouter();
  // const { data: session, status } = getSession();
  // const [isLoading, setIsLoading] = useState(true);
  const { login } = useAuth();
  const [isShowPassword, setIsShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(UserLoginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const { email, password } = data;
    try {
      await login(email, password);
    } catch (error) {
      console.error("Login failed:", error);
    }
    // const result = await signIn("credentials", {
    //   email,
    //   password,
    //   redirect: false,
    // });
    // console.log("Result: ", result);
    // if (result?.error) {
    //   // Handle error
    //   console.error(result.error);
    // }
    // console.log("Getting ready to refresh");
    // router.push("/home");
    // console.log("Refreshed");
    // Redirect to dashboard or home page
    // try {
    //   console.log("Getting ready to fetch");
    //   const response = await fetch("/api/user");
    //   console.log("Fetching");
    //   const userData = await response.json();
    //   console.log("Fetched user data", userData);
    //   // Implement conditional routing based on user role
    //   router.push(
    //     `${
    //       userData.role == "4"
    //         ? "/admin/dashboard"
    //         : userData.role == "3"
    //         ? "/dashboard"
    //         : "/home"
    //     }`
    //   );
    // } catch (error: any) {
    //   Swal.fire({
    //     icon: "error",
    //     title: "Oops...",
    //     text: error,
    //   });
    // }
    // try {
    //   const headers = {
    //     "Content-Type": "application/json",
    //   };
    //   const response = await axios.post("/login", data, { headers });
    //   if (response?.data?.status) {
    //     // signIn({
    //     //   auth: {
    //     //     token: response?.data?.data?.token,
    //     //     type: response?.data?.data?.token_type,
    //     //   },
    //     //   userState: {
    //     //     name: response?.data?.data?.user?.name,
    //     //     first_name: response?.data?.data?.user?.first_name,
    //     //     last_name: response?.data?.data?.user?.last_name,
    //     //     role: response?.data?.data?.user?.role,
    //     //     email: response?.data?.data?.user?.email,
    //     //     phone_number: response?.data?.data?.user?.phone_number,
    //     //     home_address: response?.data?.data?.user?.home_address,
    //     //     uid: response?.data?.data?.user?.id,
    //     //   },
    //     // });
    //     router.push(
    //       `${
    //         response?.data?.data?.user?.role === 4
    //           ? "/admin/dashboard"
    //           : response?.data?.data?.user?.role === 3
    //           ? "/dashboard"
    //           : "/home"
    //       }`
    //     );
    //   }
    // } catch (error: any) {
    //   Swal.fire({
    //     icon: "error",
    //     title: "Oops...",
    //     text: error.response.data.message,
    //   });
    // }
  };

  // useEffect(() => {
  //   if (status === "loading") {
  //     return; // Don't do anything while loading
  //   }
  //   setIsLoading(false);
  //   if (status === "authenticated") {
  //     if (session?.user?.role === 4) {
  //       router.push("/admin/dashboard");
  //     } else if (session?.user?.role === 3) {
  //       router.push("/dashboard");
  //     } else {
  //       router.push("/home");
  //     }
  //   }
  // }, [session, status, router]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full pt-8">
        <div className="w-full grid grid-cols-1">
          <LoginFormField
            type="text"
            placeholder="Email"
            name="email"
            register={register}
            error={errors.email}
          />
          <div className="relative mt-8">
            <LoginFormField
              type={`${isShowPassword ? "text" : "password"}`}
              placeholder="Password"
              name="password"
              register={register}
              error={errors.password}
            />
            <span className="absolute right-4 top-4 hover:cursor-pointer">
              {isShowPassword ? (
                <IconEye
                  onClick={() => setIsShowPassword(!isShowPassword)}
                  size={18}
                  color="black"
                />
              ) : (
                <IconEyeOff
                  onClick={() => setIsShowPassword(!isShowPassword)}
                  size={18}
                  color="black"
                />
              )}
            </span>
          </div>
        </div>
        <Link
          className="text-sm text-red-500 inter-normal block pt-2"
          href={"/forgotpassword"}
        >
          Forgot password?
        </Link>
        <button
          type="submit"
          className="w-full h-[45px] mx-auto bg-[#2D7F48] rounded text-white inter-bold mt-8 block"
        >
          {isSubmitting ? (
            <div className="flex justify-center">
              <img src={"/spinner.svg"} alt="" />
            </div>
          ) : (
            "Sign In"
          )}
        </button>
        <p className="text-sm text-black pt-2 flex gap-1 inter-normal">
          Don’t have an account?
          <Link className="text-red-500" href={"/signup"}>
            Register
          </Link>
        </p>
        {/* <p className="text-2xl text-black text-center py-12 inter-normal">Or</p>
        <button
          type="button"
          onClick={() => googleLogin()}
          className="w-full h-[45px] mx-auto bg-[#EAF2ED] rounded inter-bold flex justify-center items-center gap-6 text-black"
        >
          <span>
            <img src="./icon-google.svg" alt="" />
          </span>
          Sign In with Google
        </button> */}
      </div>
    </form>
  );
};

export default LoginForm;
