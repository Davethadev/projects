import { useEffect, useState } from "react";
import { IconUserCircle } from "@tabler/icons-react";
import { FieldValues, useForm } from "react-hook-form";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileInspectorSidebar } from "@/components/MobileInspectorSidebar";
import { useGlobalContext } from "../context/UserContext";

import axios from "@/api/axios";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { AlignCenter, ArrowLeft } from "lucide-react";

type ProfileDataProps = {
  name?: string;
  role?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  home_address?: string;
  phone_number?: string;
};

type SocialsDataType = {
  twitter?: string;
  instagram?: string;
  email?: string;
  facebook?: string;
  phone?: string;
};

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  home_address: string;
};

const Account = () => {
  const authHeader = useAuthHeader();
  const auth = useAuthUser<ProfileDataProps>();
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [file, setFile] = useState<File | undefined>();
  const [preview, setPreview] = useState<string | ArrayBuffer | null>(null);
  const [socialsData, setSocialsData] = useState<SocialsDataType>({});
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    home_address: "",
  });
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm();

  const fetchProfileData = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/user", { headers });
      if (response?.data) {
        setValue("first_name", response?.data?.first_name ?? "");
        setValue("last_name", response?.data?.last_name ?? "");
        setValue("home_address", response?.data?.home_address ?? "");
        setValue("email", response?.data?.email ?? "");
        setPhoneNumber(response?.data?.phone_number ?? "");
      }
    } catch (error) {
      console.error(error);
    }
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

  const handleAddressChange = () => {
    setErrors({ ...errors, home_address: "" });
  };

  const handleEmailChange = () => {
    setErrors({ ...errors, email: "" });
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

  const onSubmit = async (data: FieldValues) => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        "/profile/update-profile",
        { ...data, phone_number: phoneNumber },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        toast.success("Profile updated successfully");
      }
    } catch (error: any) {
      if (error.response.data.errors?.first_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.last_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.phone_number) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.email) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.home_address) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  const fetchSocialsData = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/settings", { headers });
      let socials = response?.data?.data;
      setSocialsData(socials);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  useEffect(() => {
    fetchProfileData();
    fetchSocialsData();
  }, []);

  const { twitter, facebook, instagram, phone, email } = socialsData;

  return (
    <>
      <Toaster position="top-right" />
      <MobileInspectorSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              Profile
            </h2>
          </div>
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={onSheetOpen} className="inter-bold">
              <AlignCenter color="black" />
            </button>
            <div onClick={() => setIsUserInfo(!isUserInfo)}>
              <img src="../profile-avatar-2.png" alt="" className="w-16" />
            </div>
          </div>
          <UserInfo />
        </div>
        <MobileMenu />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 w-full">
          <aside className="w-auto h-screen bg-white px-2 md:px-0 pt-6 hidden md:block">
            <div className="grid grid-cols-1 gap-5 w-auto md:w-[80%]">
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-auto md:w-full hover:cursor-pointer`}
              >
                <IconUserCircle color="black" />
                <span className="inter-bold text-black text-sm hidden md:block">
                  My Profile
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
              <div
                className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#EAF2ED] rounded-sm w-full hover:cursor-pointer`}
              >
                <div className="h-6 w-6">
                  <img
                    className="w-full h-full"
                    src="./icon_contact-support.svg"
                    alt=""
                  />
                </div>
                <span className="inter-bold text-black text-sm hidden md:block">
                  Contact
                </span>
              </div>
            </div>
          </aside>
          {/* My Profile */}
          <div className="h-screen bg-white pt-6">
            <div className="flex items-center gap-6 border-[1px] border-[#C3C3C3] rounded-sm p-2 md:p-6">
              {preview ? (
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full "
                    src={preview as string}
                    alt=""
                  />
                </div>
              ) : (
                <div>
                  <img
                    src={(file as any) ?? "../profile-avatar-2.png"}
                    alt=""
                    className="w-28"
                  />
                </div>
              )}
              <div className="grid grid-cols-1 gap-2">
                <div>
                  <h3 className="inter-bold text-black text-sm md:text-base">
                    {auth?.name}
                  </h3>
                  <p className="inter-normal text-sm text-[#3E3F3E]">
                    {auth?.role === 1
                      ? "Landlord"
                      : auth?.role === 2
                      ? "Property manager"
                      : auth?.role === 3
                      ? "Property Inspector"
                      : "Admin"}
                  </p>
                </div>
                <div>
                  <input
                    type="file"
                    name=""
                    id="image-upload"
                    accept="image/png, image/jpeg, image/jpg, image/svg"
                    className="hidden w-full"
                    onChange={handleOnChange}
                  />
                  <label
                    htmlFor="image-upload"
                    className="bg-[#2D7F48] text-white text-sm inter-bold px-3 md:px-7 py-1.5 rounded-3xl"
                  >
                    Upload New
                  </label>
                </div>
              </div>
            </div>
            {/* Personal Information */}
            <form onSubmit={handleSubmit(onSubmit)}>
              <h2 className="text-black inter-bold py-4">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="First name"
                    className="bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-4 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                    {...register("first_name", {})}
                    onChange={handleFirstNameChange}
                  />
                  {errors.first_name && (
                    <span className="inter-normal text-xs text-red-500 block pt-1">
                      {errors.first_name}
                    </span>
                  )}
                </div>
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Last name"
                    {...register("last_name", {})}
                    onChange={handleLastNameChange}
                    className="bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-4 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  {errors.last_name && (
                    <span className="inter-normal text-xs text-red-500 block pt-1">
                      {errors.last_name}
                    </span>
                  )}
                </div>
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Home Address"
                    {...register("home_address", {})}
                    onChange={handleAddressChange}
                    className="bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-4 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  {errors.home_address && (
                    <span className="inter-normal text-xs text-red-500 block pt-1">
                      {errors.home_address}
                    </span>
                  )}
                </div>
                <div className="w-full">
                  <input
                    type="email"
                    placeholder="Email"
                    {...register("email", {})}
                    onChange={handleEmailChange}
                    className="bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-4 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  {errors.email && (
                    <span className="inter-normal text-xs text-red-500 block pt-1">
                      {errors.email}
                    </span>
                  )}
                </div>
                <div className="w-full">
                  <input
                    type="tel"
                    name="phone_number"
                    placeholder="Phone Number"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className="bg-[#EAF2ED] w-full h-[40px] rounded inter-normal text-[#3E3F3E] text-sm indent-4 placeholder:text-[#3E3F3E] placeholder:inter-bold focus:outline-none"
                  />
                  {errors.phone_number && (
                    <span className="inter-normal text-xs text-red-500 block pt-1">
                      {errors.phone_number}
                    </span>
                  )}
                  {phoneNumberValid ? null : (
                    <p className="inter-normal text-sm text-red-500 block pt-1">
                      Please enter a valid phone number
                    </p>
                  )}
                </div>
              </div>
              <button className="w-44 h-10 px-4 py-1 text-sm text-center bg-[#2D7F48] rounded text-white inter-bold mt-4">
                {isSubmitting ? (
                  <div className="flex justify-center">
                    <img src="./spinner1-small.svg" alt="" />
                  </div>
                ) : (
                  "Save Changes"
                )}
              </button>
            </form>
            {/* Support */}
            <div className="pb-6">
              <h2 className="text-black inter-bold py-4">Support</h2>
              <ul className="grid grid-cols-1 gap-4">
                <li className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center gap-4 inter-bold text-[#3E3F3E] text-sm">
                    <span>
                      <img src="./icon_instagram.svg" alt="" />
                    </span>
                    Instagram
                  </div>
                  <span className="inter-normal text-black text-sm">
                    {instagram}
                  </span>
                </li>
                <li className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center gap-4 inter-bold text-[#3E3F3E] text-sm">
                    <span>
                      <img src="./icon_facebook.svg" alt="" />
                    </span>
                    Facebook
                  </div>
                  <span className="inter-normal text-black text-sm">
                    {facebook}
                  </span>
                </li>
                <li className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center gap-4 inter-bold text-[#3E3F3E] text-sm">
                    <span>
                      <img src="./square-x-twitter.svg" alt="" />
                    </span>
                    X
                  </div>
                  <span className="inter-normal text-black text-sm">
                    {twitter}
                  </span>
                </li>
                <li className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center gap-4 inter-bold text-[#3E3F3E] text-sm">
                    <span>
                      <img src="./whatsapp-icon.svg" alt="" />
                    </span>
                    Chat with Admin
                  </div>
                  <span className="inter-normal text-black text-sm">
                    {phone}
                  </span>
                </li>
                <li className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center gap-4 inter-bold text-[#3E3F3E] text-sm">
                    <span>
                      <img src="./icon_gmail.svg" alt="" />
                    </span>
                    Gmail
                  </div>
                  <span className="inter-normal text-black text-sm">
                    {email}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Account;
