"use client";

import { useEffect, useState } from "react";
import { getSession } from "../../lib/getSession";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "../utils/formatDateFn";

import { PaginationComponent } from "../components/Pagination";

import Link from "next/link";
import axios from "../../api/axios";
import toast from "react-hot-toast";

type RequestHistoryProps = {
  id: number;
  images: string;
  unit_name: string;
  location: string;
  inspector_id: string;
  first_date: string;
  status: number;
};

type SearchProps = {
  searchQuery: string;
};

const RequestHistory = async ({ searchQuery }: SearchProps) => {
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
  const [isLoading, setIsLoading] = useState(false);
  const [requestHistory, setRequestHistory] = useState<RequestHistoryProps[]>(
    []
  );

  const filteredRequestHistory = requestHistory.filter((request) =>
    request.unit_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedRequestHistory = filteredRequestHistory.slice(
    firstindex,
    lastIndex
  );
  const nPage = Math.ceil(filteredRequestHistory.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchRequestHistory = async () => {
    setIsLoading(true);
    console.log(session);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        "/request/request-history-propertymanager",
        { headers }
      );
      setRequestHistory(response?.data?.data?.history);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRequestHistory();
  }, []);

  return (
    <section>
      {isLoading ? (
        <div className="h-auto w-fit mt-20 mx-auto">
          <div className="loader"></div>
        </div>
      ) : filteredRequestHistory && filteredRequestHistory.length === 0 ? (
        <p className="inter-bold text-sm text-black w-auto h-auto flex justify-center mt-20">
          No inspection requests found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedRequestHistory.map((request) => {
            const { id, images, unit_name, location, status, first_date } =
              request;
            const imageUrls = images.split(";").filter((url) => url !== "");
            return (
              <Link key={id} href={`/inspection/property/${id}`}>
                <article className="w-auto h-auto rounded-md pb-2 border-[1px] border-[#C3C3C3] shadow-md hover:cursor-pointer">
                  <div>
                    {images == "" || images === ";" ? (
                      <img
                        src={"/No-Image-Placeholder.svg"}
                        alt="No image available"
                        // width={400}
                        // height={160}
                        className="w-full h-40 object-cover"
                      />
                    ) : (
                      <img
                        src={imageUrls[0]}
                        alt="No image available"
                        // width={400}
                        // height={160}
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
      {requestHistory.length > 6 && (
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

export default RequestHistory;
