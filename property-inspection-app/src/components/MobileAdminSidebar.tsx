import { useSheet } from "./../hooks/useSheet";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import {
  IconHome,
  IconLogout,
  IconHomeSearch,
  IconLayoutDashboard,
  IconCreditCard,
  // IconClipboardText,
} from "@tabler/icons-react";

import { Users, X } from "lucide-react";
import { Icon } from "@iconify/react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

import axios from "../api/axios";

export const MobileAdminSidebar = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  const location = useLocation();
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
    <div className="md:hidden">
      <Sheet
        open={isSheetOpen}
        defaultOpen={isSheetOpen}
        onOpenChange={onSheetClose}
        modal
      >
        <SheetContent
          side={"left"}
          className="w-full pt-4 sidebar bg-[#2D7F48] overflow-y-auto"
        >
          <SheetHeader>
            <div className="flex items-center justify-between">
              <SheetTitle className="inter-normal uppercase text-left text-white">
                Menu
              </SheetTitle>
              <SheetDescription></SheetDescription>
              <button onClick={onSheetClose}>
                <X color="white" />
              </button>
            </div>
          </SheetHeader>
          <aside>
            <div className="grid grid-cols-1 gap-5 pt-4">
              <Link
                to={"/admin/dashboard"}
                className={`${
                  location.pathname === "/admin/dashboard" ? "active" : ""
                }`}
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
              </Link>
              {/* <Link
                to={"/admin/reports"}
                className={`${
                  location.pathname === "/admin/report" ? "active" : ""
                }`}
                onClick={onSheetClose}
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
                className={`${
                  location.pathname === "/payments" ? "active" : ""
                }`}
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
              </Link>
              <Link
                to={"/inspections"}
                className={`${
                  location.pathname === "/inspections" ? "active" : ""
                }`}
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
              </Link>

              <h2 className="inter-bold text-white text-left text-base py-4">
                User Tab
              </h2>
              <Link
                to={"/users"}
                className={`${location.pathname === "/users" ? "active" : ""}`}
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
              </Link>
              <Link
                to={"/inspectors"}
                className={`${
                  location.pathname === "/inspectors" ? "active" : ""
                }`}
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
              </Link>
              <h2 className="inter-bold text-white text-base py-4">
                Configuration
              </h2>
              {/* <Link
                to={"/inspections/category/add"}
                className={`${
                  location.pathname === "/inspections/category/add"
                    ? "active"
                    : ""
                }`}
                onClick={onSheetClose}
              >
                <div
                  className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
                >
                  <span className="text-white">
                    <IconHomeSearch />
                  </span>
                  <span className="inter-bold text-white text-sm">
                    Inspections
                  </span>
                </div>
              </Link> */}
              <Link
                to={"/property/category/add"}
                className={`${
                  location.pathname === "/property/category/add" ? "active" : ""
                }`}
                onClick={onSheetClose}
              >
                <div
                  className={`flex items-center gap-2 px-3 py-2.5 hover:bg-[#96BFA4] rounded-3xl`}
                >
                  <span className="text-white text-2xl">
                    <IconHome />
                  </span>
                  <span className="inter-bold text-white text-sm">
                    Property
                  </span>
                </div>
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl mt-4"
              >
                <IconLogout color="white" />
                <span className="inter-bold text-white text-sm">Log Out</span>
              </button>
            </div>
          </aside>
        </SheetContent>
      </Sheet>
    </div>
  );
};
