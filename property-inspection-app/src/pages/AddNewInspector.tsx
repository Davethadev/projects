import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FieldValues, useForm } from "react-hook-form";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { IconEye, IconEyeOff, IconUpload } from "@tabler/icons-react";

import { Form } from "@/components/ui/form";

import toast from "react-hot-toast";
import axios from "../api/axios";
import Swal from "sweetalert2";
// import { FormControl, FormField, FormItem } from "@/components/ui/form";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  account_number: string;
  email: string;
  password: string;
  password_confirmation: string;
  cost_per_inspection: string;
  certificate: string;
};

const AddNewInspector = () => {
  const form = useForm();
  const navigate = useNavigate();
  const authHeader = useAuthHeader();
  const [file, setFile] = useState<File | undefined>();
  const [isShowNewPassword, setIsShowNewPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [preview, setPreview] = useState<string | ArrayBuffer | null>(null);
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    account_number: "",
    email: "",
    password: "",
    password_confirmation: "",
    cost_per_inspection: "",
    certificate: "",
  });
  const [accountNumber, setAccountNumber] = useState("");
  const [accountNumberValid, setAccountNumberValid] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);
  const [costPerInspection, setCostPerInspection] = useState("");
  const [costPerInspectionValid, setCostPerInspectionValid] = useState(true);

  const handleOnChange = (e: React.FormEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement & {
      files: FileList;
    };
    setFile(target.files[0]);
    const file = new FileReader();
    file.onload = function () {
      setPreview(file.result);
    };
    if (typeof preview === "undefined") return;
    file.readAsDataURL(target.files[0]);
  };

  const handleFirstNameChange = () => {
    setErrors({ ...errors, first_name: "" });
  };

  const handleLastNameChange = () => {
    setErrors({ ...errors, last_name: "" });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setPhoneNumber(value);
      setPhoneNumberValid(true);
    } else {
      setPhoneNumber("");
      setPhoneNumberValid(false);
    }
    setErrors({ ...errors, phone_number: "" });
  };

  const handleAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setAccountNumber(value);
      setAccountNumberValid(true);
    } else {
      setAccountNumber("");
      setAccountNumberValid(false);
    }
    setErrors({ ...errors, account_number: "" });
  };

  const handleCostPerInspectionChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      target: { value },
    } = e;
    const newCost = value.replace(/,/g, "");
    if (!isNaN(newCost as unknown as number)) {
      const formattedCost = Number(newCost).toLocaleString("en-US");
      setCostPerInspectionValid(true);
      setCostPerInspection(formattedCost);
    } else {
      setCostPerInspection("");
      setCostPerInspectionValid(false);
    }
    setErrors({ ...errors, cost_per_inspection: "" });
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

  const onSubmit = async (data: FieldValues) => {
    if (typeof file === "undefined") return;
    const parsedCost = costPerInspection.replace(/,/g, "");

    try {
      const formData = new FormData();
      formData.append("first_name", data.first_name);
      formData.append("last_name", data.last_name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("password_confirmation", data.password_confirmation);
      formData.append("phone_number", `+234${phoneNumber}`);
      formData.append("cost_per_inspection", parsedCost);
      formData.append("certificate", file);

      const headers = {
        Authorization: authHeader,
        "Content-Type": "multipart/form-data",
      };
      const response = await axios.post("/admin/add-inspector", formData, {
        headers,
      });
      if (response?.data?.status) {
        Swal.fire({
          title: "Inspector added successfully!",
          text: "You have successfully added a New Inspector",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Go to Inspectors",
        }).then((result) => {
          if (result.isConfirmed) {
           navigate("/inspectors");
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
      } else if (error.response.data.errors?.cost_per_inspection) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.password) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.password_confirmation) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.certificate) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  return (
    <section className="relative">
      <div className="space-y-1 pb-4">
        <p className="inter-normal text-sm text-[#3E3F3E]">Add New Inspector</p>
        <span className="block h-[1px] w-full bg-[#C3C3C3]"></span>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 w-full md:w-3/4 mx-auto gap-5 md:gap-12 pt-4 md:pt-20">
            <div>
              <input
                type="text"
                placeholder="First Name"
                {...form.register("first_name", {
                  required: true,
                  min: 2,
                  maxLength: 50,
                })}
                onChange={handleFirstNameChange}
                className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              />
              {errors.first_name && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.first_name}
                </span>
              )}
            </div>
            <div>
              <input
                type="text"
                placeholder="Last Name"
                {...form.register("last_name", {
                  required: true,
                  min: 2,
                  maxLength: 50,
                })}
                onChange={handleLastNameChange}
                className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              />
              {errors.last_name && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.last_name}
                </span>
              )}
            </div>

            {/* <FormField
                control={form.control}
                name="sex"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm placeholder:text-black focus:outline-none">
                          <SelectValue placeholder="Female/Male" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              /> */}
            {/* <input
                type="text"
                placeholder="Location"
                {...form.register("home_address", {})}
                className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              /> */}
            <div>
              <div className="relative">
                <input
                  type="tel"
                  name="phone_number"
                  placeholder="Phone number"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-14 placeholder:text-black focus:outline-none"
                />
                <span className="inter-normal text-sm text-black absolute top-[15px] left-4 block">
                  +234
                </span>
              </div>
              {errors.phone_number && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.phone_number}
                </span>
              )}
              {phoneNumberValid ? null : (
                <p className="inter-normal text-sm text-red-500 block pt-1">
                  Please enter a valid phone number
                </p>
              )}
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                {...form.register("email", {})}
                onChange={handleEmailChange}
                className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              />
              {errors.email && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.email}
                </span>
              )}
            </div>
            <div>
              <div className="relative">
                <input
                  type="tel"
                  name="account_number"
                  placeholder="Account number"
                  value={accountNumber}
                  onChange={handleAccountChange}
                  className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
                />
              </div>
              {errors.account_number && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.account_number}
                </span>
              )}
              {accountNumberValid ? null : (
                <p className="inter-normal text-sm text-red-500 block pt-1">
                  Please enter a valid account number
                </p>
              )}
            </div>
            <div>
              <div className="relative">
                <input
                  type="text"
                  name="cost_per_inspection"
                  placeholder="Cost Per Inspection"
                  value={costPerInspection}
                  onChange={handleCostPerInspectionChange}
                  className="bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-8 placeholder:text-black focus:outline-none"
                />
                <span className="absolute top-[15px] left-4 z-20 text-black text-sm inter-normal">
                  ₦
                </span>
              </div>
              {errors.cost_per_inspection && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.cost_per_inspection}
                </span>
              )}
              {costPerInspectionValid ? null : (
                <p className="inter-normal text-sm text-red-500 block pt-1">
                  Please enter a valid amount
                </p>
              )}
            </div>
            <div className="relative">
              <input
                type={`${isShowNewPassword ? "text" : "password"}`}
                placeholder="Password"
                {...form.register("password", {
                  required: true,
                  min: 6,
                  maxLength: 50,
                })}
                onChange={handlePasswordChange}
                id="new-password"
                className="block bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              />
              <span className="absolute right-4 top-4 hover:cursor-pointer">
                {isShowNewPassword ? (
                  <IconEye
                    onClick={() => setIsShowNewPassword(!isShowNewPassword)}
                    size={18}
                    color="black"
                  />
                ) : (
                  <IconEyeOff
                    onClick={() => setIsShowNewPassword(!isShowNewPassword)}
                    size={18}
                    color="black"
                  />
                )}
              </span>
              {errors.password && (
                <span className="text-sm text-red-500">{errors.password}</span>
              )}
            </div>
            <div className="relative">
              <input
                type={`${isShowConfirmPassword ? "text" : "password"}`}
                placeholder="Confirm Password"
                {...form.register("password_confirmation", {
                  required: true,
                  min: 6,
                  maxLength: 50,
                })}
                onChange={handlePasswordConfirmationChange}
                id="confirm-password"
                className="block bg-[#EAF2ED] w-full h-[48px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black focus:outline-none"
              />
              <span className="absolute right-4 top-4 hover:cursor-pointer">
                {isShowConfirmPassword ? (
                  <IconEye
                    onClick={() =>
                      setIsShowConfirmPassword(!isShowConfirmPassword)
                    }
                    size={18}
                    color="black"
                  />
                ) : (
                  <IconEyeOff
                    onClick={() =>
                      setIsShowConfirmPassword(!isShowConfirmPassword)
                    }
                    size={18}
                    color="black"
                  />
                )}
              </span>
              {errors.password_confirmation && (
                <span className="text-sm text-red-500">
                  {errors.password_confirmation}
                </span>
              )}
            </div>

            <div>
              <div className="relative pt-10 md:pt-0">
                {file ? (
                  <p className="inter-bold text-sm text-black absolute left-0 bottom-12">
                    {file?.name}
                  </p>
                ) : (
                  <h2 className="inter-bold text-sm text-black absolute left-0 bottom-12">
                    Upload documents, Professional certificate
                  </h2>
                )}
                <div className="bg-[#EAF2ED] w-full h-[48px] rounded grid grid-cols-1 place-content-center place-items-center border-[1px] border-[#C3C3C3] border-dashed">
                  <label
                    htmlFor="image-upload"
                    className="inter-bold text-black text-sm text-center w-full h-full flex items-center justify-center gap-2"
                  >
                    <IconUpload size={18} />
                    Upload
                  </label>
                  <input
                    type="file"
                    name="file"
                    id="image-upload"
                    accept="image/png, image/gif, image/jpeg, image/jpg, image/svg"
                    className="hidden w-full"
                    onChange={handleOnChange}
                  />
                </div>
              </div>
              {errors.certificate && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.certificate}
                </span>
              )}
            </div>
          </div>
          <button className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-20 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center">
            {form.formState.isSubmitting ? (
              <div className="flex justify-center">
                <img src="/spinner.svg" alt="" />
              </div>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </Form>
    </section>
  );
};

export default AddNewInspector;
