"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
// import { signOut } from "next-auth/react";
// import useSignOut from "react-auth-kit/hooks/useSignOut";

import {
  IconLayoutDashboard,
  IconHomeSearch,
  IconCreditCard,
  IconLogout,
  IconClipboardText,
} from "@tabler/icons-react";

import Link from "next/link";
import { Users } from "lucide-react";
import { Icon } from "@iconify/react";

import Swal from "sweetalert2";

const AdminSidebar = () => {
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
          href={"/admin/dashboard"}
          className={`${pathname === "/admin/dashboard" ? "active" : ""}`}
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
          href={"/inspections"}
          className={`${pathname === "/inspections" ? "active" : ""}`}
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
          href={"/users"}
          className={`${pathname === "/users" ? "active" : ""}`}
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
          href={"/inspectors"}
          className={`${pathname === "/inspectors" ? "active" : ""}`}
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
