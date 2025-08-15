"use client";

import { useEffect, useState } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { FormControl, FormField, FormItem } from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconCameraFilled } from "@tabler/icons-react";

import toast from "react-hot-toast";
import axios from "../../api/axios";
import { useParams } from "next/navigation";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

type User = {
  role: number;
};

type Inspection = {
  id: number;
  unit_name: string;
};

type ReportForm1Data = {
  property_name: string;
  property_type: string;
  inspection_id: string;
  images: [];
  summary: string;
  door_accessing_property: string;
  stairway: string;
  door_hinges: string;
  previews: string[];
  handleOnChange: (e: React.FormEvent<HTMLInputElement>) => void;
  handleRemovePreview: (id: number) => void;
};

type ReportForm1Props = ReportForm1Data & {
  updateFields: (fields: Partial<ReportForm1Data>) => void;
  form: UseFormReturn<FieldValues, any, undefined>;
};

type ErrorProps = {
  property_name: string;
  property_type: string;
  inspection_id: string;
  summary: string;
};

type ReportInfoProps = {
  id: string;
  property_name: string;
  property_type: string;
  summary: string;
  created_at: Date | string;
  door_accessing_property: string;
  stairway: string;
  door_hinges: string;
  door_locks: string;
  conduit_wiring: string;
  plumbing_leakage: string;
  flooring: string;
  electrical: string;
  kitchen_sink: string;
  kitchen_slab: string;
  paintings: string;
  windows_nets: string;
  ceiling_pop: string;
  bathtubs: string;
  rooms_bedrooms_cabinet: string;
  overall: string;
  is_approved: string;
};

export default function ReportForm1({
  property_name,
  summary,
  door_accessing_property,
  stairway,
  door_hinges,
  previews,
  handleOnChange,
  handleRemovePreview,
  updateFields,
  form,
}: ReportForm1Props) {
  const { id } = useParams();
  const auth = useAuthUser<User>();
  const authHeader = useAuthHeader();
  const [inspections, setInspections] = useState<Inspection[]>([]);

  const [errors, setErrors] = useState<ErrorProps>({
    property_name: "",
    property_type: "",
    inspection_id: "",
    summary: "",
  });

  const [reportInfo, setReportInfo] = useState<ReportInfoProps>({
    id: "",
    property_name: "",
    property_type: "",
    summary: "",
    created_at: "",
    door_accessing_property: "",
    stairway: "",
    door_hinges: "",
    door_locks: "",
    conduit_wiring: "",
    plumbing_leakage: "",
    flooring: "",
    electrical: "",
    kitchen_sink: "",
    kitchen_slab: "",
    paintings: "",
    windows_nets: "",
    ceiling_pop: "",
    bathtubs: "",
    rooms_bedrooms_cabinet: "",
    overall: "",
    is_approved: "",
  });

  const fetchReportDetails = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/admin/getreport/${id}`, {
        headers,
      });
      setReportInfo(response?.data?.data?.report);
    } catch (error: any) {
      // toast.error(error.response.data?.message);
    }
  };

  const fetchInspections = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/inspector/dashboard", { headers });
      if (response) {
        setInspections(response?.data?.data?.inspections);
      }
    } catch (error: any) {
      if (error.response.data.errors?.property_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.property_type) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.inspection_id) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.summary) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  const fetchInspectionsAdmin = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/inspections", { headers });
      if (response) {
        setInspections(response?.data?.data?.inspections);
      }
    } catch (error: any) {
      if (error.response.data.errors?.property_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.property_type) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.inspection_id) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.summary) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    }
  };

  useEffect(() => {
    {
      auth?.role === 4 && fetchReportDetails();
    }
    {
      auth?.role === 4 ? fetchInspectionsAdmin() : fetchInspections();
    }
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16">
      <div className="space-y-8">
        <div>
          <input
            type="text"
            placeholder="Property Name"
            name="property-name"
            value={reportInfo?.property_name ?? property_name}
            onChange={(e) => updateFields({ property_name: e.target.value })}
            className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded  inter-bold text-black text-sm indent-3 placeholder:text-black placeholder:inter-bold focus:outline-none"
          />
          {errors.property_name && (
            <span className="inter-normal text-sm text-red-500 block pt-1">
              {errors.property_name}
            </span>
          )}
        </div>
        <div>
          <FormField
            control={form.control}
            name="property_type"
            render={({ field }) => (
              <FormItem className="w-full">
                <Select
                  onValueChange={(value) => {
                    field.onChange(value);
                    updateFields({ property_type: value });
                  }}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none">
                      <SelectValue
                        placeholder={
                          reportInfo?.property_type == "1"
                            ? "1 Bedroom Apartment"
                            : reportInfo?.property_type == "2"
                            ? "Mini Flat"
                            : reportInfo?.property_type == "3"
                            ? "2 Bedroom Flat"
                            : reportInfo?.property_type == "4"
                            ? "3 Bedroom Flat"
                            : reportInfo?.property_type == "5"
                            ? "4 Bedroom Flat"
                            : reportInfo?.property_type == "6"
                            ? "Duplex"
                            : reportInfo?.property_type == "7"
                            ? "Terrace"
                            : reportInfo?.property_type == "8"
                            ? "Others"
                            : "Property type"
                        }
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1">1-Bedroom Apartment</SelectItem>
                    <SelectItem value="2">Mini-Flats</SelectItem>
                    <SelectItem value="3">2-Bedroom Apartment</SelectItem>
                    <SelectItem value="4">3-Bedroom Apartment</SelectItem>
                    <SelectItem value="5">4-Bedroom Apartment</SelectItem>
                    <SelectItem value="6">Duplex</SelectItem>
                    <SelectItem value="7">Terrace Apartment</SelectItem>
                    <SelectItem value="8">
                      Others ( hotels, factories, warehouse, etc.)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          {errors.property_type && (
            <span className="inter-normal text-sm text-red-500 block pt-1">
              {errors.property_type}
            </span>
          )}
        </div>
        <div>
          <FormField
            control={form.control}
            name="inspection_id"
            render={({ field }) => (
              <FormItem className="w-full">
                <Select
                  onValueChange={(value) => {
                    field.onChange(value);
                    updateFields({ inspection_id: value });
                  }}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none">
                      <SelectValue
                        placeholder={
                          reportInfo?.property_name
                            ? reportInfo?.property_name
                            : "Inspection Request"
                        }
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {inspections.map((inspection) => {
                      const { id, unit_name } = inspection;
                      return (
                        <SelectItem key={id} value={`${id}`}>
                          {unit_name}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          {errors.inspection_id && (
            <span className="inter-normal text-sm text-red-500 block pt-1">
              {errors.inspection_id}
            </span>
          )}
        </div>
        {previews.length === 0 ? (
          <></>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previews.map((preview, index) => (
              <div className="relative w-full" key={index}>
                <button
                  type="button"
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
        <div>
          <h2 className="inter-bold text-sm text-black">
            Upload Jpegs, Images, Pictures
          </h2>
          <div className="relative bg-[#EAF2ED] w-full md:w-[420px] h-[40px] mt-1 rounded grid grid-cols-1 place-content-center place-items-center border-[1px] border-[#C3C3C3] border-dashed">
            <label
              htmlFor="image-upload"
              className="inter-bold text-[#3E3F3E] text-sm text-center w-full flex items-center justify-center gap-2"
            >
              <span>
                <IconCameraFilled size={16} />
              </span>
              Browse
            </label>
            <input
              type="file"
              name=""
              id="image-upload"
              accept="image/png, image/gif, image/jpeg, image/jpg, image/svg"
              className="hidden w-full"
              onChange={handleOnChange}
              multiple
            />
          </div>
        </div>
        <div>
          <textarea
            name="summary"
            placeholder="Summary"
            onChange={(e) => updateFields({ summary: e.target.value })}
            value={reportInfo?.summary ?? summary}
            className="bg-[#EAF2ED] w-full md:w-[420px] h-[200px] rounded inter-bold text-black text-sm p-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
            style={{ resize: "none" }}
          ></textarea>
          {errors.summary && (
            <span className="inter-normal text-sm text-red-500 block pt-1">
              {errors.summary}
            </span>
          )}
        </div>
      </div>
      <div className="space-y-12">
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Door accessing apartment
          </h2>
          <div className="flex gap-2 items-center">
            <input
              type="radio"
              name="door-accessing-property"
              value="1"
              id="excellent-performance-door-accessing-property"
              checked={door_accessing_property === "1"}
              onChange={(e) =>
                updateFields({ door_accessing_property: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-door-accessing-property"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-accessing-property"
              type="radio"
              value="2"
              id="satisfactory-door-accessing-property"
              checked={door_accessing_property === "2"}
              onChange={(e) =>
                updateFields({ door_accessing_property: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-door-accessing-property"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-accessing-property"
              type="radio"
              value="3"
              id="not-satisfactory-door-accessing-property"
              checked={door_accessing_property === "3"}
              onChange={(e) =>
                updateFields({ door_accessing_property: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-door-accessing-property"
            >
              Not Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-accessing-property"
              type="radio"
              value="4"
              id="inapplicable-door-accessing-property"
              checked={door_accessing_property === "4"}
              onChange={(e) =>
                updateFields({ door_accessing_property: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-door-accessing-property"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Stairway leading to the apartment
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="stairway"
              type="radio"
              value="1"
              id="excellent-performance-stairway"
              checked={stairway === "1"}
              onChange={(e) =>
                updateFields({
                  stairway: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-stairway"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="stairway"
              type="radio"
              value="2"
              id="satisfactory-stairway"
              checked={stairway === "2"}
              onChange={(e) =>
                updateFields({
                  stairway: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-stairway"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="stairway"
              type="radio"
              value="3"
              id="not-satisfactory-stairway"
              checked={stairway === "3"}
              onChange={(e) =>
                updateFields({
                  stairway: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-stairway"
            >
              Not Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="stairway"
              type="radio"
              value="4"
              id="inapplicable-stairway"
              checked={stairway === "4"}
              onChange={(e) =>
                updateFields({
                  stairway: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-stairway"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">All door hinges</h2>
          <div className="flex gap-2 items-center">
            <input
              name="door-hinges"
              type="radio"
              value="1"
              id="excellent-performance-door-hinges"
              checked={door_hinges === "1"}
              onChange={(e) =>
                updateFields({
                  door_hinges: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-door-hinges"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-hinges"
              type="radio"
              value="2"
              id="satisfactory-door-hinges"
              checked={door_hinges === "2"}
              onChange={(e) =>
                updateFields({
                  door_hinges: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-door-hinges"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-hinges"
              type="radio"
              value="3"
              id="not-satisfactory-door-hinges"
              checked={door_hinges === "3"}
              onChange={(e) =>
                updateFields({
                  door_hinges: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-door-hinges"
            >
              Not Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="door-hinges"
              type="radio"
              value="4"
              id="inapplicable-door-hinges"
              checked={door_hinges === "4"}
              onChange={(e) =>
                updateFields({
                  door_hinges: e.target.value,
                })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-door-hinges"
            >
              Inapplicable
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
