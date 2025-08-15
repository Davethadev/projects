"use client";

import { useEffect, useState } from "react";
import { getSession } from "../../lib/getSession";
import { FieldValues, useForm } from "react-hook-form";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { format } from "date-fns";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";

import toast from "react-hot-toast";
import Swal from "sweetalert2";
import axios from "../../api/axios";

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

export default async function RequestForm() {
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
  // const {
  //   register,
  //   handleSubmit,
  //   setValue,
  //   formState: { isSubmitting },
  // } = useForm();
  const form = useForm();

  const states = ["Lagos", "Ogun", "Port Hacourt", "Abuja"];
  const [state, setState] = useState("");
  const [lgas, setLGAs] = useState<string[]>([]);
  const [selectedLGA, setSelectedLGA] = useState("");
  const [occupantsPhone, setOccupantsPhone] = useState("");
  const [nearestBStop, setNearestBStop] = useState("");
  const [completeAddress, setCompleteAddress] = useState("");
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
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(
        "/request/new",
        {
          ...data,
          location: `${nearestBStop}, ${selectedLGA}, ${state} `,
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
      } else {
        toast.error(error.response.data?.message);
      }
    } finally {
      form.setValue("unit_name", "");
      form.setValue("property_type", "");
      form.setValue("location", "");
      form.setValue("is_occupied", "");
      form.setValue("occupants_name", "");
      setOccupantsPhone("");
      form.setValue("first_date", "");
      form.setValue("second_date", "");
    }
  };

  const handleStateChange = async (state: string) => {
    if (state === "Port Hacourt" || state === "Abuja") {
      setLGAs([]);
      return;
    }
    if (state) {
      const response = await axios.get(
        `https://nga-states-lga.onrender.com/?state=${state}`
      );
      if (response?.data) {
        const lgasData = response.data;
        setLGAs(lgasData);
      }
    } else {
      setLGAs([]);
    }
    setSelectedLGA("");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div className="space-y-8">
            <div>
              <input
                type="text"
                placeholder="Property Name"
                {...form.register("unit_name", {
                  required: true,
                  maxLength: 80,
                })}
                onChange={handleUnitNameChange}
                className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              {errors.unit_name && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.unit_name}
                </span>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm text-black inter-bold w-full md:w-[420px]">
                Location (Coverage only falls within Lagos, Ogun, Port Hacourt
                and Abuja)
              </p>
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleStateChange(value);
                        setState(value);
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none">
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {states.map((state, index) => {
                          return (
                            <SelectItem
                              key={index}
                              value={state}
                              className="inter-normal text-sm text-black"
                            >
                              {state}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              {/* {errors.state && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.state}
                </span>
              )} */}
            </div>
            <div>
              <FormField
                control={form.control}
                name="lgas"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedLGA(value);
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger
                          disabled={
                            state === "Port Hacourt" || state === "Abuja"
                          }
                          className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none"
                        >
                          <SelectValue placeholder="LGAs" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {lgas &&
                          lgas.length > 0 &&
                          lgas.map((lga, index) => {
                            return (
                              <SelectItem
                                key={index}
                                value={lga}
                                className="inter-normal text-sm text-black"
                              >
                                {lga}
                              </SelectItem>
                            );
                          })}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Nearest Bus-Stop/Landmark"
                className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                onChange={(e) => setNearestBStop(e.target.value)}
                // {...form.register("location", { required: true })}
                // onChange={handleLocationChange}
              />
              {/* {errors.location && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.location}
                </span>
              )} */}
            </div>
            <div>
              <textarea
                name="complete_address"
                placeholder="Type out the complete address here"
                onChange={(e) => setCompleteAddress(e.target.value)}
                value={completeAddress}
                className="bg-[#EAF2ED] w-full md:w-[420px] h-[100px] rounded inter-bold text-black text-sm p-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                style={{ resize: "none" }}
              ></textarea>
              {/* {errors.complete_address && (
                <span className="inter-normal text-sm text-red-500 block pt-1">
                  {errors.complete_address}
                </span>
              )} */}
            </div>
            {previews.length === 0 ? (
              <></>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previews.map((preview, index) => (
                  <div key={index} className="relative w-full">
                    <button
                      className="absolute top-0 right-0 bg-white text-red-500 text-xs h-8 w-8 rounded-full z-20"
                      onClick={() => handleRemovePreview(index)}
                    >
                      X
                    </button>
                    <img
                      key={index}
                      src={preview as string}
                      alt=""
                      className="w-full"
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
                  {...form.register("is_occupied", { required: true })}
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
                  {...form.register("is_occupied", { required: true })}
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
                    {...form.register("occupants_name", {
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
                {...form.register("property_type", { required: true })}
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
          disabled={form.formState.isSubmitting}
          className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-10 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center"
        >
          {form.formState.isSubmitting ? (
            <div className="flex justify-center">
              <img src={"/spinner.svg"} alt="" />
            </div>
          ) : (
            "Request"
          )}
        </button>
      </form>
    </Form>
  );
}
