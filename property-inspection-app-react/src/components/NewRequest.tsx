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

import { useEffect, useState } from "react";

import toast, { Toaster } from "react-hot-toast";
import { formatDateFn } from "@/utils/formatDateFn";

import { PaginationComponent } from "@/components/Pagination";

type NewRequestsProps = {
  id: number;
  unit_name: string;
  owner_name: string;
  inspection_date: string;
  location: string;
  properties: PropertiesDataProps[];
};

type PropertiesDataProps = {
  unit_name: string;
};

type SearchProps = {
  searchQuery: string;
};

const NewRequest = ({ searchQuery }: SearchProps) => {
  const authHeader = useAuthHeader();
  const [isLoading, setIsLoading] = useState(false);
  const [newRequests, setNewRequests] = useState<NewRequestsProps[]>([]);

  const filteredRequests = newRequests.filter(
    (request) =>
      request.unit_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.inspection_date.includes(searchQuery) ||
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
      const response = await axios.get("/inspector/dashboard", { headers });
      setNewRequests(response?.data?.data?.inspections);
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
              : "min-h-full"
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
            </TableRow>
          </TableHeader>
          <TableBody className="relative h-full">
            {isLoading ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                Loading...
              </p>
            ) : filteredRequests && filteredRequests.length === 0 ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                No new inspection requests found
              </p>
            ) : (
              paginatedRequests.map((request) => {
                const { id, unit_name, owner_name, inspection_date, location } =
                  request;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {unit_name ?? unit_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {owner_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {location}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {formatDateFn(inspection_date)}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
        {newRequests.length > 10 && (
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

export default NewRequest;
