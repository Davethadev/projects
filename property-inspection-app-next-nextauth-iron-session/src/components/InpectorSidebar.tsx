"use client";

// import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
// import useSignOut from "react-auth-kit/hooks/useSignOut";

import {
  IconLayoutDashboard,
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
  IconClipboardText,
} from "@tabler/icons-react";

import Link from "next/link";
import Swal from "sweetalert2";

const InspectorSidebar = () => {
  // const signOut = useSignOut();
  const router = useRouter();
  const pathname = usePathname();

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
        // First, call our custom logout API to clear cookies
        await fetch("/api/logout");
        // Then use NextAuth's signOut
        // await signOut({ redirect: false });
        console.log("Signed out");
        router.push("/login");
      }
    });
  };

  return (
    <aside className="w-1/6 h-screen bg-[#2D7F48] px-2 md:px-0 pt-4 md:pt-0 sidebar hidden lg:block">
      <h2 className="inter-bold text-white pl-9 py-6 uppercase">Main Menu</h2>
      <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
        <Link
          href={"/dashboard"}
          className={`${pathname === "/dashboard" ? "active" : ""}`}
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
          href={"/request"}
          className={`${pathname === "/request" ? "active" : ""}`}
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
          href={"/property-inspector/report"}
          className={`${
            pathname === "/property-inspector/report" ? "active" : ""
          }`}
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
          href={"/account"}
          className={`${pathname === "/account" ? "active" : ""}`}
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
