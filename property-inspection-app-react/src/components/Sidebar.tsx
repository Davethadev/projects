import { NavLink } from "react-router-dom";
import {
  IconHome,
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
} from "@tabler/icons-react";

import Swal from "sweetalert2";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useNavigate } from "react-router-dom";
import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import AdminSidebar from "./AdminSidebar";
import InspectorSidebar from "./InpectorSidebar";

import toast, { Toaster } from "react-hot-toast";

type User = {
  role: number;
};

const Sidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  const authHeader = useAuthHeader();
  const auth = useAuthUser<User>();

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
    <>
      <Toaster position="top-right" />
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
                  <NavLink
                    to={"/home"}
                    className={({ isActive, isPending }) =>
                      isPending ? "pending" : isActive ? "active" : ""
                    }
                  >
                    <div
                      className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                    >
                      <span className="text-white">
                        <IconHome />
                      </span>
                      <span className="inter-bold text-white text-sm">
                        Home
                      </span>
                    </div>
                  </NavLink>

                  <NavLink
                    to={"/inspection"}
                    className={({ isActive, isPending }) =>
                      isPending ? "pending" : isActive ? "active" : ""
                    }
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
                  </NavLink>

                  <NavLink
                    to={"/profile"}
                    className={({ isActive, isPending }) =>
                      isPending ? "pending" : isActive ? "active" : ""
                    }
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
                  </NavLink>

                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl"
                  >
                    <IconLogout color="white" />
                    <span className="inter-bold text-white text-sm">
                      Log Out
                    </span>
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
