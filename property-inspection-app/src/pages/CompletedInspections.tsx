import { useEffect, useState } from "react";

import { formatDateFn } from "../utils/formatDateFn";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PaginationComponent } from "../components/Pagination";

import axios from "../api/axios";
import toast from "react-hot-toast";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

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

type Inspection = {
  id: number;
  owner_name: string;
  unit_name: string;
  location: string;
  inspection_date: string;
  status: number;
  inspector: Inspector;
};

const CompletedInspections = () => {
  const authHeader = useAuthHeader();
  const [completedInspectionsData, setCompletedInspectionsData] = useState<
    Inspection[]
  >([]);

  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredInspections = completedInspectionsData.filter(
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

  const fetchInspections = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/inspections", { headers });
      if (response) {
        const filteredInspections = response?.data?.data?.inspections.filter(
          (inspection: any) => inspection.status === 4
        );
        setCompletedInspectionsData(filteredInspections);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInspections();
  }, []);

  return (
    <section>
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-5">
        <div className="flex items-center gap-4">
          <ArrowLeft
            className="hover:cursor-pointer"
            color="black"
            onClick={() => history.back()}
          />
          <h2 className="inter-bold text-base md:text-2xl text-black pb-4 md:pb-0">
            Completed Inspections
          </h2>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search here"
            className="w-full md:w-[340px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-3xl text-black text-sm md:text-base placeholder:text-sm md:placeholder:text-base placeholder:inter-bold placeholder:text-black focus:outline-none indent-12 py-2"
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
                  Inspector&apos;s Name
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
                const {
                  id,
                  owner_name,
                  location,
                  status,
                  inspection_date,
                  inspector,
                } = inspection;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {owner_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {location}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {inspector ? inspector?.name : "None"}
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
                      <Link to={`/admin/reports/report/view/${id}`}>
                        <button
                          className={`inter-normal text-[12px] md:text-sm text-black px-4 py-2 rounded-3xl flex items-center gap-1 w-fit bg-[#EAF2ED]`}
                        >
                          View Report
                        </button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
      {completedInspectionsData.length > 10 && (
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
  );
};

export default CompletedInspections;
