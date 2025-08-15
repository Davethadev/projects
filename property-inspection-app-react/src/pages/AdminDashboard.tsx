import { useEffect, useState } from "react";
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
} from "@/components/ui/dialog";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Skeleton } from "@/components/ui/skeleton";
import { PaginationComponent } from "@/components/Pagination";
import { useGlobalContext } from "@/context/UserContext";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileAdminSidebar } from "@/components/MobileAdminSidebar";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";
import { useInspectionDetailsModalProps } from "@/hooks/useInspectionDetailsModal";
import { formatDateFn } from "@/utils/formatDateFn";
import { AlignCenter } from "lucide-react";
import { IconDotsVertical } from "@tabler/icons-react";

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

const AdminDashboard = () => {
  const authHeader = useAuthHeader();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const { isModalOpen, onModalClose, onModalOpen } =
    useInspectionDetailsModalProps();
  const { onSheetOpen } = useSheet();
  const [isLoading, setIsLoading] = useState(false);
  const [adminDashboardData, setAdminDashboardData] =
    useState<DashboardDataType>({});
  const [inspectionsData, setInspectionsData] = useState<Inspection[]>([]);
  const [activeInspection, setActiveInspection] =
    useState<ActiveInspectionProps>({});
  const [searchQuery, setSearchQuery] = useState<string>("");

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

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <MobileAdminSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <h1 className="text-lg md:text-2xl text-black inter-normal w-full">
            Good Day
          </h1>
          <div className="lg:hidden flex items-center justify-end gap-4 w-full">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Revenue</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_money.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {adminDashboardData?.revenue ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in total revenue
            </p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Property</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../house-search.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {adminDashboardData?.properties?.length ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in property registered
            </p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Completed Inspection
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_completed.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {adminDashboardData?.completed ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-decrease.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              -1% in completed inspection
            </p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Upcoming Inspection
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_upcoming_event.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {adminDashboardData?.upcoming ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% Upcoming inspection
            </p>
          </div> */}
          </article>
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
              <img src="../search.svg" alt="" />
            </span>
          </div>
        </div>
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
                Owner's Name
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
          <TableBody className="relative h-full">
            {isLoading ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                Loading...
              </p>
            ) : filteredInspections && filteredInspections.length === 0 ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                No inspections found
              </p>
            ) : (
              paginatedInspections.map((inspection) => {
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
                      <DropdownMenu>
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
                        </DialogHeader>
                        <p className="inter-bold text-base text-black flex justify-between items-center">
                          Owner's Name:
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
                            {activeInspection.inspection_date ?? "--"}
                          </span>
                        </p>
                        <p className="inter-bold text-base text-black flex justify-between items-center">
                          Status:
                          <span className="inter-normal text-sm text-black">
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
                      </DialogContent>
                    </Dialog>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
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
    </>
  );
};

export default AdminDashboard;
