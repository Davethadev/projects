import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormData, UserSchema } from "@/types/types";
import { RegisterFormField, FormTextareaField } from "../components/FormField";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

import { useNavigate } from "react-router-dom";


import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import axios from "@/api/axios";
import Swal from "sweetalert2";
import toast, { Toaster } from "react-hot-toast";

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  home_address: string;
  role: string;
  password: string;
  password_confirmation: string;
};

function RegisterForm() {
  const navigate = useNavigate();
  const form = useForm<FormData>({
    resolver: zodResolver(UserSchema),
  });

  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    home_address: "",
    role: "",
    password: "",
    password_confirmation: "",
  });

  const handleFirstNameChange = () => {
    setErrors({ ...errors, first_name: "" });
  };

  const handleLastNameChange = () => {
    setErrors({ ...errors, last_name: "" });
  };

  const handlePhoneChange = () => {
    setErrors({ ...errors, phone_number: "" });
  };

  const handleAddressChange = () => {
    setErrors({ ...errors, home_address: "" });
  };

  const handleEmailChange = () => {
    setErrors({ ...errors, email: "" });
  };

  const handlePasswordChange = () => {
    setErrors({ ...errors, password: "" });
  };

  const handlePasswordConfirmationChange = () => {
    setErrors({ ...errors, password_confirmation: "" });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        "/register",
        { ...data, phone_number: `+234${data.phone_number}` },
        { headers }
      );
      if (response?.data?.status) {
        Swal.fire({
          title: "Registration Successfull!",
          text: "You have successfully registered",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Proceed to Login",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/login");
          }
        });
      }
    } catch (error: any) {
      if (error.response.data.errors?.first_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.last_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.email) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.phone_number) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.home_address) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.role) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.password) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.password_confirmation) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full pb-6">
          <h1 className="text-3xl text-black inter-bold py-4">Welcome</h1>
          <p className="inter-normal text-black">
            Get your property inspected by professionals in the field. Register
            with the right information
          </p>
          <div className="w-full grid md:grid-cols-2 grid-cols-1 pt-8">
            <div className="w-full md:w-1/2 grid grid-cols-1 gap-4">
              <div>
                <div className="w-full md:w-[457px]">
                  <RegisterFormField
                    type="text"
                    placeholder="First Name"
                    name="first_name"
                    register={form.register}
                    error={form.formState.errors.first_name}
                    onChange={handleFirstNameChange}
                  />
                </div>
                {errors.first_name && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.first_name}
                  </span>
                )}
              </div>

              <div>
                <div className="w-full md:w-[457px]">
                  <RegisterFormField
                    type="text"
                    placeholder="Last Name"
                    name="last_name"
                    register={form.register}
                    error={form.formState.errors.last_name}
                    onChange={handleLastNameChange}
                  />
                </div>
                {errors.last_name && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.last_name}
                  </span>
                )}
              </div>

              <div>
                <div className="w-full md:w-[457px]">
                  <RegisterFormField
                    type="email"
                    placeholder="Email"
                    name="email"
                    register={form.register}
                    error={form.formState.errors.email}
                    onChange={handleEmailChange}
                  />
                </div>
                {errors.email && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                <div className="w-full md:w-[457px] relative">
                  <RegisterFormField
                    type="text"
                    placeholder="Phone Number"
                    name="phone_number"
                    register={form.register}
                    error={form.formState.errors.phone_number}
                    otherStyles="indent-14"
                    onChange={handlePhoneChange}
                  />
                  <span className="inter-normal text-sm text-black absolute top-4 left-4 block">
                    +234
                  </span>
                </div>
                {errors.phone_number && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.phone_number}
                  </span>
                )}
              </div>

              <div>
                <FormTextareaField
                  type="text"
                  placeholder="Home Address"
                  name="home_address"
                  register={form.register}
                  error={form.formState.errors.home_address}
                  onChange={handleAddressChange}
                />
                {errors.home_address && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.home_address}
                  </span>
                )}
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-1 gap-4 mt-4 md:mt-0 h-fit">
              <div>
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[457px] h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold focus:outline-none">
                            <SelectValue placeholder="Role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1">Landlord</SelectItem>
                          <SelectItem value="2">Property Manager</SelectItem>
                          {/* <SelectItem value="3">Property Inspector</SelectItem> */}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {errors.role && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.role}
                  </span>
                )}
              </div>
              <div>
                <div className="relative w-full md:w-[457px]">
                  <RegisterFormField
                    type={`${isShowPassword ? "text" : "password"}`}
                    placeholder="Password"
                    name="password"
                    register={form.register}
                    error={form.formState.errors.password}
                    onChange={handlePasswordChange}
                  />
                  <span className="absolute right-4 top-4 hover:cursor-pointer">
                    {isShowPassword ? (
                      <IconEye
                        onClick={() => setIsShowPassword(!isShowPassword)}
                        size={18}
                      />
                    ) : (
                      <IconEyeOff
                        onClick={() => setIsShowPassword(!isShowPassword)}
                        size={18}
                      />
                    )}
                  </span>
                </div>
                {errors.password && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.password}
                  </span>
                )}
              </div>

              <div>
                <div className="relative w-full md:w-[457px]">
                  <RegisterFormField
                    type={`${isShowConfirmPassword ? "text" : "password"}`}
                    placeholder="Confirm Password"
                    name="password_confirmation"
                    register={form.register}
                    error={form.formState.errors.password_confirmation}
                    onChange={handlePasswordConfirmationChange}
                  />

                  <span className="absolute right-4 top-4 hover:cursor-pointer">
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
                </div>
                {errors.password_confirmation && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.password_confirmation}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full md:w-[457px] h-[45px] mx-auto bg-[#2D7F48] rounded text-white inter-bold mt-8 block"
          >
            {form.formState.isSubmitting ? (
              <div className="flex justify-center">
                <img src="./spinner1-small.svg" alt="" />
              </div>
            ) : (
              "Register"
            )}
          </button>
        </form>
      </Form>
    </>
  );
}

export default RegisterForm;
