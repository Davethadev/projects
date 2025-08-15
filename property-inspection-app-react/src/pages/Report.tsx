import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PaginationComponent } from "@/components/Pagination";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileInspectorSidebar } from "@/components/MobileInspectorSidebar";
import { useGlobalContext } from "../context/UserContext";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";

import { formatDateFn } from "@/utils/formatDateFn";
import { AlignCenter, ArrowLeft } from "lucide-react";

type ReportsDataType = {
  id: number;
  property_name: string;
  overall: number;
  inspection: InspectionProps;
  owner: OwnerProps;
};

type InspectionProps = {
  first_date: string;
};

type OwnerProps = {
  name: string;
  first_name: string;
  last_name: string;
};

const Report = () => {
  const authHeader = useAuthHeader();
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [reportsData, setReportsData] = useState<ReportsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredReports = reportsData.filter(
    (report) =>
      report.owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.property_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.inspection.first_date.includes(searchQuery)
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 3;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedReports = filteredReports.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredReports.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/reports/getreports", { headers });
      if (response?.data?.status) {
        setReportsData(response?.data?.data);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <MobileInspectorSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              Report
            </h2>
          </div>
          <div className="lg:hidden flex items-center gap-4">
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-10">
          <div className="relative">
            <input
              type="text"
              placeholder="Search here"
              className="w-full md:w-[290px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-2xl text-black placeholder:inter-bold placeholder:text-sm md:placeholder:text-base placeholder:text-black focus:outline-none indent-12 py-2 order-1"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-4 top-3">
              <img src="../search.svg" alt="" />
            </span>
          </div>
          <Link to={"/report/create"}>
            <button className="bg-[#2D7F48] w-full h-10 md:w-fit px-6 inter-normal text-white text-sm md:text-base rounded-md mt-4 md:mt-0 order-2">
              Create a Report
            </button>
          </Link>
        </div>
        <div className="pt-2">
          <Table
            className={
              isLoading || (filteredReports && filteredReports.length === 0)
                ? "min-h-96"
                : "min-h-auto"
            }
          >
            <TableHeader>
              <TableRow>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Property Name
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Owner's Name
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Inspection Date
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Result
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Download Report
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="relative h-full">
              {isLoading ? (
                <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                  Loading...
                </p>
              ) : filteredReports && filteredReports.length === 0 ? (
                <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                  No reports found
                </p>
              ) : (
                paginatedReports?.map((report) => {
                  const { id, property_name, overall, inspection, owner } =
                    report;
                  return (
                    <TableRow key={id}>
                      <TableCell className="inter-normal text-black">
                        {property_name}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {owner?.name}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {formatDateFn(inspection?.first_date)}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        <div
                          className={`inter-bold text-[12px] md:text-sm text-black ${
                            overall === 1 || overall === 2
                              ? "bg-[#EAF2ED]"
                              : "bg-red-100"
                          } px-4 py-2 rounded-3xl flex items-center gap-3 w-fit`}
                        >
                          <div
                            className={`w-[9px] h-[9px] ${
                              overall === 1 || overall === 2
                                ? "bg-[#2D7F48]"
                                : "bg-red-400"
                            } rounded-full`}
                          ></div>
                          {overall === 1
                            ? "Excellent Performance"
                            : overall === 2
                            ? "Satisfactory"
                            : overall === 3
                            ? "Not satisfactory"
                            : "Inapplicable"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Link to={`/report/download/${id}`} target="_blank">
                          <div
                            className={`inter-normal text-[12px] md:text-sm text-black px-4 py-2 rounded-3xl flex items-center gap-1 w-fit bg-[#EAF2ED]`}
                          >
                            <div className="w-4">
                              <img src="../icon_download.svg" alt="" />
                            </div>
                            Download
                          </div>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        {reportsData.length > 10 && (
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

export default Report;
