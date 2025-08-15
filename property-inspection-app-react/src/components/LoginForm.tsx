import { useForm } from "react-hook-form";
import { LoginFormField } from "./FormField";
import { LoginFormData, UserLoginSchema } from "@/types/types";
import { zodResolver } from "@hookform/resolvers/zod";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { useState } from "react";

import axios from "@/api/axios";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import Swal from "sweetalert2";

const LoginForm = () => {
  const signIn = useSignIn();
  const navigate = useNavigate();
  const [isShowPassword, setIsShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(UserLoginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.post("/login", data, { headers });
      if (response?.data?.status) {
        signIn({
          auth: {
            token: response?.data?.data?.token,
            type: response?.data?.data?.token_type,
          },
          userState: {
            name: response?.data?.data?.user?.name,
            first_name: response?.data?.data?.user?.first_name,
            last_name: response?.data?.data?.user?.last_name,
            role: response?.data?.data?.user?.role,
            email: response?.data?.data?.user?.email,
            phone_number: response?.data?.data?.user?.phone_number,
            home_address: response?.data?.data?.user?.home_address,
            uid: response?.data?.data?.user?.id,
          },
        });
      }
      navigate(
        `${
          response?.data?.data?.user?.role === 4
            ? "/dashboard/admin"
            : response?.data?.data?.user?.role === 3
            ? "/dashboard"
            : "/home"
        }`
      );
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response.data.message,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full md:w-[457px] mx-auto pb-6 pt-20"
    >
      <h1 className="text-3xl text-black inter-bold py-4">Welcome</h1>
      <p className="inter-normal text-black">
        Welcome to Inspector Pro. Maintaining Value. Please sign in with your
        right information.
      </p>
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
          to={"/forgotpassword"}
        >
          Forgot password?
        </Link>
        <button
          type="submit"
          className="w-full h-[45px] mx-auto bg-[#2D7F48] rounded text-white inter-bold mt-8 block"
        >
          {isSubmitting ? (
            <div className="flex justify-center">
              <img src="./spinner1-small.svg" alt="" />
            </div>
          ) : (
            "Sign In"
          )}
        </button>
        <p className="text-sm text-black pt-2 flex gap-1 inter-normal">
          Don’t have an account?
          <Link className="text-red-500" to={"/signup"}>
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
