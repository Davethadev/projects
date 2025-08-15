import { useState } from "react";
import { useForm, FieldValues } from "react-hook-form";
import { Link } from "react-router-dom";
import { IconUserCircle, IconBell, IconLogout } from "@tabler/icons-react";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";

import { UserInfo } from "@/components/UserInfo";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { ArrowLeft } from "lucide-react";

const UpdatePassword = () => {
  const authHeader = useAuthHeader();
  const [isShowOldPassword, setIsShowOldPassword] = useState(false);
  const [isShowNewPassword, setIsShowNewPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);

  const formSchema = z
    .object({
      old_password: z.string(),
      new_password: z.string(),
      new_password_confirmation: z.string(),
    })
    .refine((data) => data.new_password === data.new_password_confirmation, {
      message: "Passwords do not match",
      path: ["new_password_confirmation"],
    });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      old_password: "",
      new_password: "",
      new_password_confirmation: "",
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch("/profile/change-password", data, {
        headers,
      });
      if (response?.data?.status) {
        toast.success("Password updated successfully");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="md:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              Profile
            </h2>
          </div>
          <UserInfo />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 w-full">
          <aside className="w-auto h-screen bg-white px-2 md:px-0 pt-6 hidden md:block">
            <div className="grid grid-cols-1 gap-5 w-auto md:w-[80%]">
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-auto md:w-full hover:cursor-pointer`}
              >
                <IconUserCircle />
                <span className="inter-bold text-black text-sm hidden md:block">
                  My Profile
                </span>
              </div>
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-full hover:cursor-pointer`}
              >
                <IconBell />
                <span className="inter-bold text-black text-sm hidden md:block">
                  Notification
                </span>
              </div>
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-full hover:cursor-pointer`}
              >
                <div className="w-6 h-6">
                  <img className="w-full h-full" src="./security.svg" alt="" />
                </div>
                <span className="inter-bold text-black text-sm hidden md:block">
                  Security
                </span>
              </div>
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-full hover:cursor-pointer`}
              >
                <div className="h-6 w-6">
                  <img
                    className="w-full h-full"
                    src="./person-support.svg"
                    alt=""
                  />
                </div>
                <span className="inter-bold text-black text-sm hidden md:block">
                  Support
                </span>
              </div>
              <Link to={"/login"}>
                <div className="flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-full hover:cursor-pointer">
                  <IconLogout />
                  <span className="inter-bold text-black text-sm hidden md:block">
                    Log Out
                  </span>
                </div>
              </Link>
            </div>
          </aside>
          <div className="h-screen w-full bg-white pt-6">
            <form onSubmit={handleSubmit(onSubmit)}>
              <h2 className="inter-normal text-base text-black py-6">
                Manage Password
              </h2>
              <div className="space-y-8 w-full">
                <div className="space-y-1 w-full md:w-3/4 relative">
                  <label
                    htmlFor="old-password"
                    className="inter-normal text-black text-sm uppercase block"
                  >
                    Old Password
                  </label>
                  <input
                    type={`${isShowOldPassword ? "text" : "password"}`}
                    placeholder=""
                    {...register("old_password", {
                      required: true,
                      min: 6,
                      maxLength: 50,
                    })}
                    id="old-password"
                    className="w-full block bg-[#EAF2ED] h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-2 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  <span className="absolute right-4 top-8 hover:cursor-pointer">
                    {isShowOldPassword ? (
                      <IconEye
                        onClick={() => setIsShowOldPassword(!isShowOldPassword)}
                        size={18}
                      />
                    ) : (
                      <IconEyeOff
                        onClick={() => setIsShowOldPassword(!isShowOldPassword)}
                        size={18}
                      />
                    )}
                  </span>
                  {errors.old_password && (
                    <span className="text-sm text-red-500">
                      {errors.old_password.message}
                    </span>
                  )}
                </div>
                <div className="space-y-1 w-full md:w-3/4 relative">
                  <label
                    htmlFor="new-password"
                    className="inter-normal text-black text-sm uppercase block"
                  >
                    New Password
                  </label>
                  <input
                    type={`${isShowNewPassword ? "text" : "password"}`}
                    placeholder=""
                    {...register("new_password", {
                      required: true,
                      min: 6,
                      maxLength: 50,
                    })}
                    id="new-password"
                    className="block bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-2 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  <span className="absolute right-4 top-8 hover:cursor-pointer">
                    {isShowNewPassword ? (
                      <IconEye
                        onClick={() => setIsShowNewPassword(!isShowNewPassword)}
                        size={18}
                      />
                    ) : (
                      <IconEyeOff
                        onClick={() => setIsShowNewPassword(!isShowNewPassword)}
                        size={18}
                      />
                    )}
                  </span>
                  {errors.new_password && (
                    <span className="text-sm text-red-500">
                      {errors.new_password.message}
                    </span>
                  )}
                </div>
                <div className="space-y-1 w-full md:w-3/4 relative">
                  <label
                    htmlFor="confirm-password"
                    className="inter-normal text-black text-sm uppercase block"
                  >
                    Confirm Password
                  </label>
                  <input
                    type={`${isShowConfirmPassword ? "text" : "password"}`}
                    placeholder=""
                    {...register("new_password_confirmation", {
                      required: true,
                      min: 6,
                      maxLength: 50,
                    })}
                    id="confirm-password"
                    className="block bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-2 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  <span className="absolute right-4 top-8 hover:cursor-pointer">
                    {isShowConfirmPassword ? (
                      <IconEye
                        onClick={() =>
                          setIsShowConfirmPassword(!isShowConfirmPassword)
                        }
                        size={18}
                      />
                    ) : (
                      <IconEyeOff
                        onClick={() =>
                          setIsShowConfirmPassword(!isShowConfirmPassword)
                        }
                        size={18}
                      />
                    )}
                  </span>
                  {errors.new_password_confirmation && (
                    <span className="text-sm text-red-500">
                      {errors.new_password_confirmation.message}
                    </span>
                  )}
                </div>
                <button className="w-44 h-10 px-4 py-1 mx-auto text-sm text-center bg-[#2D7F48] rounded text-white inter-bold mt-4">
                  {isSubmitting ? (
                    <div className="flex justify-center">
                      <img src="./spinner1-small.svg" alt="" />
                    </div>
                  ) : (
                    "Update Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default UpdatePassword;
