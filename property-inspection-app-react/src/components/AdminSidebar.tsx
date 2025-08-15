import { NavLink } from "react-router-dom";
import {
  IconLayoutDashboard,
  IconHomeSearch,
  IconCreditCard,
  IconLogout,
} from "@tabler/icons-react";
import { Users } from "lucide-react";
import { Icon } from "@iconify/react";

import Swal from "sweetalert2";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useNavigate } from "react-router-dom";

const AdminSidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();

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
        signOut();
        navigate("/login");
      }
    });
  };

  return (
    <aside className="w-1/6 h-screen bg-[#2D7F48] px-2 md:px-0 pt-4 md:pt-0 sidebar hidden lg:block">
      <h2 className="inter-bold text-white pl-9 py-6 uppercase">Main Menu</h2>
      <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
        <NavLink
          to={"/dashboard/admin"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconLayoutDashboard />
            </span>
            <span className="inter-bold text-white text-sm">Dashboard</span>
          </div>
        </NavLink>
        <NavLink
          to={"/payments"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconCreditCard />
            </span>
            <span className="inter-bold text-white text-sm">Payments</span>
          </div>
        </NavLink>
        <NavLink
          to={"/inspections"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <div
            className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <IconHomeSearch />
            </span>
            <span className="inter-bold text-white text-sm">Inspections</span>
          </div>
        </NavLink>
        <h2 className="inter-bold text-white text-base py-4 pl-4">User Tab</h2>
        <NavLink
          to={"/users"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white">
              <Users size={20} />
            </span>
            <span className="inter-bold text-white text-sm">Users</span>
          </div>
        </NavLink>
        <NavLink
          to={"/inspectors"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <div
            className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
          >
            <span className="text-white text-2xl">
              <Icon icon="healthicons:officer-outline" />
            </span>
            <span className="inter-bold text-white text-sm">Inspectors</span>
          </div>
        </NavLink>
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
