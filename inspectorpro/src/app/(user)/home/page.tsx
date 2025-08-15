"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
// import { getSession } from "next-auth/react";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { PaginationComponent } from "../../../components/Pagination";

import Link from "next/link";
import toast from "react-hot-toast";

import axios from "../../../../api/axios";
import { formatDateFn } from "../../../utils/formatDateFn";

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
};

type InspectorProps = {
  first_name: string;
  last_name: string;
};

const Home = () => {
  // const authHeader = useAuthHeader();
  // const session = await getSession();
  const { data: session } = useSession();
  const [upcomingInspections, setUpcomingInspections] = useState<
    UpcomingInspectionsType[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspections = upcomingInspections.slice(firstindex, lastIndex);
  const nPage = Math.ceil(upcomingInspections.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user.accessToken}`,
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

    console.log("session", session);
  }, []);

  return (
    <section className="relative">
      <div className="md:flex justify-between items-center">
        <h2 className="inter-bold text-black">Upcoming Inspection</h2>
        <Link href={"/user/request"}>
          <button className="bg-[#2D7F48] w-full md:w-fit px-6 py-1 inter-normal text-white rounded text-sm mt-4 md:mt-0">
            Request
          </button>
        </Link>
      </div>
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
                property_type,
                inspector_id,
                first_date,
                location,
                inspector,
              } = card;
              const imageUrls = images.split(";").filter((url) => url !== "");
              return (
                <Link key={id} href={`/property/${id}`}>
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
                          {property_type === 1
                            ? "Apartment"
                            : property_type === 2
                            ? "Flat"
                            : property_type === 3
                            ? "Flat"
                            : property_type === 4
                            ? "Flat"
                            : property_type === 5
                            ? "Flat"
                            : property_type === 6
                            ? "Duplex"
                            : property_type === 7
                            ? "Terrace"
                            : "Others"}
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
    </section>
  );
};

export default Home;
