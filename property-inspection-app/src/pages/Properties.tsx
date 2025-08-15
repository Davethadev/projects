import { useEffect, useState } from "react";

// import { formatDateFn } from "../utils/formatDateFn";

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

type Property = {
  id: number;
  unit_name: string;
  location: string;
  property_type: string;
  created_at: string;
  //   inspector: Inspector;
};

const Properties = () => {
  const authHeader = useAuthHeader();
  const [properties, setProperties] = useState<Property[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProperties = properties.filter(
    (property) =>
      property.unit_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.property_type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedProperties = filteredProperties.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredProperties.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/dashboard", { headers });
      if (response) {
        setProperties(response?.data?.data?.properties);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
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
            All Properties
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
        ) : filteredProperties && filteredProperties.length === 0 ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            No properties found
          </p>
        ) : (
          <Table
            className={
              isLoading ||
              (filteredProperties && filteredProperties.length === 0)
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
                  Property Location
                </TableHead>
                {/* <TableHead className="inter-bold text-sm md:text-base text-black">
                  Property Type
                </TableHead> */}
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Date added
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedProperties.map((property) => {
                const { id, unit_name, location, created_at } = property;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {unit_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {location}
                    </TableCell>
                    {/* <TableCell className="inter-normal text-black">
                      {property_type}
                    </TableCell> */}
                    <TableCell className="inter-normal text-black">
                      {created_at.slice(0, 10)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
      {properties.length > 10 && (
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

export default Properties;
