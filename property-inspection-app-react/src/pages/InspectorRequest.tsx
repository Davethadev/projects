import { useState } from "react";

import NewRequest from "@/components/NewRequest";
import ReqHistory from "@/components/ReqHistory";

import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileInspectorSidebar } from "@/components/MobileInspectorSidebar";
import { useGlobalContext } from "../context/UserContext";

import { AlignCenter, ArrowLeft } from "lucide-react";
import { useSheet } from "@/hooks/useSheet";

const InspectorRequest = () => {
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [isNewRequest, setIsNewRequest] = useState(true);
  const [isReqHistory, setIsReqHistory] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  const showNewRequest = () => {
    setIsNewRequest(true);
    setIsReqHistory(false);
  };

  const showRequestHistory = () => {
    setIsReqHistory(true);
    setIsNewRequest(false);
  };

  return (
    <>
      <MobileInspectorSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              Request
            </h2>
          </div>
          <div className="lg:hidden flex items-center gap-4">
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
        <div className="md:flex items-center justify-between">
          <ul className="flex items-center gap-2 md:gap-6">
            <li
              className={`hover:cursor-pointer relative`}
              onClick={showNewRequest}
            >
              <p
                className={`${
                  isNewRequest ? "text-[#2D7F48]" : "text-black"
                } inter-normal text-sm md:text-base`}
              >
                New Request
              </p>
              {isNewRequest && (
                <span className="block h-[2px] w-full mx-auto mt-1.5 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
              )}
            </li>
            <li
              className={`hover:cursor-pointer relative`}
              onClick={showRequestHistory}
            >
              <p
                className={`${
                  isReqHistory ? "text-[#2D7F48]" : "text-black"
                } inter-normal text-sm md:text-base`}
              >
                Request History
              </p>
              {isReqHistory && (
                <span className="block h-[2px] w-full mx-auto mt-1.5 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
              )}
            </li>
          </ul>
          <span className="block h-[1px] w-full mx-auto my-3 bg-[#C3C3C3] md:hidden"></span>
          <div className="relative">
            <input
              type="text"
              placeholder="Search here"
              className="w-full md:w-[290px] h-auto border-[2px] focus:border-black bg-white border-[#C3C3C3] rounded-2xl placeholder:inter-bold text-sm placeholder:text-sm md:text-base md:placeholder:text-base text-black placeholder:text-black focus:outline-none indent-12 py-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-4 top-2 md:top-3">
              <img src="../search.svg" alt="" />
            </span>
          </div>
        </div>
        <span className="md:block h-[1px] w-full mx-auto my-3 bg-[#C3C3C3] hidden"></span>
        {/* New Requests */}
        {isNewRequest && <NewRequest searchQuery={searchQuery} />}
        {/* Request History */}
        {isReqHistory && <ReqHistory searchQuery={searchQuery} />}
      </section>
    </>
  );
};

export default InspectorRequest;
