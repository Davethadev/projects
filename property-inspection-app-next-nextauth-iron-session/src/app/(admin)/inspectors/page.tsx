"use client";

import { useState } from "react";
import Link from "next/link";

import Inspectors from "../../../components/Inspectors";
import NewSignups from "../../../components/NewSignups";

const Inspector = () => {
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
    <section className="relative">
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
        <Link href={"/inspector/add"}>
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
  );
};

export default Inspector;
