"use client";

import { useNav } from "@/hooks/useNav";
import { IconMenu2, IconX } from "@tabler/icons-react";

export const Navbar = () => {
  const { isNav, toggleNav } = useNav();

  return (
    <nav className="w-full bg-white sticky top-0 z-20">
      <div className="flex justify-between items-center px-4 py-4">
        <div>
          <img src="/pro_inspect_logo_green.png" alt="" className="w-20" />
        </div>
        <button className="md:hidden" onClick={toggleNav}>
          {isNav ? <IconX color="black" /> : <IconMenu2 color="black" />}
        </button>
        {/* Desktop Nav */}
        <ul className="md:flex items-center gap-8 hidden">
          <li>
            <a className="inter-bold text-black text-sm" href="#home">
              Home
            </a>
          </li>
          <li>
            <a className="inter-bold text-black text-sm" href="#about">
              About Us
            </a>
          </li>
          <li>
            <a className="inter-bold text-black text-sm" href="#review">
              Review
            </a>
          </li>
          <li>
            <a className="inter-bold text-black text-sm" href="#contact">
              Contact Us
            </a>
          </li>
          <a
            className="border-[1px] inter-bold text-black text-sm border-gray-400 px-4 h-7 rounded-md grid grid-cols-1 place-items-center"
            href={"/login"}
          >
            Login
          </a>
          <a
            href="/signup"
            className="bg-[#174024] px-4 h-7 rounded-md text-white text-sm inter-normal no-underline w-fit mx-auto grid grid-cols-1 place-items-center"
          >
            Signup
          </a>
        </ul>
      </div>
    </nav>
  );
};
