import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useSheet } from "@/hooks/useSheet";

import { NavLink } from "react-router-dom";
import {
  IconLogout,
  IconHomeSearch,
  IconLayoutDashboard,
  IconCreditCard,
} from "@tabler/icons-react";

import Swal from "sweetalert2";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useNavigate } from "react-router-dom";
import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import toast, { Toaster } from "react-hot-toast";
import { Users, X } from "lucide-react";
import { Icon } from "@iconify/react";

export const MobileAdminSidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  const authHeader = useAuthHeader();
  const { isSheetOpen, onSheetClose } = useSheet();

  const handleSignOut = () => {
    onSheetClose();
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
      <div className="md:hidden">
        <Sheet
          open={isSheetOpen}
          defaultOpen={isSheetOpen}
          onOpenChange={onSheetClose}
          modal
        >
          <SheetContent side={"left"} className="w-full pt-4 sidebar">
            <SheetHeader>
              <div className="flex items-center justify-between">
                <SheetTitle className="inter-normal uppercase text-left text-white">
                  Menu
                </SheetTitle>
                <button onClick={onSheetClose}>
                  <X color="white" />
                </button>
              </div>
            </SheetHeader>
            <aside>
              <div className="grid grid-cols-1 gap-5 pt-4">
                <NavLink
                  to={"/dashboard/admin"}
                  className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active" : ""
                  }
                  onClick={onSheetClose}
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconLayoutDashboard />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Dashboard
                    </span>
                  </div>
                </NavLink>
                <NavLink
                  to={"/payments"}
                  className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active" : ""
                  }
                  onClick={onSheetClose}
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconCreditCard />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Payments
                    </span>
                  </div>
                </NavLink>
                <NavLink
                  to={"/inspections"}
                  className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active" : ""
                  }
                  onClick={onSheetClose}
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconHomeSearch />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Inspections
                    </span>
                  </div>
                </NavLink>
                <h2 className="inter-bold text-white text-left text-base py-4">
                  User Tab
                </h2>
                <NavLink
                  to={"/users"}
                  className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active" : ""
                  }
                  onClick={onSheetClose}
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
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
                  onClick={onSheetClose}
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white text-2xl">
                      <Icon icon="healthicons:officer-outline" />
                    </span>
                    <span className="inter-bold text-white text-sm">
                      Inspectors
                    </span>
                  </div>
                </NavLink>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl mt-12"
                >
                  <IconLogout color="white" />
                  <span className="inter-bold text-white text-sm">Log Out</span>
                </button>
              </div>
            </aside>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};
