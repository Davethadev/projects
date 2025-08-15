"use client";

/* eslint-disable react/jsx-key */

import { useForm } from "react-hook-form";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";

import { Form } from "@/components/ui/form";
import ReportForm1 from "@/components/ReportForm1";
import ReportForm2 from "@/components/ReportForm2";
import ReportForm3 from "@/components/ReportForm3";

import toast from "react-hot-toast";
import Swal from "sweetalert2";
import axios from "../../../../../../../../api/axios";

type FormData = {
  id: string;
  property_name: string;
  property_type: string;
  inspection_id: string;
  created_at: string;
  images: [];
  summary: string;
  door_accessing_property: string;
  stairway: string;
  door_hinges: string;
  door_locks: string;
  conduit_wiring: string;
  conduit_plumbing: string;
  plumbing_leakage: string;
  kitchen_sink: string;
  kitchen_slab: string;
  paintings: string;
  electrical: string;
  flooring: string;
  kitchen_cabinet: string;
  windows_nets: string;
  ceiling_pop: string;
  bathtubs: string;
  rooms_bedrooms_cabinet: string;
  overall: string;
  is_approved: string;
};

type ReportInfoProps = {
  id: number | null;
  property_name: string;
  property_type: string;
  summary: string;
  created_at: Date | string;
  door_accessing_property: number | null;
  stairway: number | null;
  door_hinges: number | null;
  door_locks: number | null;
  conduit_wiring: number | null;
  plumbing_leakage: number | null;
  flooring: number | null;
  electrical: number | null;
  kitchen_sink: number | null;
  kitchen_slab: number | null;
  paintings: number | null;
  windows_nets: number | null;
  ceiling_pop: number | null;
  bathtubs: number | null;
  rooms_bedrooms_cabinet: number | null;
  overall: number | null;
  is_approved: number | null;
};

const EditReport = () => {
  const form = useForm();
  const { id } = useParams();
  const router = useRouter();
  const authHeader = useAuthHeader();

  const INITIAL_REPORT_DATA: FormData = {
    id: "",
    property_name: "",
    property_type: "",
    inspection_id: "",
    created_at: "",
    images: [],
    summary: "",
    door_accessing_property: "",
    stairway: "",
    door_hinges: "",
    door_locks: "",
    conduit_wiring: "",
    conduit_plumbing: "",
    plumbing_leakage: "",
    kitchen_sink: "",
    kitchen_slab: "",
    paintings: "",
    electrical: "",
    flooring: "",
    kitchen_cabinet: "",
    windows_nets: "",
    ceiling_pop: "",
    bathtubs: "",
    rooms_bedrooms_cabinet: "",
    overall: "",
    is_approved: "",
  };

  const [reportData, setReportData] = useState(INITIAL_REPORT_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [base64Images, setBase64Images] = useState<string[]>([]);
  const updateFields = (fields: Partial<FormData>) => {
    setReportData((prevData) => {
      return { ...prevData, ...fields };
    });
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

  const fetchReportDetails = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/admin/getreport/${id}`, {
        headers,
      });

      setReportData({
        id: response?.data?.data?.report.id ?? "",
        property_name: response?.data?.data?.report.property_name ?? "",
        property_type: response?.data?.data?.report.property_type ?? "",
        inspection_id: response?.data?.data?.report?.inspection_id ?? "",
        summary: response?.data?.data?.report.summary ?? "",
        images: [],
        created_at: response?.data?.data?.report.created_at ?? "",
        door_accessing_property:
          response?.data?.data?.report.door_accessing_property ?? "",
        stairway: response?.data?.data?.report.stairway ?? "",
        door_hinges: response?.data?.data?.report.door_hinges ?? "",
        door_locks: response?.data?.data?.report.door_locks ?? "",
        conduit_wiring: response?.data?.data?.report.conduit_wiring ?? "",
        conduit_plumbing: "",
        plumbing_leakage: response?.data?.data?.report.plumbing_leakage ?? "",
        flooring: response?.data?.data?.report.flooring ?? "",
        electrical: response?.data?.data?.report.electrical ?? "",
        kitchen_sink: response?.data?.data?.report.kitchen_sink ?? "",
        kitchen_slab: response?.data?.data?.report.kitchen_slab ?? "",
        kitchen_cabinet: "",
        paintings: response?.data?.data?.report.paintings ?? "",
        windows_nets: response?.data?.data?.report.windows_nets ?? "",
        ceiling_pop: response?.data?.data?.report.ceiling_pop ?? "",
        bathtubs: response?.data?.data?.report.bathtubs ?? "",
        rooms_bedrooms_cabinet:
          response?.data?.data?.report.rooms_bedrooms_cabinet ?? "",
        overall: response?.data?.data?.report.overall ?? "",
        is_approved: response?.data?.data?.report.is_approved ?? "",
      });
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isLastStep) return next();
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/updatereport/${id}`,
        { ...reportData, images: base64Images },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        Swal.fire({
          title: response.data?.message,
          text: "You have successfully updated the report for this inspection",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Go back to Report",
        }).then((result) => {
          if (result.isConfirmed) {
            router.back();
          }
        });
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const { step, isFirstStep, isLastStep, currentStepIndex, back, next, goTo } =
    useMultiStepForm([
      <ReportForm1
        {...reportData}
        updateFields={updateFields}
        form={form}
        previews={previews}
        handleOnChange={handleOnChange}
        handleRemovePreview={handleRemovePreview}
      />,
      <ReportForm2 {...reportData} updateFields={updateFields} />,
      <ReportForm3 {...reportData} updateFields={updateFields} />,
    ]);

  useEffect(() => {
    fetchReportDetails();
  }, [id]);

  return (
    <section className="relative">
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <ul className="w-full pb-10 flex items-center justify-center">
            <li
              onClick={() => goTo(0)}
              className={`${
                currentStepIndex === 0 && "bg-[#6CA57F] text-white"
              } border-[1px] border-[#2D7F48] p-4 rounded-full w-8 md:w-12 h-8 md:h-12 inter-normal text-base text-black flex justify-center items-center hover:cursor-pointer`}
            >
              1
            </li>
            <span className="h-[1px] w-20 md:w-40 bg-[#D5E5DA]"></span>
            <li
              onClick={() => goTo(1)}
              className={`${
                currentStepIndex === 1 && "bg-[#6CA57F] text-white"
              } border-[1px] border-[#2D7F48] p-4 rounded-full w-8 md:w-12 h-8 md:h-12 inter-normal text-base text-black flex justify-center items-center hover:cursor-pointer`}
            >
              2
            </li>
            <span className="h-[1px] w-20 md:w-40 bg-[#D5E5DA]"></span>
            <li
              onClick={() => goTo(2)}
              className={`${
                currentStepIndex === 2 && "bg-[#6CA57F] text-white"
              } border-[1px] border-[#2D7F48] p-2 rounded-full w-8 md:w-12 h-8 md:h-12 inter-normal text-base text-black flex justify-center items-center hover:cursor-pointer`}
            >
              3
            </li>
          </ul>
          <div>{step}</div>
          <div className="flex items-center justify-end gap-4 mt-6">
            {!isFirstStep && (
              <button
                type="button"
                onClick={back}
                className="bg-[#EAF2ED] px-12 py-2 rounded text-black inter-normal"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              className="bg-[#2D7F48] w-32 h-10 rounded text-white inter-normal"
            >
              {isLastStep && isSubmitting ? (
                <div className="flex justify-center">
                  <img src="/spinner.svg" alt="" />
                </div>
              ) : isLastStep ? (
                "Update"
              ) : (
                "Next"
              )}
            </button>
          </div>
        </form>
      </Form>
    </section>
  );
};

export default EditReport;
