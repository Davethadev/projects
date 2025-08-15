"use client";

import { useNav } from "../hooks/useNav";

export const MobileNavbar = () => {
  const { isNav, closeMenu } = useNav();

  return (
    <>
      {isNav && (
        <div className="md:hidden fixed right-0 left-0 text-center z-20 w-full grid grid-cols-1 gap-3 pl-4 pt-4 pb-6 bg-white">
          <ul className="space-y-3 px-4">
            <li>
              <a
                className="inter-bold text-black text-sm block w-full"
                href="#home"
                onClick={closeMenu}
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="inter-bold text-black text-sm block w-full"
                href="#about"
                onClick={closeMenu}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className="inter-bold text-black text-sm block w-full"
                href="#review"
                onClick={closeMenu}
              >
                Review
              </a>
            </li>
            <li>
              <a className="inter-bold text-black text-sm" href="#contact">
                Contact Us
              </a>
            </li>
            <a
              className="border-[1px] border-gray-400 inter-bold text-black text-sm px-4 py-1 rounded-md text-center w-fit mx-auto block"
              href={"/login"}
            >
              Login
            </a>
            <a
              href="/signup"
              className="bg-[#174024] px-4 py-1 rounded text-white text-sm inter-normal no-underline w-fit mx-auto block"
            >
              Signup
            </a>
          </ul>
        </div>
      )}
    </>
  );
};
