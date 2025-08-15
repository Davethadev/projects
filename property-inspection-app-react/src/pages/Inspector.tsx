import { useState } from "react";
import { Link } from "react-router-dom";

// import { PaginationComponent } from "@/components/Pagination";

import Inspectors from "@/components/Inspectors";
import NewSignups from "@/components/NewSignups";

import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileAdminSidebar } from "@/components/MobileAdminSidebar";
import { useGlobalContext } from "../context/UserContext";

import { useSheet } from "@/hooks/useSheet";

import { AlignCenter, ArrowLeft } from "lucide-react";

const Inspector = () => {
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [isInspectors, setIsInspectors] = useState(true);
  const [isNewSignups, setIsNewSignups] = useState(false);

  const showInspectors = () => {
    setIsInspectors(true);
    setIsNewSignups(false);
  };

  const showNewSignups = () => {
    setIsNewSignups(true);
    setIsInspectors(false);
  };

  return (
    <>
      <MobileAdminSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4 w-full">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              User Tab
            </h2>
          </div>
          <div className="lg:hidden flex items-center gap-4 w-full justify-end">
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
              onClick={showInspectors}
            >
              <p
                className={`${
                  isInspectors ? "text-[#2D7F48]" : "text-black"
                } inter-normal text-sm md:text-base`}
              >
                Inspectors
              </p>
              {isInspectors && (
                <span className="block h-[2px] w-full mx-auto mt-1.5 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
              )}
            </li>
            <li
              className={`hover:cursor-pointer relative`}
              onClick={showNewSignups}
            >
              <p
                className={`${
                  isNewSignups ? "text-[#2D7F48]" : "text-black"
                } inter-normal text-sm md:text-base`}
              >
                New Signups
              </p>
              {isNewSignups && (
                <span className="block h-[2px] w-full mx-auto mt-1.5 md:mt-5 bg-[#2D7F48] absolute top-6"></span>
              )}
            </li>
          </ul>
          <span className="block h-[1px] w-full mx-auto my-3 bg-[#C3C3C3] md:hidden"></span>
          <Link to={"/inspector/add"}>
            <button className="bg-[#2D7F48] w-full md:w-fit px-6 py-2 inter-normal text-white rounded-md text-sm mt-4">
              Add New Inspector
            </button>
          </Link>
        </div>
        <span className="md:block h-[1px] w-full mx-auto my-2 bg-[#C3C3C3] hidden"></span>
        {/* Inspectors */}
        {isInspectors && <Inspectors />}
        {/* New Signups */}
        {isNewSignups && <NewSignups />}
        {/* <div className="pt-5 hidden md:block">
        <PaginationComponent />
      </div> */}
      </section>
    </>
  );
};

export default Inspector;
