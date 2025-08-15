import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  IconLayoutDashboard,
  IconHomeSearch,
  IconCreditCard,
  IconHome,
  IconLogout,
  // IconClipboardText,
} from "@tabler/icons-react";

import { Users } from "lucide-react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

import Swal from "sweetalert2";
import toast from "react-hot-toast";

const AdminSidebar = () => {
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
    <aside className="w-1/6 h-screen bg-[#2D7F48] px-2 md:px-0 pt-4 md:pt-0 pb-10 sidebar hidden lg:block overflow-hidden overflow-y-auto">
      <h2 className="inter-bold text-white pl-9 py-6 uppercase">Main Menu</h2>
      <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
        <Link
          to={"/admin/dashboard"}
          className={`${
            location.pathname === "/admin/dashboard" ? "active" : ""
          }`}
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
        {/* <Link
          to={"/admin/reports"}
          className={`${
            location.pathname === "/admin/reports" ? "active" : ""
          }`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconClipboardText />
            </span>
            <span className="inter-bold text-white text-sm">Reports</span>
          </div>
        </Link> */}
        <Link
          to={"/payments"}
          className={`${location.pathname === "/payments" ? "active" : ""}`}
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
          to={"/inspections"}
          className={`${location.pathname === "/inspections" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconHomeSearch />
            </span>
            <span className="inter-bold text-white text-sm">Inspections</span>
          </div>
        </Link>

        <h2 className="inter-bold text-white text-base py-4 pl-4">User Tab</h2>
        <Link
          to={"/users"}
          className={`${location.pathname === "/users" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <Users size={20} />
            </span>
            <span className="inter-bold text-white text-sm">Users</span>
          </div>
        </Link>
        <Link
          to={"/inspectors"}
          className={`${location.pathname === "/inspectors" ? "active" : ""}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white text-2xl">
              <Icon icon="healthicons:officer-outline" />
            </span>
            <span className="inter-bold text-white text-sm">Inspectors</span>
          </div>
        </Link>
        <h2 className="inter-bold text-white text-base py-4 pl-4">
          Configuration
        </h2>
        {/* <Link
          to={"/inspections/category/add"}
          className={`${
            location.pathname === "/inspections/category/add" ? "active" : ""
          }`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconHomeSearch />
            </span>
            <span className="inter-bold text-white text-sm">Inspections</span>
          </div>
        </Link> */}
        <Link
          to={"/property/category/add"}
          className={`${
            location.pathname === "/property/category/add" ? "active" : ""
          }`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white text-2xl">
              <IconHome />
            </span>
            <span className="inter-bold text-white text-sm">Property</span>
          </div>
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl mt-12"
        >
          <IconLogout color="white" />
          <span className="inter-bold text-white text-sm">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
