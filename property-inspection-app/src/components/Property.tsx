import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "../utils/formatDateFn";

import axios from "../api/axios";
import toast from "react-hot-toast";

type UpcomingInspectionProp = {
  id: number;
  images: string;
  unit_name: string;
  location: string;
  inspector_id: number;
  first_date: string;
  second_date: string;
  inspector: InspectorProps;
  property: PropertyProps;
};

type InspectorProps = {
  first_name: string;
  last_name: string;
};

type PropertyProps = {
  id: number;
  name: string;
};

const Property = () => {
  const { id } = useParams();
  const authHeader = useAuthHeader();
  const [isLoading, setIsLoading] = useState(false);
  const [upcomingInspection, setUpcomingInspection] = useState<
    UpcomingInspectionProp[]
  >([]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/request/upcoming-inspection/${id}`, {
        headers,
      });
      setUpcomingInspection(response?.data?.data?.upcoming_inspections);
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
    <section className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {upcomingInspection.map((item) => {
          const { id, images } = item;
          const imageUrls = images.split(";").filter((url) => url !== "");
          return (
            <div key={id}>
              {images == "" || images === ";" ? (
                <div>
                  <img
                    src={"/No-Image-Placeholder.svg"}
                    alt="No image available"
                    className="w-full"
                  />
                </div>
              ) : (
                <div
                  key={id}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
                >
                  {imageUrls.map((image, index) => {
                    return (
                      <div key={index}>
                        <img src={image} alt="" className="w-full" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {isLoading ? (
          <div className="absolute h-screen w-fit right-0 left-0 mx-auto text-center mt-40">
            <div className="loader"></div>
          </div>
        ) : (
          upcomingInspection.map((item) => {
            const {
              id,
              unit_name,
              location,
              inspector_id,
              first_date,
              inspector,
              property: { name },
            } = item;
            return (
              <div key={id}>
                <h1 className="inter-bold text-black text-lg md:text-2xl">
                  {unit_name}
                </h1>
                <p className="inter-normal text-base md:text-lg text-black py-3">
                  {location}
                </p>
                <ul className="flex items-center gap-1.5 md:gap-16">
                  <li className="inter-normal text-[12px] md:text-sm text-black flex items-center gap-2">
                    <div className="w-[8px] h-[8px] bg-[#2D7F48] rounded-full"></div>
                    {name}
                  </li>
                </ul>
                <span className="block h-[1px] w-full mx-auto my-3 bg-[#C3C3C3]"></span>
                <h2 className="inter-normal text-lg text-black">
                  Inspection Scheduled For
                </h2>
                <div className="flex flex-col items-start md:flex-row md:items-center gap-6">
                  <p className="inter-normal text-base md:text-lg text-black">
                    {formatDateFn(first_date)}
                  </p>
                  <div className="inter-normal text-sm text-black flex items-center gap-2">
                    <div className="w-[6px] h-[6px] bg-[#2D7F48] rounded-full"></div>
                    {inspector_id === 0
                      ? "No inspector assigned yet"
                      : `${inspector?.first_name} ${inspector?.last_name}`}
                  </div>
                </div>
                <p className="inter-bold text-black pt-6">Description</p>
                <p className="inter-normal text-sm text-black pt-3">None</p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default Property;
