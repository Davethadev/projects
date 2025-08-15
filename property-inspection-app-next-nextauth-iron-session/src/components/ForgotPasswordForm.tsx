"use client";

import { useForm } from "react-hook-form";
import { ForgotPasswordFormField } from "./FormField";
import {
  ForgotPasswordFormData,
  ForgotPasswordFormSchema,
} from "../types/types";
import { zodResolver } from "@hookform/resolvers/zod";

import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import axios from "../../api/axios";
import Swal from "sweetalert2";

const ForgotPasswordForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    // setError,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(ForgotPasswordFormSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.post("/auth/forgot-password", data, {
        headers,
      });
      if (response?.data.status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "A password reset link has been sent to your email address",
        });
      }
      router.push("/login");
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response.data.errors?.email,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full md:w-[457px] mx-auto pb-6"
    >
      <div className="w-full pt-8 grid grid-cols-1 gap-8 bg-white">
        <div className="flex items-center gap-4">
          <Link href={"/login"}>
            <IconArrowLeft size={28} color="black" />
          </Link>
          <h1 className="text-3xl text-black inter-bold">Forgot Password</h1>
        </div>
        <p className="inter-normal text-black">
          Enter the email address associated with your account to reset your
          password
        </p>
        <div className="w-full">
          <ForgotPasswordFormField
            type="text"
            placeholder="Email Address"
            name="email"
            register={register}
            error={errors.email}
          />
        </div>
        <button
          type="submit"
          className="w-full h-[45px] mx-auto bg-[#2D7F48] rounded text-white inter-bold t block"
        >
          {isSubmitting ? (
            <div className="flex justify-center">
              <Image src={"/spinner.svg"} alt="" width={22} height={22} />
            </div>
          ) : (
            "Submit"
          )}
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
