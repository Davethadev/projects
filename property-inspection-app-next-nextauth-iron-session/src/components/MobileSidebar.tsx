"use client";

// import { signOut } from "next-auth/react";
import { useSheet } from "@/hooks/useSheet";
import { useRouter } from "next/navigation";
import { getSession } from "../../lib/getSession";
import { usePathname } from "next/navigation";
// import useSignOut from "react-auth-kit/hooks/useSignOut";
// import useAuthUser from "react-auth-kit/hooks/useAuthUser";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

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
  IconUserCircle,
  IconHomeSearch,
} from "@tabler/icons-react";

import { X } from "lucide-react";

import AdminSidebar from "./AdminSidebar";
import InspectorSidebar from "./InpectorSidebar";

import axios from "../../api/axios";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

// type User = {
//   role: number;
// };

export const MobileSidebar = async () => {
  // const auth = useAuthUser<User>();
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
        //     Authorization: `Bearer ${session?.user.accessToken}`,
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
            {session?.user?.role === 4 ? (
              <AdminSidebar />
            ) : (
              <>
                {session?.user?.role === 3 ? (
                  <InspectorSidebar />
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-5 pt-4">
                      <Link
                        href={"/home"}
                        className={`${pathname === "/home" ? "active" : ""}`}
                        onClick={onSheetClose}
                      >
                        <div
                          className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                        >
                          <span className="text-white">
                            <IconHome />
                          </span>
                          <span className="inter-bold text-white text-sm">
                            Home
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/inspection"}
                        className={`${
                          pathname === "/inspection" ? "active" : ""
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
                            Inspection
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/profile"}
                        className={`${pathname === "/profile" ? "active" : ""}`}
                        onClick={onSheetClose}
                      >
                        <div
                          className={`flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl`}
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
                        className="flex items-center gap-2 px-4 py-2 hover:bg-[#96BFA4] rounded-3xl"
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
        </SheetContent>
      </Sheet>
    </div>
  );
};
