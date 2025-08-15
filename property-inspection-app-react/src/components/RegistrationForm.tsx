import { useEffect, useState } from "react";
import { IconEye, IconEyeOff, IconUpload } from "@tabler/icons-react";
import { Checkbox } from "@/components/ui/checkbox";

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
import { useForm } from "react-hook-form";
import PasswordChecklist from "react-password-checklist";
import { Link } from "react-router-dom";

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  home_address: string;
  role: string;
  business_name: string;
  password: string;
  password_confirmation: string;
};

const RegistrationForm = () => {
  const navigate = useNavigate();
  const form = useForm();
  const [newUserData, setNewUserData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    home_address: "",
    password: "",
    password_confirmation: "",
    role: "",
    business_name: "",
  });
  const [file, setFile] = useState<File | undefined>();
  const [preview, setPreview] = useState<string | ArrayBuffer | null>(null);
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isConfirmPasswordFocused, setIsConfirmPasswordFocused] =
    useState(false);
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    home_address: "",
    role: "",
    business_name: "",
    password: "",
    password_confirmation: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, first_name: value });
    setErrors({ ...errors, first_name: "" });
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, last_name: value });
    setErrors({ ...errors, last_name: "" });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setNewUserData({ ...newUserData, phone_number: value });
      setPhoneNumberValid(true);
    } else {
      setNewUserData({ ...newUserData, phone_number: "" });
      setPhoneNumberValid(false);
    }
    setErrors({ ...errors, phone_number: "" });
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, home_address: value });
    setErrors({ ...errors, home_address: "" });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, email: value });
    setErrors({ ...errors, email: "" });
  };

  const handleBusinessNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, business_name: value });
    setErrors({ ...errors, business_name: "" });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, password: value });
    setErrors({ ...errors, password: "" });
  };

  const handlePasswordConfirmationChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      target: { value },
    } = e;
    setNewUserData({ ...newUserData, password_confirmation: value });
    setErrors({ ...errors, password_confirmation: "" });
  };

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

  const handleCheckboxChange = () => {
    setIsCheckboxChecked(!isCheckboxChecked);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        "/register",
        { ...newUserData, phone_number: `+234${newUserData.phone_number}` },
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
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const validateForm = () => {
      const {
        first_name,
        last_name,
        phone_number,
        email,
        home_address,
        password,
        password_confirmation,
        role,
      } = newUserData;

      const isValid =
        first_name &&
        last_name &&
        phone_number &&
        email &&
        home_address &&
        password &&
        password_confirmation &&
        role &&
        phoneNumberValid &&
        isCheckboxChecked;
      setIsFormValid(isValid as boolean);
    };
    validateForm();
  }, [newUserData, phoneNumberValid, isCheckboxChecked]);

  return (
    <>
      <Toaster position="top-right" />
      <Form {...form}>
        <form className="w-full pb-6" onSubmit={(e) => onSubmit(e)}>
          <h1 className="text-3xl text-black inter-bold py-4">Welcome</h1>
          <p className="inter-normal text-black">
            Welcome to Inspector Pro. Maintaining Value. Please register with
            your right information.
          </p>
          <div className="w-full grid md:grid-cols-2 grid-cols-1 pt-8">
            <div className="w-full md:w-1/2 grid grid-cols-1 gap-4">
              <div className="w-full md:w-[457px]">
                <input
                  type="text"
                  placeholder="First Name"
                  name="first_name"
                  className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                  onChange={handleFirstNameChange}
                  value={newUserData.first_name}
                  required
                />
                {errors.first_name && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.first_name}
                  </span>
                )}
              </div>

              <div className="w-full md:w-[457px]">
                <input
                  type="text"
                  placeholder="Last Name"
                  name="last_name"
                  className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                  onChange={handleLastNameChange}
                  value={newUserData.last_name}
                  required
                />
                {errors.last_name && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.last_name}
                  </span>
                )}
              </div>
              <div className="w-full md:w-[457px]">
                <input
                  type="text"
                  placeholder="Email"
                  name="email"
                  className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                  onChange={handleEmailChange}
                  value={newUserData.email}
                  required
                />
                {errors.email && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.email}
                  </span>
                )}
              </div>
              <div>
                <div className="w-full md:w-[457px] relative">
                  <input
                    type="text"
                    placeholder="Phone Number"
                    name="phone_number"
                    className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-14`}
                    onChange={handlePhoneChange}
                    value={newUserData.phone_number}
                    required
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
                {phoneNumberValid ? null : (
                  <p className="inter-normal text-sm text-red-500 block pt-1">
                    Please enter a valid phone number
                  </p>
                )}
              </div>
              <div>
                <textarea
                  name="home_address"
                  placeholder="Home Address"
                  className="bg-[#EAF2ED] w-full md:w-[457px] h-[133px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none focus:border-none p-4"
                  value={newUserData.home_address}
                  onChange={handleAddressChange}
                  id=""
                ></textarea>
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
                        onValueChange={(value) => {
                          field.onChange(value);
                          setNewUserData({ ...newUserData, role: value });
                        }}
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
              <div className="w-full md:w-[457px]">
                <input
                  type="text"
                  placeholder="Business Name (Optional)"
                  name="business_name"
                  className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                  onChange={handleBusinessNameChange}
                  value={newUserData.business_name}
                />
                {errors.business_name && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.business_name}
                  </span>
                )}
              </div>
              <div className="relative">
                {file ? (
                  <p className="inter-bold text-sm text-black">{file?.name}</p>
                ) : (
                  <></>
                )}
                <div className="relative bg-[#EAF2ED] w-full md:w-[457px] h-[51px] rounded grid grid-cols-1 place-content-center place-items-center border-[1px] border-[#C3C3C3] border-dashed">
                  <label
                    htmlFor="image-upload"
                    className="inter-normal text-black text-sm text-center w-full flex items-center justify-center gap-2"
                  >
                    <span>
                      <IconUpload size={18} />
                    </span>
                    Upload Business Logo/Image (Optional)
                  </label>
                  <input
                    type="file"
                    name="file"
                    id="image-upload"
                    className="hidden w-full"
                    accept="image/png, image/gif, image/jpeg, image/jpg, image/svg"
                    onChange={handleOnChange}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="w-full md:w-[457px] relative">
                    <input
                      type={`${isShowPassword ? "text" : "password"}`}
                      placeholder="Password"
                      name="password"
                      className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                      onChange={handlePasswordChange}
                      value={newUserData.password}
                      required
                      onFocus={() => setIsPasswordFocused(true)}
                      onBlur={() => setIsPasswordFocused(false)}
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
                  {errors.password && (
                    <span className="inter-normal text-sm text-red-500 block pt-1">
                      {errors.password}
                    </span>
                  )}
                </div>
                <div>
                  <div className="w-full md:w-[457px] relative">
                    <input
                      type={`${isShowConfirmPassword ? "text" : "password"}`}
                      placeholder="Confirm Password"
                      name="password_confirmation"
                      className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                      onChange={handlePasswordConfirmationChange}
                      value={newUserData.password_confirmation}
                      required
                      onFocus={() => setIsConfirmPasswordFocused(true)}
                      onBlur={() => setIsConfirmPasswordFocused(false)}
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
                  </div>
                  {errors.password_confirmation && (
                    <span className="inter-normal text-sm text-red-500 block pt-1">
                      {errors.password_confirmation}
                    </span>
                  )}
                </div>
                {isPasswordFocused ? (
                  <PasswordChecklist
                    rules={[
                      "minLength",
                      "specialChar",
                      "number",
                      "capital",
                      "match",
                    ]}
                    minLength={8}
                    value={newUserData.password}
                    valueAgain={newUserData.password_confirmation}
                    className="text-xs inter-normal"
                    // onChange={(isValid) => {}}
                  />
                ) : isConfirmPasswordFocused ? (
                  <PasswordChecklist
                    rules={[
                      "minLength",
                      "specialChar",
                      "number",
                      "capital",
                      "match",
                    ]}
                    minLength={8}
                    value={newUserData.password}
                    valueAgain={newUserData.password_confirmation}
                    className="text-xs inter-normal"
                    // onChange={(isValid) => {}}
                  />
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 mt-4">
            <Checkbox
              id="terms"
              checked={isCheckboxChecked}
              onCheckedChange={handleCheckboxChange}
            />
            <label
              htmlFor="terms"
              className="text-sm text-black inter-normal leading-normal peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              By using the Website, you acknowledge that you have read,
              understood, and agree to be bound by these{" "}
              <Link
                to={"/terms-and-conditions"}
                className="text-[#2D7F48] underline"
              >
                Terms and Conditions
              </Link>
              .
            </label>
          </div>
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className={`w-full md:w-[457px] h-[45px] mx-auto ${
              !isFormValid ? "bg-[#ebebeb]" : "bg-[#2D7F48]"
            } rounded ${
              !isFormValid ? "text-gray-400" : "text-white"
            } inter-bold mt-8 block`}
          >
            {isSubmitting ? (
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
};

export default RegistrationForm;
