import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import Report from "../components/Report";
import { useDialog } from "@/hooks/useDialog";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import toast, { Toaster } from "react-hot-toast";

import axios from "../api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { format } from "date-fns";
import { formatDateFn } from "@/utils/formatDateFn";
import { ArrowLeft } from "lucide-react";

type RequestHistoryDetailsProp = {
  id: number;
  user_id: number;
  images: string;
  unit_name: string;
  location: string;
  inspector_id: number;
  first_date: Date;
  second_date: Date;
  created_at: Date;
  user: UserProps;
  inspector: InspectorProps;
};

type InspectorProps = {
  name: string;
  phone_number: string;
};

type UserProps = {
  first_name: string;
  last_name: string;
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
  inspector: InspectorProps;
  inspection: InspectionProps;
};

const RequestDetails = () => {
  const authHeader = useAuthHeader();
  const { id } = useParams();
  const { isOpen, onClose, onOpen } = useDialog();
  const [isReport, setIsReport] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [requestHistoryDetails, setRequestHistoryDetails] = useState<
    RequestHistoryDetailsProp[]
  >([]);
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
    inspector: {
      name: "",
      phone_number: "",
    },
    inspection: {
      first_date: "",
    },
  });

  const showReport = () => {
    setOverlay(true);
    setIsReport(true);
    onClose();
  };

  const closeReport = () => {
    setIsReport(false);
    setOverlay(false);
  };

  const formatDate = (date: Date | null) => {
    return date ? format(date, "dd/MM/yyyy") : null;
  };

  const fetchRequestDetails = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/request/upcoming-inspection/${id}`, {
        headers,
      });
      setRequestHistoryDetails(response?.data?.data?.upcoming_inspections);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchReportDetails = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        `/request/getreportfrominspection/${id}`,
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

  useEffect(() => {
    fetchRequestDetails();
    fetchReportDetails();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <main className="relative">
        <div
          onClick={closeReport}
          className={`${overlay ? "dark-overlay z-20" : ""}`}
        ></div>
        <section className="w-full min-h-screen bg-white p-2 md:p-5 h-screen overflow-hidden overflow-y-auto">
          <div className="flex justify-end w-full py-4">
            <UserInfo />
          </div>
          <MobileMenu />
          <div className="flex items-center gap-4 ">
            <ArrowLeft
              className="md:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h1 className="inter-bold text-lg md:text-2xl text-black py-4">
              Property
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {requestHistoryDetails.map((item) => {
              const { id, images } = item;
              const imageUrls = images.split(";").filter((url) => url !== "");
              return (
                <>
                  {images === "" || images === ";" ? (
                    <>
                      <div>
                        <img
                          src={"../../No-Image-Placeholder.svg"}
                          alt="No image available"
                          className="w-full"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        key={id}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
                      >
                        {imageUrls.map((image, index) => {
                          return (
                            <div key={index}>
                              <img
                                src={image}
                                alt="No image available"
                                className="w-full"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </>
              );
            })}
            <div className="w-full pb-6 md:pb-0">
              {isLoading ? (
                <div className="absolute h-screen w-fit right-0 left-0 mx-auto text-center mt-40">
                  <div className="loader"></div>
                </div>
              ) : (
                requestHistoryDetails.map((item) => {
                  const {
                    id,
                    unit_name,
                    location,
                    inspector_id,
                    first_date,
                    created_at,
                    user,
                    inspector,
                  } = item;
                  return (
                    <div key={id}>
                      <h1 className="inter-bold text-black text-lg md:text-2xl">
                        {unit_name}
                      </h1>
                      <p className="inter-normal text-base md:text-lg text-black py-3">
                        {location}
                      </p>
                      <p className="inter-normal text-black">
                        Inspection Details
                      </p>
                      <span className="block h-[1px] w-full mx-auto bg-[#C3C3C3]"></span>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 md:gap-4 py-6 w-full">
                        <li className="inter-normal text-[12px] md:text-sm text-black flex items-center gap-2">
                          <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                          Requested {formatDateFn(created_at)}
                        </li>
                        <li className="inter-normal text-[12px] md:text-sm text-black flex items-center gap-2">
                          <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                          Inspected {formatDateFn(first_date)}
                        </li>
                        <li className="inter-normal text-[12px] md:text-sm text-black flex items-center gap-2">
                          <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                          {inspector_id === 0
                            ? "No inspector assigned yet"
                            : `${inspector?.name}`}
                        </li>
                        <li className="inter-normal text-[12px] md:text-sm text-black flex items-center gap-2">
                          <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                          {inspector?.phone_number}
                        </li>
                      </ul>
                      <button
                        onClick={onOpen}
                        className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-10 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center"
                      >
                        View Report
                      </button>
                      <Dialog
                        open={isOpen}
                        onOpenChange={onClose}
                        defaultOpen={isOpen}
                        modal
                      >
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="inter-bold text-lg text-black">
                              Property Inspection Report
                            </DialogTitle>
                          </DialogHeader>
                          <p className="inter-normal text-sm text-black">
                            Date: {formatDate(created_at)}
                          </p>
                          <h4 className="inter-bold text-sm text-black">
                            Dear {`${user?.first_name} ${user?.last_name}`},
                          </h4>
                          <p className="inter-normal text-black text-sm">
                            Thank you for choosing Inspector Pro to provide a
                            Property Inspection Report for {location}. We
                            appreciate your trust in our expertise and we assure
                            that we have carried out a thorough inspection
                            according to the terms of your request on{" "}
                            {formatDateFn(first_date)}
                          </p>

                          <button
                            onClick={showReport}
                            className="bg-[#2D7F48] px-4 py-1 w-fit rounded text-white text-sm inter-bold"
                          >
                            Inspection Report
                          </button>
                          <p className="inter-normal text-black text-sm">
                            Thank you once again for choosing Inspector Pro. We
                            hope that our inspection of your property is
                            considered satisfactory.
                          </p>
                          <p className="inter-normal text-black text-sm">
                            Please don’t hesitate to contact us if you have any
                            further questions regarding the inspection report or
                            any aspect of our service.
                          </p>
                          <p className="inter-normal text-black text-sm">
                            Best regards,
                          </p>
                          <p className="inter-normal text-black text-sm">
                            {inspector?.name}
                          </p>
                        </DialogContent>
                      </Dialog>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          {isReport && (
            <Report
              report_id={reportInfo?.id as string}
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
              closeReport={closeReport}
            />
          )}
        </section>
      </main>
    </>
  );
};

export default RequestDetails;
