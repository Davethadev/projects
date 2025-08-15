import { useState } from "react";
import PendingRequest from "@/components/PendingRequest";
import RequestHistory from "@/components/RequestHistory";

import { MobileMenu } from "@/components/MobileMenu";
import { MobileSidebar } from "@/components/MobileSidebar";
import { UserInfo } from "@/components/UserInfo";
import { useGlobalContext } from "../context/UserContext";
import { AlignCenter, ArrowLeft } from "lucide-react";
import { useSheet } from "@/hooks/useSheet";

const Inspection = () => {
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isPendingRequests, setIsPendingRequests] = useState(true);
  const [isRequestHistory, setIsRequestHistory] = useState(false);

  const showPendingRequests = () => {
    setIsPendingRequests(true);
    setIsRequestHistory(false);
  };

  const showRequestHistory = () => {
    setIsRequestHistory(true);
    setIsPendingRequests(false);
  };

  return (
    <>
      <MobileSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <div className="relative">
              <input
                type="text"
                placeholder="Search here"
                className="w-full md:w-[290px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-[#1d1919] rounded-2xl text-sm placeholder:text-sm md:text-base placeholder:md:text-base placeholder:inter-bold text-black placeholder:text-black focus:outline-none indent-12 py-2"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="absolute left-4 top-2 md:top-3">
                <img src="../search.svg" alt="" />
              </span>
            </div>
          </div>
          <div className="lg:hidden flex items-center justify-end gap-4">
            <button onClick={onSheetOpen} className="inter-bold">
              <AlignCenter color="black" />
            </button>
            <div onClick={() => setIsUserInfo(!isUserInfo)}>
              <img src="../profile-avatar-2.png" alt="" className="w-16" />
            </div>
          </div>
          <UserInfo />
        </div>
        <MobileMenu />
        <h1 className="inter-bold text-lg md:text-2xl text-black py-4">
          Request
        </h1>
        <ul className="flex items-center gap-2 md:gap-6">
          <li
            className={`hover:cursor-pointer relative`}
            onClick={showPendingRequests}
          >
            <p
              className={`${
                isPendingRequests ? "text-[#2D7F48]" : "text-black"
              } inter-normal text-sm md:text-base`}
            >
              Pending Request
            </p>
            {isPendingRequests && (
              <span className="block h-[2px] w-full mx-auto mt-4 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
            )}
          </li>
          <li
            className={`hover:cursor-pointer relative`}
            onClick={showRequestHistory}
          >
            <p
              className={`${
                isRequestHistory ? "text-[#2D7F48]" : "text-black"
              } inter-normal text-sm md:text-base`}
            >
              Request History
            </p>
            {isRequestHistory && (
              <span className="block h-[2px] w-full mx-auto mt-4 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
            )}
          </li>
        </ul>
        <span className="block h-[1px] w-full mx-auto my-5 bg-[#C3C3C3]"></span>
        {/* Pending Requests */}
        {isPendingRequests && <PendingRequest searchQuery={searchQuery} />}
        {/* Request History */}
        {isRequestHistory && <RequestHistory searchQuery={searchQuery} />}
      </section>
    </>
  );
};

export default Inspection;
