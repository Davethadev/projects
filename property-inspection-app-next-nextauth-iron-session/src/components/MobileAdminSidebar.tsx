// import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getSession } from "../../lib/getSession";
import { usePathname } from "next/navigation";
import { useSheet } from "./../hooks/useSheet";
// import useSignOut from "react-auth-kit/hooks/useSignOut";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import {
  IconLogout,
  IconHomeSearch,
  IconLayoutDashboard,
  IconCreditCard,
  IconClipboardText,
} from "@tabler/icons-react";

import { Users, X } from "lucide-react";
import { Icon } from "@iconify/react";

import axios from "../../api/axios";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

export const MobileAdminSidebar = async () => {
  // const signOut = useSignOut();
  const router = useRouter();
  const pathname = usePathname();
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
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
        // First, call our custom logout API to clear cookies
        await fetch("/api/logout");
        // Then use NextAuth's signOut
        // await signOut({ redirect: false });
        console.log("Signed out");
        router.push("/login");
        // try {
        //   const headers = {
        //     Authorization: `Bearer ${session?.user?.accessToken}`,
        //     "Content-Type": "application/json",
        //   };
        //   const response = await axios.post("/logout", {}, { headers });
        //   if (response?.data?.status) {
        //     // signOut();
        //     router.push("/login");
        //   }
        // } catch (error: any) {
        //   toast.error(error.response.data?.message);
        // }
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
                href={"/admin/dashboard"}
                className={`${pathname === "/admin/dashboard" ? "active" : ""}`}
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
                href={"/admin/reports"}
                className={`${pathname === "/admin/report" ? "active" : ""}`}
              >
                <div
                  className={`flex items-center gap-2 px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                >
                  <span className="text-white">
                    <IconClipboardText />
                  </span>
                  <span className="inter-bold text-white text-sm">Reports</span>
                </div>
              </Link>
              <Link
                href={"/payments"}
                className={`${pathname === "/payments" ? "active" : ""}`}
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
                href={"/inspections"}
                className={`${pathname === "/inspections" ? "active" : ""}`}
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
                href={"/users"}
                className={`${pathname === "/users" ? "active" : ""}`}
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
                href={"/inspectors"}
                className={`${pathname === "/inspectors" ? "active" : ""}`}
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
  );
};
