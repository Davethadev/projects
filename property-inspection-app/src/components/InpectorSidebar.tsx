// import { useEffect, useState } from "react";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useLocation, useNavigate } from "react-router-dom";

import {
  IconLayoutDashboard,
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
  IconClipboardText,
  IconCreditCard,
} from "@tabler/icons-react";

import Swal from "sweetalert2";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

const InspectorSidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  const location = useLocation();
  const authHeader = useAuthHeader();

  const handleSignOut = () => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Logout",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const headers = {
            Authorization: authHeader,
            "Content-Type": "application/json",
          };
          const response = await axios.post("/logout", {}, { headers });
          if (response?.data?.status) {
            signOut();
            navigate("/login");
          }
        } catch (error: any) {
          toast.error(error.response.data?.message);
        }
      }
    });
  };

  return (
    <aside className="w-1/6 h-screen bg-[#2D7F48] px-2 md:px-0 pt-4 md:pt-0 sidebar hidden lg:block">
      <h2 className="inter-bold text-white pl-9 py-6 uppercase">Main Menu</h2>
      <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
        <Link
          to={"/dashboard"}
          className={`${location.pathname === "/dashboard" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconLayoutDashboard />
            </span>
            <span className="inter-bold text-white text-sm">Dashboard</span>
          </div>
        </Link>
        <Link
          to={"/request"}
          className={`${location.pathname === "/request" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconHomeSearch />
            </span>
            <span className="inter-bold text-white text-sm">Request</span>
          </div>
        </Link>
        <Link
          to={"/report"}
          className={`${location.pathname === "/report" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconClipboardText />
            </span>
            <span className="inter-bold text-white text-sm">Report</span>
          </div>
        </Link>
        <Link
          to={"/inspector/payments"}
          className={`${
            location.pathname === "/inspector/payments" ? "active" : ""
          }`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconCreditCard />
            </span>
            <span className="inter-bold text-white text-sm">Payments</span>
          </div>
        </Link>
        <Link
          to={"/account"}
          className={`${location.pathname === "/account" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconUserCircle />
            </span>
            <span className="inter-bold text-white text-sm">Account</span>
          </div>
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl"
        >
          <IconLogout color="white" />
          <span className="inter-bold text-white text-sm">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default InspectorSidebar;
