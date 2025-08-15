"use client";

/* eslint-disable react/jsx-key */

import { useForm } from "react-hook-form";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "../../../../../../lib/getSession";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useMultiStepForm } from "../../../../../hooks/useMultiStepForm";

import { Form } from "@/components/ui/form";
import ReportForm1 from "../../../../../components/ReportForm1";
import ReportForm2 from "../../../../../components/ReportForm2";
import ReportForm3 from "../../../../../components/ReportForm3";

import toast from "react-hot-toast";
import Swal from "sweetalert2";
import axios from "../../../../../../api/axios";

const CreateReport = async () => {
  const form = useForm();
  const router = useRouter();
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();

  type FormData = {
    property_name: string;
    property_type: string;
    inspection_id: string;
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
  };

  const INITIAL_REPORT_DATA: FormData = {
    property_name: "",
    property_type: "",
    inspection_id: "",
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

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isLastStep) return next();
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        "/reports/create",
        { ...reportData, images: base64Images },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        Swal.fire({
          title: "Report created successfully",
          text: "You have successfully created a report for this inspection",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Go to Reports",
        }).then((result) => {
          if (result.isConfirmed) {
            router.push("/property-inspector/report");
          }
        });
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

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
                "Submit"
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

export default CreateReport;
