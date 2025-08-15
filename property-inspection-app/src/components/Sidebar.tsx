import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  IconHome,
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
  IconCreditCard,
} from "@tabler/icons-react";

import AdminSidebar from "./AdminSidebar";
import InspectorSidebar from "./InpectorSidebar";

import Swal from "sweetalert2";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

type User = {
  role: number | null;
};

const Sidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuthUser<User>();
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
      <h2 className="inter-bold text-white pl-9 py-6">Main Menu</h2>
      {auth?.role === 4 ? (
        <AdminSidebar />
      ) : (
        <>
          {auth?.role === 3 ? (
            <InspectorSidebar />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
                <Link
                  to={"/home"}
                  className={`${location.pathname === "/home" ? "active" : ""}`}
                >
                  <div
                    className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconHome />
                    </span>
                    <span className="inter-bold text-white text-sm">Home</span>
                  </div>
                </Link>
                <Link
                  to={"/inspection"}
                  className={`${
                    location.pathname === "/inspection" ? "active" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconHomeSearch />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Inspection
                    </span>
                  </div>
                </Link>
                <Link
                  to={"/user/payments"}
                  className={`${
                    location.pathname === "/user/payments" ? "active" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconCreditCard />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Payments
                    </span>
                  </div>
                </Link>

                <Link
                  to={"/profile"}
                  className={`${
                    location.pathname === "/profile" ? "active" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconUserCircle />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Profile
                    </span>
                  </div>
                </Link>

                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl"
                >
                  <IconLogout color="white" />
                  <span className="inter-bold text-white text-sm">Log Out</span>
                </button>
              </div>
            </>
          )}
        </>
      )}
    </aside>
  );
};

export default Sidebar;
