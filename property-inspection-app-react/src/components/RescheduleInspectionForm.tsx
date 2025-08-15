import { FieldValues, useForm } from "react-hook-form";

import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";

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
import { useState } from "react";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

export default function RescheduleInspectionForm() {
  const authHeader = useAuthHeader();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const [firstDate, setFirstDate] = useState<Date>();
  const [secondDate, setSecondDate] = useState<Date>();

  const onSubmit = async (data: FieldValues) => {
    data.is_occupied = data.is_occupied === "true";

    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        "/request/new",
        { ...data, first_date: firstDate, second_date: secondDate },
        { headers }
      );
      if (response?.data.status) {
        toast({
          description:
            "Your inspection request has been submitted successfully.",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };
  console.log(errors);
  return (
    <>
      <Toaster />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <input
              type="text"
              placeholder="Property Name"
              {...register("unit_name", { required: true, maxLength: 80 })}
              className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Location"
              {...register("location", { required: true })}
              className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
            />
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
                name=""
                id="image-upload"
                className="hidden w-full"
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
                      selected={firstDate}
                      onSelect={setFirstDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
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
                    selected={secondDate}
                    onSelect={setSecondDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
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
                  className="request-inspection-form"
                />
                <label className="inter-normal text-black text-sm" htmlFor="no">
                  No
                </label>
              </div>
            </>
            <>
              <h2 className="inter-normal text-black text-base">
                Occupants, If Yes,Please provide occupants Information.
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Occupant's Name"
                  {...register("occupants_name", {
                    required: false,
                    maxLength: 80,
                  })}
                  className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Occupant's Contact"
                  {...register("occupants_contact", { required: false })}
                  className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                />
              </div>
            </>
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
          </div>
        </div>
        <button
          type="submit"
          className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-10 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center"
        >
          {isSubmitting ? (
            <div className="flex justify-center">
              <img src="../spinner1-small.svg" alt="" />
            </div>
          ) : (
            "Reschedule Inspection"
          )}
        </button>
      </form>
    </>
  );
}
