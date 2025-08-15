import { useEffect, useState } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "../utils/formatDateFn";

import { PaginationComponent } from "../components/Pagination";

import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

type InspectedPropertiesProps = {
  id: number;
  images: string;
  unit_name: string;
  location: string;
  inspector_id: string;
  first_date: string;
  status: number;
};

const InspectedProperties = () => {
  const authHeader = useAuthHeader();
  const [isLoading, setIsLoading] = useState(false);
  const [totalPropertiesInspected, setTotalPropertiesInspected] = useState<
    InspectedPropertiesProps[]
  >([]);

  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTotalPropertiesInspected = totalPropertiesInspected.filter(
    (property) =>
      property.unit_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedTotalPropertiesInspected =
    filteredTotalPropertiesInspected.slice(firstindex, lastIndex);
  const nPage = Math.ceil(
    filteredTotalPropertiesInspected.length / recordsPerPage
  );
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchTotalPropertiesInspected = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        "/request/request-history-propertymanager",
        { headers }
      );
      if (response) {
        const filteredProperties = response?.data?.data?.history.filter(
          (property: any) => property.status === 4
        );
        setTotalPropertiesInspected(filteredProperties);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTotalPropertiesInspected();
  }, []);

  return (
    <section>
      <div className="relative">
        <input
          type="text"
          placeholder="Search here"
          className="w-full md:w-[290px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-[#1d1919] rounded-2xl text-sm placeholder:text-sm md:text-base placeholder:md:text-base placeholder:inter-bold text-black placeholder:text-black focus:outline-none indent-12 py-2"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="absolute left-4 top-2 md:top-3">
          <img src="/search.svg" alt="" className="w-full" />
        </span>
      </div>
      <h1 className="inter-bold text-lg md:text-2xl text-black py-4">
        Inspected Properties
      </h1>
      <div>
        {isLoading ? (
          <div className="h-auto w-fit mt-20 mx-auto">
            <div className="loader"></div>
          </div>
        ) : filteredTotalPropertiesInspected &&
          filteredTotalPropertiesInspected.length === 0 ? (
          <p className="inter-bold text-sm text-black w-auto h-auto flex justify-center mt-20">
            No inspected properties found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedTotalPropertiesInspected.map((request) => {
              const { id, images, unit_name, location, status, first_date } =
                request;
              const imageUrls = images.split(";").filter((url) => url !== "");
              return (
                <Link key={id} to={`/inspection/property/${id}`}>
                  <article className="w-auto h-auto rounded-md pb-2 border-[1px] border-[#C3C3C3] shadow-md hover:cursor-pointer">
                    <div>
                      {images == "" || images === ";" ? (
                        <img
                          src={"/No-Image-Placeholder.svg"}
                          alt="No image available"
                          className="w-full h-40 object-cover"
                        />
                      ) : (
                        <img
                          src={imageUrls[0]}
                          alt="No image available"
                          className="w-full h-40"
                        />
                      )}
                    </div>
                    <h2 className="inter-bold text-lg md:text-2xl text-black p-2">
                      {unit_name}
                    </h2>
                    <ul className="flex items-center justify-between px-2">
                      <li className="flex items-center gap-1">
                        <span>
                          <img src="/location.svg" alt="" />
                        </span>
                        <p className="inter-normal text-[10px] md:text-[12.5px] text-black">
                          {location.length > 12
                            ? location.substring(0, 12) + "..."
                            : location}
                        </p>
                      </li>
                      <li className="flex items-center gap-1">
                        <span>
                          <img src="/date.svg" alt="" />
                        </span>
                        <p className="inter-normal text-[10px] md:text-[12.5px] text-black">
                          {formatDateFn(first_date)}
                        </p>
                      </li>
                      <li className="flex items-center gap-1">
                        <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                        <p className="inter-normal text-[12px] md:text-sm text-black">
                          {status === 1
                            ? "Pending"
                            : status === 2
                            ? "Approved"
                            : status === 3
                            ? "Rejected"
                            : "Completed"}
                        </p>
                      </li>
                    </ul>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
        {totalPropertiesInspected.length > 6 && (
          <div className="pt-5">
            <PaginationComponent
              currentPage={currentPage}
              nPage={nPage}
              numbers={numbers}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default InspectedProperties;
