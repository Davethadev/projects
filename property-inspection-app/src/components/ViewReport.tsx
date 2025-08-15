import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "@/utils/formatDateFn";

import Swal from "sweetalert2";
import axios from "../api/axios";
import toast from "react-hot-toast";

import SharePDF from "./SharePDF";
import DownloadPDF from "./DownloadPDF";

type InspectorProps = {
  name: string;
  phone_number: string;
};

type OwnerProps = {
  name: string;
  home_address: string;
  phone_number: string;
};

type InspectionProps = {
  first_date: Date | string;
};

type ReportInfoProps = {
  id: string;
  property_name: string;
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
  inspector: InspectorProps;
  inspection: InspectionProps;
  otherStyles?: string;
};

const ViewReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const authHeader = useAuthHeader();
  const [, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ownerDetails, setOwnerDetails] = useState<OwnerProps>({
    name: "",
    home_address: "",
    phone_number: "",
  });

  const [reportInfo, setReportInfo] = useState<ReportInfoProps>({
    id: "",
    property_name: "",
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
    inspector: {
      name: "",
      phone_number: "",
    },
    inspection: {
      first_date: "",
    },
  });

  const fetchReportDetails = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/getreportfrominspection/${id}`,
        {},
        {
          headers,
        }
      );
      setOwnerDetails(response?.data?.data?.owner);
      setReportInfo(response?.data?.data?.report);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const approveReport = async () => {
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/admin/approvereport/${id}`, {
        headers,
      });
      if (response?.data?.status) {
        setReportInfo({ ...reportInfo, is_approved: "1" });
        // toast.success(response.data?.message);
        Swal.fire({
          title: response.data?.message,
          text: "You have successfully approved the report for this inspection",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Go back to Reports",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/admin/reports");
          }
        });
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchReportDetails();
  }, []);

  return (
    <>
      <div className="space-y-3 w-full">
        <div className="flex justify-between items-center">
          <h2 className="inter-bold text-lg text-black">
            Property Inspection Report
          </h2>
          <div className="flex items-center gap-3">
            <button
              disabled={reportInfo?.is_approved == "1"}
              onClick={() => navigate(`/admin/reports/report/edit/${id}`)}
              className={`w-full h-8 md:w-28 border-[1px] ${
                reportInfo?.is_approved == "1"
                  ? "border-[#ebebeb]"
                  : "border-black"
              } px-3 inter-normal ${
                reportInfo?.is_approved == "1" ? "text-gray-400" : "text-black"
              } rounded-md text-sm`}
            >
              Edit
            </button>
            <button
              disabled={reportInfo?.is_approved == "1"}
              onClick={approveReport}
              className={`${
                reportInfo?.is_approved == "1" ? "bg-[#ebebeb]" : "bg-[#2D7F48]"
              } w-full h-8 md:w-28 px-3 inter-normal ${
                reportInfo?.is_approved == "1" ? "text-gray-400" : "text-white"
              } rounded-md text-sm flex justify-center items-center`}
            >
              {isSubmitting ? (
                <div className="flex justify-center">
                  <img src="/spinner.svg" alt="" />
                </div>
              ) : (
                "Approve"
              )}
            </button>
          </div>
        </div>
        <h4 className="inter-bold text-base text-black">Basic Information</h4>
        <div>
          <ul className="space-y-2">
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Property Name
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.property_name}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Client Name
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {ownerDetails?.name}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Clients Location
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {ownerDetails?.home_address}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Client Contact
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo.inspector?.phone_number}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Inspectors Name
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo.inspector?.name}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Inspectors Contact
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo.inspector?.phone_number}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Inspection Date
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {formatDateFn(reportInfo.inspection?.first_date)}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Report Date
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {formatDateFn(reportInfo?.created_at)}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
          </ul>
        </div>
        <h4 className="inter-bold text-base text-black py-4">Report</h4>
        <div className="pb-12">
          <ul className="space-y-2">
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Door accessing apartment
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.door_accessing_property == "1"
                  ? "Excellent performance"
                  : reportInfo?.door_accessing_property == "2"
                  ? "Satisfactory"
                  : reportInfo?.door_accessing_property == "3"
                  ? "Not satisfactory"
                  : reportInfo?.door_accessing_property == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Stairway leading to the apartment
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.stairway == "1"
                  ? "Excellent performance"
                  : reportInfo?.stairway == "2"
                  ? "Satisfactory"
                  : reportInfo?.stairway == "3"
                  ? "Not satisfactory"
                  : reportInfo?.stairway == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                All door hinges
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.door_hinges == "1"
                  ? "Excellent performance"
                  : reportInfo?.door_hinges == "2"
                  ? "Satisfactory"
                  : reportInfo?.door_hinges == "3"
                  ? "Not satisfactory"
                  : reportInfo?.door_hinges == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                All door locks
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.door_locks == "1"
                  ? "Excellent performance"
                  : reportInfo?.door_locks == "2"
                  ? "Satisfactory"
                  : reportInfo?.door_locks == "3"
                  ? "Not satisfactory"
                  : reportInfo?.door_locks == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Conduit wiring bye-passed
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.conduit_wiring == "1"
                  ? "Excellent performance"
                  : reportInfo?.conduit_wiring == "2"
                  ? "Satisfactory"
                  : reportInfo?.conduit_wiring == "3"
                  ? "Not satisfactory"
                  : reportInfo?.conduit_wiring == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Electricals
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.electrical == "1"
                  ? "Excellent performance"
                  : reportInfo?.electrical == "2"
                  ? "Satisfactory"
                  : reportInfo?.electrical == "3"
                  ? "Not satisfactory"
                  : reportInfo?.electrical == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Conduit plumbing bye-passed
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">{}</p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Plumbing piping leakages
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.plumbing_leakage == "1"
                  ? "Excellent performance"
                  : reportInfo?.plumbing_leakage == "2"
                  ? "Satisfactory"
                  : reportInfo?.plumbing_leakage == "3"
                  ? "Not satisfactory"
                  : reportInfo?.plumbing_leakage == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Kitchen sink
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.kitchen_sink == "1"
                  ? "Excellent performance"
                  : reportInfo?.kitchen_sink == "2"
                  ? "Satisfactory"
                  : reportInfo?.kitchen_sink == "3"
                  ? "Not satisfactory"
                  : reportInfo?.kitchen_sink == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Kitchen slab
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.kitchen_slab == "1"
                  ? "Excellent performance"
                  : reportInfo?.kitchen_slab == "2"
                  ? "Satisfactory"
                  : reportInfo?.kitchen_slab == "3"
                  ? "Not satisfactory"
                  : reportInfo?.kitchen_slab == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Kitchen cabinet
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">{}</p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Entire tiling /flooring
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.flooring == "1"
                  ? "Excellent performance"
                  : reportInfo?.flooring == "2"
                  ? "Satisfactory"
                  : reportInfo?.flooring == "3"
                  ? "Not satisfactory"
                  : reportInfo?.flooring == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Windows and net in the apartment
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.windows_nets == "1"
                  ? "Excellent performance"
                  : reportInfo?.windows_nets == "2"
                  ? "Satisfactory"
                  : reportInfo?.windows_nets == "3"
                  ? "Not satisfactory"
                  : reportInfo?.windows_nets == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Ceiling/POP
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.ceiling_pop == "1"
                  ? "Excellent performance"
                  : reportInfo?.ceiling_pop == "2"
                  ? "Satisfactory"
                  : reportInfo?.ceiling_pop == "3"
                  ? "Not satisfactory"
                  : reportInfo?.ceiling_pop == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Bathtubs/baths
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.bathtubs == "1"
                  ? "Excellent performance"
                  : reportInfo?.bathtubs == "2"
                  ? "Satisfactory"
                  : reportInfo?.bathtubs == "3"
                  ? "Not satisfactory"
                  : reportInfo?.bathtubs == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Rooms wardrobes and cabinet
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.rooms_bedrooms_cabinet == "1"
                  ? "Excellent performance"
                  : reportInfo?.rooms_bedrooms_cabinet == "2"
                  ? "Satisfactory"
                  : reportInfo?.rooms_bedrooms_cabinet == "3"
                  ? "Not satisfactory"
                  : reportInfo?.rooms_bedrooms_cabinet == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Paintings
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.paintings == "1"
                  ? "Excellent performance"
                  : reportInfo?.paintings == "2"
                  ? "Satisfactory"
                  : reportInfo?.paintings == "3"
                  ? "Not satisfactory"
                  : reportInfo?.paintings == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Overall Grade
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.overall == "1"
                  ? "Excellent performance"
                  : reportInfo?.overall == "2"
                  ? "Satisfactory"
                  : reportInfo?.overall == "3"
                  ? "Not satisfactory"
                  : reportInfo?.overall == "4"
                  ? "Inapplicable"
                  : "--"}
              </p>
            </li>
            <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
            <li className="grid grid-cols-2 place-content-center gap-8">
              <p className="inter-bold text-sm md:text-base text-black">
                Summary
              </p>
              <p className="inter-normal text-[#3E3F3E] text-sm">
                {reportInfo?.summary}
              </p>
            </li>
          </ul>
        </div>
      </div>
      <DownloadPDF
        property_name={reportInfo?.property_name}
        summary={reportInfo?.summary}
        client_name={ownerDetails?.name}
        client_location={ownerDetails?.home_address}
        client_contact={ownerDetails?.phone_number}
        inspector_name={reportInfo.inspector?.name}
        inspector_contact={reportInfo.inspector?.phone_number}
        inspection_date={reportInfo.inspection?.first_date}
        report_date={reportInfo?.created_at}
        door_accessing_property={reportInfo?.door_accessing_property}
        stairway={reportInfo?.stairway}
        door_hinges={reportInfo?.door_hinges}
        door_locks={reportInfo?.door_locks}
        conduit_wiring={reportInfo?.conduit_wiring}
        plumbing_leakage={reportInfo?.plumbing_leakage}
        flooring={reportInfo?.flooring}
        electrical={reportInfo?.electrical}
        kitchen_sink={reportInfo?.kitchen_sink}
        kitchen_slab={reportInfo?.kitchen_slab}
        paintings={reportInfo?.paintings}
        windows_nets={reportInfo?.windows_nets}
        ceiling_pop={reportInfo?.ceiling_pop}
        bathtubs={reportInfo?.bathtubs}
        rooms_bedrooms_cabinet={reportInfo?.rooms_bedrooms_cabinet}
        overall={reportInfo?.overall}
        otherStyles="w-full bg-gray-100 md:w-[360px] h-10 text-black"
      />
      <SharePDF reportData={reportInfo} ownerDetails={ownerDetails} />
    </>
  );
};

export default ViewReport;
