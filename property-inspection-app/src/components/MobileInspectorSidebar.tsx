import { useSheet } from "../hooks/useSheet";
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
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
  IconLayoutDashboard,
  IconClipboardText,
  IconCreditCard,
} from "@tabler/icons-react";

import { X } from "lucide-react";

import Swal from "sweetalert2";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export const MobileInspectorSidebar = () => {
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
          className="w-full pt-4 sidebar bg-[#2D7F48]"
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
                to={"/dashboard"}
                className={`${
                  location.pathname === "/dashboard" ? "active" : ""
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
              <Link
                to={"/request"}
                className={`${
                  location.pathname === "/request" ? "active" : ""
                }`}
                onClick={onSheetClose}
              >
                <div
                  className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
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
                onClick={onSheetClose}
              >
                <div
                  className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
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
                  <span className="inter-bold text-white text-sm">
                    Payments
                  </span>
                </div>
              </Link>
              <Link
                to={"/account"}
                className={`${
                  location.pathname === "/account" ? "active" : ""
                }`}
                onClick={onSheetClose}
              >
                <div
                  className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                >
                  <span className="text-white">
                    <IconUserCircle />
                  </span>
                  <span className="inter-bold text-white text-sm">Account</span>
                </div>
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl"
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
