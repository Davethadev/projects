import { useEffect, useState } from "react";
import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";

// import { IconDotsVertical } from "@tabler/icons-react";
import { PaginationComponent } from "@/components/Pagination";

// import { FieldValues, useForm } from "react-hook-form";

import { useGlobalContext } from "@/context/UserContext";
import { UserInfo } from "@/components/UserInfo";
import { MobileInspectorSidebar } from "@/components/MobileInspectorSidebar";
import { MobileMenu } from "@/components/MobileMenu";
import { Skeleton } from "@/components/ui/skeleton";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";
import { formatDateFn } from "@/utils/formatDateFn";

import { AlignCenter } from "lucide-react";

type DashboardDataProps = {
  revenue?: number;
  completed?: number;
  upcoming?: number;
  inspections?: [];
};

type InspectionsDataProps = {
  id: number;
  owner_name: string;
  location: string;
  inspection_date: string;
  status: number;
};

const Dashboard = () => {
  const authHeader = useAuthHeader();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const { onSheetOpen } = useSheet();
  const [isLoading, setIsLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState<DashboardDataProps>({});
  const [inspectionsData, setInspectionsData] = useState<
    InspectionsDataProps[]
  >([]);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredInspections = inspectionsData.filter(
    (inspection) =>
      inspection.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.inspection_date.includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspections = filteredInspections.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredInspections.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm();

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/inspector/dashboard", { headers });
      setDashboardData(response?.data?.data);
      setInspectionsData(response?.data?.data?.inspections);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <MobileInspectorSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between py-4 w-full relative">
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
                <img src={`./icon_money.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                dashboardData?.revenue
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src="./arrow-increase.svg" alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black"></p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Request</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`./house-search.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                dashboardData?.inspections?.length
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src="./arrow-increase.svg" alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black"></p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Completed</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`./icon_completed.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                dashboardData?.completed
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src="./arrow-increase.svg" alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black"></p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Upcoming Inspection
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`./icon_upcoming_event.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                dashboardData?.upcoming
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src="./arrow-increase.svg" alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black"></p>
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
              className="w-full md:w-[340px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-3xl text-sm md:text-base placeholder:text-sm md:placeholder:text-base text-black placeholder:inter-bold placeholder:text-black focus:outline-none indent-12 py-2"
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
              {/* <TableHead className="inter-bold text-sm md:text-base text-black">
                Action
              </TableHead> */}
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
              paginatedInspections.map((item) => {
                const { id, owner_name, location, inspection_date, status } =
                  item;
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
                    {/* <TableCell>
                      <Dialog>
                        <DialogTrigger>
                          <button>
                            <IconDotsVertical />
                          </button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="inter-bold text-xl text-black">
                              Add a comment
                            </DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex items-center gap-3 pt-24">
                              <input
                                type="text"
                                placeholder="Type a message"
                                className="w-full h-[45px] rounded-sm border-[1px] border-[#EAF2ED] inter-normal text-sm text-black placeholder:inter-normal placeholder:text-black placeholder:text-sm focus:outline-none shadow-sm indent-4 bg-white"
                                {...register("message", {})}
                              />
                              <button>
                                <svg
                                  width="52"
                                  height="53"
                                  viewBox="0 0 52 53"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M7.03767 5.3752C5.24924 4.52092 3.28438 6.1552 3.79509 8.06992L7.53909 22.0598C7.63292 22.4114 7.82798 22.7277 8.10004 22.9693C8.3721 23.211 8.70917 23.3675 9.06938 23.4192L27.4254 26.0415C27.9565 26.1158 27.9565 26.8846 27.4254 26.9608L9.07124 29.5812C8.71103 29.6329 8.37396 29.7894 8.1019 30.0311C7.82984 30.2727 7.63478 30.589 7.54095 30.9406L3.79509 44.9379C3.28438 46.8508 5.24924 48.4851 7.03767 47.6326L46.9625 28.5988C48.7249 27.7593 48.7249 25.2485 46.9625 24.4072L7.03767 5.3752Z"
                                    fill="#2D7F48"
                                  />
                                </svg>
                              </button>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </TableCell> */}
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

export default Dashboard;
