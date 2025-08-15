import { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import toast, { Toaster } from "react-hot-toast";
import { formatDateFn } from "@/utils/formatDateFn";

import { PaginationComponent } from "@/components/Pagination";

type RequestHistoryProps = {
  id: number;
  unit_name: string;
  user_id: string;
  location: string;
  first_date: string;
  status: number;
  user: UserProps;
};

type UserProps = {
  first_name: string;
  last_name: string;
};

type SearchProps = {
  searchQuery: string;
};

const ReqHistory = ({ searchQuery }: SearchProps) => {
  const authHeader = useAuthHeader();
  const [isLoading, setIsLoading] = useState(false);
  const [requestHistory, setRequestHistory] = useState<RequestHistoryProps[]>(
    []
  );

  const filteredRequests = requestHistory.filter(
    (request) =>
      request.user.first_name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      request.user.last_name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      request.unit_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedRequests = filteredRequests.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredRequests.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/inspector/request-history", {
        headers,
      });
      setRequestHistory(response?.data?.data?.history);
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
      <section className="pt-4">
        <Table
          className={
            isLoading || (filteredRequests && filteredRequests.length === 0)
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
            ) : filteredRequests && filteredRequests.length === 0 ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                No requests found
              </p>
            ) : (
              paginatedRequests.map((item) => {
                const { id, unit_name, user, location, first_date, status } =
                  item;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {unit_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">{`${user.first_name} ${user.last_name}`}</TableCell>
                    <TableCell className="inter-normal text-black">
                      {location}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {formatDateFn(first_date)}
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
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
        {requestHistory.length > 10 && (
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

export default ReqHistory;
