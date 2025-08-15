import { useEffect, useState } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "../utils/formatDateFn";

import { PaginationComponent } from "../components/Pagination";

import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

type PendingRequestsProps = {
  id: number;
  images: string;
  unit_name: string;
  inspector_id: number;
  first_date: string;
};

type SearchProps = {
  searchQuery: string;
};

const PendingRequest = ({ searchQuery }: SearchProps) => {
  const authHeader = useAuthHeader();
  const [pendingRequests, setPendingRequests] = useState<
    PendingRequestsProps[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  const filteredPendingRequests = pendingRequests.filter((pendingRequest) =>
    pendingRequest.unit_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedPendingRequests = filteredPendingRequests.slice(
    firstindex,
    lastIndex
  );
  const nPage = Math.ceil(filteredPendingRequests.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchPendingRequests = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        "/request/upcoming-request-history-propertymanager",
        { headers }
      );
      setPendingRequests(response?.data?.data?.history);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  return (
    <section>
      {isLoading ? (
        <div className="h-auto w-fit mt-20 mx-auto">
          <div className="loader"></div>
        </div>
      ) : filteredPendingRequests && filteredPendingRequests.length === 0 ? (
        <p className="inter-bold text-sm text-black w-auto h-auto flex justify-center mt-20">
          No inspection requests found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedPendingRequests.map((request) => {
            const { id, images, unit_name, inspector_id, first_date } = request;
            const imageUrls = images.split(";").filter((url) => url !== "");
            return (
              <Link key={id} to={`/property/${id}`}>
                <article
                  key={id}
                  className="w-auto h-auto rounded-md pb-2 border-[1px] border-[#C3C3C3] shadow-md"
                >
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
                  <div className="flex flex-row items-center justify-between px-2">
                    <p className="flex items-center gap-1 inter-normal text-[10px] md:text-[12.5px] text-black">
                      <span>
                        <img src="/date.svg" alt="" />
                      </span>
                      To be inspected {formatDateFn(first_date)}
                    </p>
                    <div className="flex items-center gap-1">
                      <span>
                        <img src="/healthicons_officer.svg" alt="" />
                      </span>
                      <p className="inter-normal text-[10px] md:text-[12.5px] text-black">
                        {inspector_id === 0 && "--"}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}
      {pendingRequests.length > 6 && (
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

export default PendingRequest;
