import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";

import toast, { Toaster } from "react-hot-toast";

import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import Swal from "sweetalert2";

type ErrorProps = {
  unit_name: string;
  location: string;
  property_type: string;
  is_occupied: string;
  occupants_name: string;
  occupants_contact: string;
  first_date: string;
  second_date: string;
};

export default function RequestForm() {
  const authHeader = useAuthHeader();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const [occupantsPhone, setOccupantsPhone] = useState("");
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);
  const [firstDate, setFirstDate] = useState<Date | null>(null);
  const [secondDate, setSecondDate] = useState<Date | null>(null);
  const [, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [base64Images, setBase64Images] = useState<string[]>([]);
  const [errors, setErrors] = useState<ErrorProps>({
    unit_name: "",
    location: "",
    property_type: "",
    is_occupied: "",
    occupants_name: "",
    occupants_contact: "",
    first_date: "",
    second_date: "",
  });

  const handleFirstDateSelect = (date: Date | undefined) => {
    setFirstDate(date ?? null);
    setErrors({ ...errors, first_date: "" });
  };

  const handleSecondDateSelect = (date: Date | undefined) => {
    setSecondDate(date ?? null);
    setErrors({ ...errors, second_date: "" });
  };

  const formatDate = (date: Date | null): string => {
    return date ? format(date, "yyyy-MM-dd'T'HH:mm:ss") : "";
  };

  const handleOnChange = (e: React.FormEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement & {
      files: FileList;
    };

    if (!target.files) return;

    const selectedFiles = Array.from(target.files);
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
    selectedFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = function (event) {
        if (event.target && typeof event.target.result === "string") {
          setPreviews((prev) => [...prev, event.target?.result as string]);
          setBase64Images((prev) => [...prev, event.target?.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemovePreview = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    setPreviews((prevPreviews) => prevPreviews.filter((_, i) => i !== index));
    setBase64Images((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  const handleUnitNameChange = () => {
    setErrors({ ...errors, unit_name: "" });
  };

  // const handlePropertyTypeChange = () => {
  //   setErrors({ ...errors, property_type: "" });
  // };

  const handleLocationChange = () => {
    setErrors({ ...errors, location: "" });
  };

  const handleIsOccupiedChange = () => {
    setErrors({ ...errors, is_occupied: "" });
  };

  const handleOccupantsNameChange = () => {
    setErrors({ ...errors, occupants_name: "" });
  };

  const handleOccupantsContactChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setOccupantsPhone(value);
      setPhoneNumberValid(true);
    } else {
      setOccupantsPhone("");
      setPhoneNumberValid(false);
    }
    setErrors({ ...errors, occupants_contact: "" });
  };

  const onSubmit = async (data: FieldValues) => {
    data.is_occupied = data.is_occupied === "true";

    const formattedFirstDate = formatDate(firstDate);
    const formattedSecondDate = formatDate(secondDate);

    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };

      const response = await axios.post(
        "/request/new",
        {
          ...data,
          occupants_phone: occupantsPhone,
          first_date: formattedFirstDate,
          second_date: formattedSecondDate,
          images: base64Images,
        },
        { headers }
      );

      if (response?.data.status) {
        Swal.fire({
          title: "Request created successfully!",
          text: "You have successfully created an inspection request",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Proceed to Payment",
        }).then((result) => {
          if (result.isConfirmed) {
            window.open(
              `${response?.data?.data?.payment_link}`,
              "_parent",
              "width=600,height=500"
            );
          }
        });
      }
    } catch (error: any) {
      if (error.response.data.errors?.unit_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.property_type) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.location) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.is_occupied) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.occupants_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.occupants_contact) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.first_date) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.second_date) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.occupants_contact) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div className="space-y-8">
            <div>
              <input
                type="text"
                placeholder="Property Name"
                {...register("unit_name", { required: true, maxLength: 80 })}
                onChange={handleUnitNameChange}
                className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              {errors.unit_name && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.unit_name}
                </span>
              )}
            </div>
            <div>
              <input
                type="text"
                placeholder="Location"
                {...register("location", { required: true })}
                onChange={handleLocationChange}
                className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              {errors.location && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.location}
                </span>
              )}
            </div>
            {previews.length === 0 ? (
              <></>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previews.map((preview, index) => (
                  <div className="relative w-full">
                    <button
                      className="absolute top-0 right-0 bg-white text-red-500 text-xs h-8 w-8 rounded-full z-20"
                      onClick={() => handleRemovePreview(index)}
                    >
                      X
                    </button>
                    <img
                      key={index}
                      className="w-full"
                      src={preview as string}
                      alt=""
                    />
                  </div>
                ))}
              </div>
            )}
            <div className="relative bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded grid grid-cols-1 place-content-center place-items-center border-[1px] border-[#C3C3C3] border-dashed mb-4">
              <label
                htmlFor="image-upload"
                className="inter-bold text-black text-sm text-center w-full h-full"
              >
                Upload Images
              </label>
              <span className="text-sm text-black inter-normal absolute right-0 top-10">
                Optional
              </span>
              <input
                type="file"
                name="files"
                id="image-upload"
                accept="image/png, image/gif, image/jpeg, image/jpg, image/svg"
                className="hidden w-full"
                onChange={handleOnChange}
                multiple
              />
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 gap-1">
                <span className="text-sm text-black inter-normal">
                  Select 2 days in 2 weeks
                </span>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none flex justify-start",
                        !firstDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="h-4 w-4" />
                      {firstDate ? (
                        format(firstDate, "PPP")
                      ) : (
                        <span className="text-sm text-black inter-bold">
                          Select Date 1
                        </span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={firstDate as Date}
                      onSelect={handleFirstDateSelect}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {errors.first_date && (
                  <span className="inter-normal text-sm text-red-500 block pt-1">
                    {errors.first_date}
                  </span>
                )}
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none flex justify-start",
                      !secondDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="h-4 w-4" />
                    {secondDate ? (
                      format(secondDate, "PPP")
                    ) : (
                      <span className="text-sm text-black inter-bold">
                        Select Date 2
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={secondDate as Date}
                    onSelect={handleSecondDateSelect}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errors.second_date && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.second_date}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <>
              <h2 className="inter-bold text-black">Occupants</h2>
              <div className="flex justify-between items-center">
                <input
                  {...register("is_occupied", { required: true })}
                  type="radio"
                  value={"true"}
                  id="yes"
                  onChange={handleIsOccupiedChange}
                  className="request-inspection-form"
                />
                <label
                  className="inter-normal text-black text-sm"
                  htmlFor="yes"
                >
                  Yes
                </label>
              </div>
              <div className="flex justify-between items-center">
                <input
                  {...register("is_occupied", { required: true })}
                  type="radio"
                  value={"false"}
                  id="no"
                  onChange={handleIsOccupiedChange}
                  className="request-inspection-form"
                />
                <label className="inter-normal text-black text-sm" htmlFor="no">
                  No
                </label>
              </div>
              {errors.is_occupied && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.is_occupied}
                </span>
              )}
            </>
            <>
              <h2 className="inter-normal text-black text-base">
                Occupants, If Yes,Please provide occupants Information.
              </h2>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Occupant's Name"
                    {...register("occupants_name", {
                      required: false,
                      maxLength: 80,
                    })}
                    onChange={handleOccupantsNameChange}
                    className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                  />
                  {errors.occupants_name && (
                    <span className="inter-normal text-sm text-red-500 block pt-1">
                      {errors.occupants_name}
                    </span>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Occupant's Contact"
                    value={occupantsPhone}
                    onChange={handleOccupantsContactChange}
                    className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                  />
                  {errors.occupants_contact && (
                    <span className="inter-normal text-sm text-red-500 block pt-1">
                      {errors.occupants_contact}
                    </span>
                  )}
                  {phoneNumberValid ? null : (
                    <p className="inter-normal text-sm text-red-500 block pt-1">
                      Please enter a valid phone number
                    </p>
                  )}
                </div>
              </div>
            </>
            <></>
            <h2 className="inter-bold text-black">Property Type</h2>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="1"
                id="1-bedroom-apartment"
                className="request"
              />
              <label
                htmlFor="1-bedroom-apartment"
                className="inter-normal text-black text-sm"
              >
                1-Bedroom Apartment
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="2"
                id="mini-flats"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="mini-flats"
              >
                Mini-Flats
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="3"
                id="2-bedroom-flat"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="2-bedroom-flat"
              >
                2-Bedroom Flat
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="4"
                id="3-bedroom-flat"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="3-bedroom-flat"
              >
                3-Bedroom Flat
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="5"
                id="4-bedroom-flat"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="4-bedroom-flat"
              >
                4-Bedroom Flat
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="6"
                id="duplex"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="duplex"
              >
                Duplex
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="7"
                id="terrace-apartment"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="terrace-apartment"
              >
                Terrace Apartment
              </label>
            </div>
            <div className="flex justify-between items-center">
              <input
                {...register("property_type", { required: true })}
                type="radio"
                value="8"
                id="others"
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="others"
              >
                Others ( hotels, factories, warehouse, etc.)
              </label>
            </div>
            {errors.property_type && (
              <span className="inter-normal text-sm text-red-500 block pt-1">
                {errors.property_type}
              </span>
            )}
          </div>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-10 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center"
        >
          {isSubmitting ? (
            <div className="flex justify-center">
              <img src="../spinner1-small.svg" alt="" />
            </div>
          ) : (
            "Request"
          )}
        </button>
      </form>
    </>
  );
}
