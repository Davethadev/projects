"use client";

// import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
// import useSignOut from "react-auth-kit/hooks/useSignOut";
// import useAuthUser from "react-auth-kit/hooks/useAuthUser";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  IconHome,
  IconLogout,
  IconUserCircle,
  IconHomeSearch,
} from "@tabler/icons-react";

import AdminSidebar from "./AdminSidebar";
import InspectorSidebar from "./InpectorSidebar";

import Link from "next/link";
import Swal from "sweetalert2";
// import axios from "../../api/axios";
// import toast from "react-hot-toast";
import { getSession } from "../../lib/getSession";
// import { useEffect, useState } from "react";
type User = {
  role: number;
};

const Sidebar = async () => {
  const router = useRouter();
  // const signOut = useSignOut();
  const pathname = usePathname();
  // const auth = useAuthUser<User>();
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
  // const [role, setRole] = useState<number | null>(null);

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
        // try {
        //   const headers = {
        //     Authorization: `Bearer ${session?.user.accessToken}`,
        //     "Content-Type": "application/json",
        //   };
        //   const response = await axios.post("/logout", {}, { headers });
        //   if (response?.data?.status) {
        //     router.push("/login");
        //   }
        // } catch (error: any) {
        //   toast.error(error.response.data?.message);
        // }
      }
    });
  };

  // useEffect(() => {
  //   if (auth) {
  //     setRole(auth.role);
  //   }
  // }, []);

  return (
    <aside className="w-1/6 h-screen bg-[#2D7F48] px-2 md:px-0 pt-4 md:pt-0 sidebar hidden lg:block">
      <h2 className="inter-bold text-white pl-9 py-6">Main Menu</h2>
      {session?.user?.role === 4 ? (
        <AdminSidebar />
      ) : (
        <>
          {session?.user?.role === 3 ? (
            <InspectorSidebar />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 w-[80%] mx-auto">
                <Link
                  href={"/home"}
                  className={`${pathname === "/home" ? "active" : ""}`}
                >
                  <div
                    className={`flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl`}
                  >
                    <span className="text-white">
                      <IconHome />
                    </span>
                    <span className="inter-bold text-white text-sm">Home</span>
                  </div>
                </Link>
                <Link
                  href={"/inspection"}
                  className={`${pathname === "/inspection" ? "active" : ""}`}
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
                </Link>

                <Link
                  href={"/profile"}
                  className={`${pathname === "/profile" ? "active" : ""}`}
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
                </Link>

                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-1 md:px-3 py-2 hover:bg-[#96BFA4] rounded-3xl"
                >
                  <IconLogout color="white" />
                  <span className="inter-bold text-white text-sm">Log Out</span>
                </button>
              </div>
            </>
          )}
        </>
      )}
    </aside>
  );
};

export default Sidebar;
