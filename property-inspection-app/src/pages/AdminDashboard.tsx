import { useEffect, useState } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useInspectionDetailsModalProps } from "@/hooks/useInspectionDetailsModal";

import { formatDateFn } from "../utils/formatDateFn";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Skeleton } from "@/components/ui/skeleton";
import { PaginationComponent } from "../components/Pagination";

import { IconDotsVertical } from "@tabler/icons-react";

import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { IconX } from "@tabler/icons-react";

type DashboardDataType = {
  revenue?: number;
  completed?: number;
  upcoming?: number;
  inspections?: Inspection;
  properties?: [];
};

type Inspection = {
  id: number;
  owner_name: string;
  inspection_date: string;
  status: number;
  location: string;
  inspector: Inspector;
};

type ActiveInspectionProps = {
  id?: number;
  location?: string;
  owner_name?: string;
  unit_name?: string;
  inspection_date?: string;
  status?: number;
  inspector?: Inspector;
};

type Inspector = {
  id: number;
  name: string;
  first_name: string;
  last_name: string;
  home_address: string;
  phone_number: string;
  email: string;
  created_at: string;
  account_status: number;
  cost_per_inspection: number;
};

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
  inspector: InspectorProps;
  inspection: InspectionProps;
};

const AdminDashboard = () => {
  const authHeader = useAuthHeader();
  const { isModalOpen, onModalClose, onModalOpen } =
    useInspectionDetailsModalProps();
  const [overlay, setOverlay] = useState(false);
  const [isReport, setIsReport] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [adminDashboardData, setAdminDashboardData] =
    useState<DashboardDataType>({});
  const [inspectionsData, setInspectionsData] = useState<Inspection[]>([]);
  const [activeInspection, setActiveInspection] =
    useState<ActiveInspectionProps>({});
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isReportLoading, setIsReportLoading] = useState(false);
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
  };

  const closeReport = () => {
    setIsReport(false);
    setOverlay(false);
  };

  const filteredInspections = inspectionsData.filter(
    (inspection) =>
      inspection.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.inspection_date.includes(searchQuery)
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspections = filteredInspections.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredInspections.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const handleShowInspectionDetailsModal = (inspection: Inspection) => {
    setActiveInspection(inspection);
    onModalOpen();
  };

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/dashboard", { headers });
      if (response) {
        setAdminDashboardData(response?.data?.data);
        setInspectionsData(response?.data?.data?.inspections);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchReportDetails = async (id: number) => {
    setIsReportLoading(true);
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
      // toast.error(error.response.data?.message);
    } finally {
      setIsReportLoading(false);
    }
  };

  const handleViewReportModal = (id: number) => {
    fetchReportDetails(id);
    onModalClose();
    showReport();
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <>
      <div
        onClick={closeReport}
        className={`${overlay ? "dark-overlay z-20" : ""}`}
      ></div>
      <section className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Revenue</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`/icon_money.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                adminDashboardData?.revenue
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in total revenue
            </p>
          </div> */}
          </article>
          <Link to="/properties">
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Total Property
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/house-search.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  adminDashboardData?.properties?.length
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in property registered
            </p>
          </div> */}
            </article>
          </Link>
          <Link to={"/inspections/completed-inspections"}>
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Total Completed Inspection
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/icon_completed.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  adminDashboardData?.completed
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`../arrow-decrease.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              -1% in completed inspection
            </p>
          </div> */}
            </article>
          </Link>
          <Link to="/inspections/upcoming-inspections">
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Total Upcoming Inspection
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/icon_upcoming_event.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  adminDashboardData?.upcoming
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% Upcoming inspection
            </p>
          </div> */}
            </article>
          </Link>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 pb-5">
          <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
            Inspections
          </h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search here"
              className="w-full md:w-[340px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-3xl text-black text-sm md:text-base placeholder:text-sm placeholder:md:text-base placeholder:inter-bold placeholder:text-black focus:outline-none indent-12 py-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-4 top-2 md:top-3">
              <img src="/search.svg" alt="" />
            </span>
          </div>
        </div>
        <div className="relative">
          {isLoading ? (
            <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
              Loading...
            </p>
          ) : filteredInspections && filteredInspections.length === 0 ? (
            <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
              No inspections found
            </p>
          ) : (
            <Table
              className={
                isLoading ||
                (filteredInspections && filteredInspections.length === 0)
                  ? "min-h-96"
                  : "min-h-auto"
              }
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Owner&apos;s Name
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Property Location
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Inspection Date
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedInspections.map((inspection) => {
                  const { id, owner_name, location, inspection_date, status } =
                    inspection;
                  return (
                    <TableRow key={id}>
                      <TableCell className="inter-normal text-black">
                        {owner_name}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {location}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {formatDateFn(inspection_date)}
                      </TableCell>
                      <TableCell>
                        <div
                          className={`inter-normal text-[12px] md:text-sm ${
                            status === 2 || status === 4
                              ? "text-[#008000]"
                              : "text-black"
                          } ${
                            status === 2 || status === 4
                              ? "bg-[#EAF2ED]"
                              : status === 1
                              ? "bg-[#F9F7EA]"
                              : "bg-[#F7E9E9]"
                          } px-4 py-1 rounded-3xl flex items-center gap-3 w-fit`}
                        >
                          <div
                            className={`w-[9px] h-[9px] ${
                              status === 1
                                ? "bg-[#C6AC28]"
                                : status === 2
                                ? "bg-[#2D7F48]"
                                : status === 3
                                ? "bg-[#AE1E1E]"
                                : "bg-[#2D7F48]"
                            } rounded-full`}
                          ></div>
                          {status === 1
                            ? "Pending"
                            : status === 2
                            ? "Approved"
                            : status === 3
                            ? "Rejected"
                            : "Completed"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger>
                            <IconDotsVertical />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="p-3 w-40">
                            <button
                              onClick={() =>
                                handleShowInspectionDetailsModal(inspection)
                              }
                              className="inter-normal text-sm text-black"
                            >
                              View more
                            </button>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                      <Dialog
                        open={isModalOpen}
                        defaultOpen={isModalOpen}
                        onOpenChange={onModalClose}
                        modal
                      >
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="inter-bold text-lg text-black">
                              Inspection Details
                            </DialogTitle>
                            <DialogDescription></DialogDescription>
                          </DialogHeader>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Owner&apos;s Name:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.owner_name ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Property Name:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.unit_name ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Location:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.location ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Inspection Date:
                            <span className="inter-normal text-sm text-black">
                              {formatDateFn(
                                activeInspection.inspection_date ?? "--"
                              )}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Status:
                            <span
                              className={`inter-normal text-sm ${
                                activeInspection.status === 4
                                  ? "text-[#2D7F48]"
                                  : activeInspection.status === 1
                                  ? "text-[#C6AC28]"
                                  : "text-black"
                              }`}
                            >
                              {activeInspection.status === 1
                                ? "Pending"
                                : activeInspection.status === 2
                                ? "Approved"
                                : activeInspection.status === 3
                                ? "Rejected"
                                : "Completed" ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Inspector Name:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.inspector?.name ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Inspector Email:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.inspector?.email ?? "--"}
                            </span>
                          </p>
                          <p className="inter-bold text-base text-black flex justify-between items-center">
                            Inspector Phone:
                            <span className="inter-normal text-sm text-black">
                              {activeInspection.inspector?.phone_number ?? "--"}
                            </span>
                          </p>

                          <button
                            onClick={() =>
                              handleViewReportModal(
                                activeInspection.id as number
                              )
                            }
                            disabled={activeInspection.status !== 4}
                            className={`inter-normal text-sm text-center text-black ${
                              activeInspection.status !== 4 ? "" : "underline"
                            }`}
                          >
                            {activeInspection.status !== 4
                              ? "No report yet"
                              : "View Report"}
                          </button>
                        </DialogContent>
                      </Dialog>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
        {inspectionsData.length > 10 && (
          <div className="pt-5">
            <PaginationComponent
              currentPage={currentPage}
              nPage={nPage}
              numbers={numbers}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )}
      </section>
      {isReport && (
        <>
          <div className="space-y-3 p-8 w-full md:w-1/2 h-screen overflow-hidden overflow-y-auto mx-auto absolute top-0 right-0 left-0 z-20 bg-white rounded-lg report">
            {isReportLoading ? (
              <p className="inter-normal text-sm text-black text-center mt-20">
                Loading report...
              </p>
            ) : !isReportLoading && !reportInfo ? (
              <p className="inter-normal text-sm text-black text-center mt-20">
                No report found
              </p>
            ) : (
              <div className="space-y-3 w-full">
                <div className="flex justify-between items-center">
                  <h2 className="inter-bold text-lg text-black">
                    Property Inspection Report
                  </h2>
                  <button onClick={closeReport}>
                    <IconX />
                  </button>
                </div>
                <h4 className="inter-bold text-base text-black">
                  Basic Information
                </h4>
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
                        {reportInfo?.inspector?.phone_number}
                      </p>
                    </li>
                    <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
                    <li className="grid grid-cols-2 place-content-center gap-8">
                      <p className="inter-bold text-sm md:text-base text-black">
                        Inspectors Name
                      </p>
                      <p className="inter-normal text-[#3E3F3E] text-sm">
                        {reportInfo?.inspector?.name}
                      </p>
                    </li>
                    <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
                    <li className="grid grid-cols-2 place-content-center gap-8">
                      <p className="inter-bold text-sm md:text-base text-black">
                        Inspectors Contact
                      </p>
                      <p className="inter-normal text-[#3E3F3E] text-sm">
                        {reportInfo?.inspector?.phone_number}
                      </p>
                    </li>
                    <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
                    <li className="grid grid-cols-2 place-content-center gap-8">
                      <p className="inter-bold text-sm md:text-base text-black">
                        Inspection Date
                      </p>
                      <p className="inter-normal text-[#3E3F3E] text-sm">
                        {formatDateFn(reportInfo?.inspection?.first_date)}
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
            )}
          </div>
        </>
      )}
    </>
  );
};

export default AdminDashboard;
