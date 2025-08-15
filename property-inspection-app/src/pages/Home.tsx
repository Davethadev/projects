import { useEffect, useState } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { PaginationComponent } from "../components/Pagination";

import toast from "react-hot-toast";

import axios from "../api/axios";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateFn } from "../utils/formatDateFn";

import { IconHome, IconHomeSearch } from "@tabler/icons-react";

type PropertyProps = {
  id: number;
  name: string;
};

type InspectorProps = {
  first_name: string;
  last_name: string;
};

type UpcomingInspectionsType = {
  id: number;
  images: string;
  unit_name: string;
  property_type: number;
  location: string;
  inspector_id: number;
  first_date: string;
  second_date: string;
  inspector: InspectorProps;
  property: PropertyProps;
};

const Home = () => {
  const authHeader = useAuthHeader();
  const [upcomingInspections, setUpcomingInspections] = useState<
    UpcomingInspectionsType[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  const [totalProperties, setTotalProperties] = useState<number | null>(null);
  const [totalPropertiesInspected, setTotalPropertiesInspected] = useState<
    number | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspections = upcomingInspections.slice(firstindex, lastIndex);
  const nPage = Math.ceil(upcomingInspections.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchDashboardMetrics = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/request/dashboard-metrics", {
        headers,
      });
      setTotalProperties(response?.data?.data?.properties);
      setTotalPropertiesInspected(response?.data?.data?.inspected);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/request/upcoming-inspection", {
        headers,
      });
      setUpcomingInspections(response?.data?.data);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    fetchDashboardMetrics();
  }, []);

  // useEffect(() => {
  //   if (!isLoading) {
  //     setTotalProperties(upcomingInspections.length);
  //   }
  // }, [upcomingInspections]);

  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
        <Link to={"/properties/total-properties"}>
          <article className="relative h-32 border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Properties
              </p>
              <div className="bg-[#EAF2ED] text-black p-2 rounded-full">
                <IconHome />
              </div>
            </div>
            <h1 className="h-[36px] w-full text-3xl text-black inter-bold absolute left-2.5 bottom-2">
              {isLoading ? (
                <Skeleton className="w-1/2 h-full" />
              ) : (
                totalProperties
              )}
            </h1>
          </article>
        </Link>
        <Link to="/properties/inspected-properties">
          <article className="relative h-32 border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Properties Inspected
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <IconHomeSearch />
              </div>
            </div>
            <h1 className="h-[36px] w-full text-3xl text-black inter-bold absolute left-2.5 bottom-2">
              {isLoading ? (
                <Skeleton className="w-1/2 h-full" />
              ) : (
                totalPropertiesInspected
              )}
            </h1>
          </article>
        </Link>
      </div>
      <div className="md:flex justify-between items-center pt-6">
        <h2 className="inter-bold text-black">Upcoming Inspection</h2>
        <Link to={"/user/request"}>
          <button className="bg-[#2D7F48] w-full md:w-fit px-6 py-1 inter-normal text-white rounded text-sm mt-4 md:mt-0">
            Request
          </button>
        </Link>
      </div>
      <div className="relative">
        {isLoading ? (
          <div className="h-screen w-fit mt-40 mx-auto">
            <div className="loader"></div>
          </div>
        ) : upcomingInspections && upcomingInspections?.length === 0 ? (
          <p className="w-full inter-bold text-black text-sm absolute top-40 flex justify-center">
            No inspection requests found
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
              {paginatedInspections?.map((card) => {
                const {
                  id,
                  unit_name,
                  images,
                  inspector_id,
                  first_date,
                  location,
                  inspector,
                  property: { name },
                } = card;
                const imageUrls = images.split(";").filter((url) => url !== "");
                return (
                  <Link key={id} to={`/property/${id}`}>
                    <article
                      key={id}
                      className="w-auto h-auto rounded-md pb-2 border-[1px] border-[#C3C3C3] shadow-md hover:cursor-pointer"
                    >
                      <div>
                        {images == "" || images === ";" ? (
                          <div>
                            <img
                              src={"/No-Image-Placeholder.svg"}
                              alt="No image available"
                              className="w-full h-40 object-cover"
                            />
                          </div>
                        ) : (
                          <div>
                            <img
                              src={imageUrls[0]}
                              alt=""
                              className="w-full h-40"
                            />
                          </div>
                        )}
                      </div>
                      <h2 className="inter-bold text-lg md:text-2xl text-black p-2">
                        {unit_name}
                      </h2>
                      <ul className="grid grid-cols-3 place-content-between gap-1 px-2 w-full">
                        <li className="flex items-center gap-1 w-full">
                          <span>
                            <img src="/warehouse.svg" alt="" />
                          </span>
                          <p className="inter-normal text-[10px] md:text-[12.5px] text-[#1F5932] w-full">
                            {name.length > 12
                              ? name.substring(0, 8) + "..."
                              : name}
                          </p>
                        </li>
                        <li className="flex items-center gap-1">
                          <span>
                            <img src="/location.svg" alt="" />
                          </span>
                          <p className="inter-normal text-[10px] md:text-[12.5px] text-[#1F5932]">
                            {location.length > 12
                              ? location.substring(0, 12) + "..."
                              : location}
                          </p>
                        </li>
                        <li className="flex items-center gap-1">
                          <span>
                            <img src="/healthicons_officer.svg" alt="" />
                          </span>
                          <p className="inter-normal text-[10px] md:text-xs text-[#1F5932]">
                            {inspector_id === 0
                              ? "--"
                              : `${inspector?.first_name} ${inspector?.last_name}`}
                          </p>
                        </li>
                      </ul>
                      <span className="block h-[1px] w-[95%] mx-auto my-2 bg-[#C3C3C3]"></span>
                      <div className="flex justify-between items-center px-2">
                        <p className="flex items-center gap-1 inter-normal text-[10px] md:text-[12.5px] text-black">
                          <span>
                            <img src="/date.svg" alt="" />
                          </span>
                          To be inspected {formatDateFn(first_date)}
                        </p>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
            {upcomingInspections.length > 6 && (
              <div className="pt-5">
                <PaginationComponent
                  currentPage={currentPage}
                  nPage={nPage}
                  numbers={numbers}
                  setCurrentPage={setCurrentPage}
                />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Home;
