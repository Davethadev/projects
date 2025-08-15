"use client";

import { useRouter } from "next/navigation";
import { getSession } from "../../lib/getSession";
// import useSignOut from "react-auth-kit/hooks/useSignOut";
// import useAuthUser from "react-auth-kit/hooks/useAuthUser";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../api/axios";
import Swal from "sweetalert2";

// type User = {
//   name: string;
//   role: number;
// };

export const MobileMenu = async () => {
  const router = useRouter();
  // const signOut = useSignOut();
  // const auth = useAuthUser<User>();
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();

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
            Authorization: `Bearer ${session?.user?.accessToken}`,
            "Content-Type": "application/json",
          };
          const response = await axios.post("/logout", {}, { headers });
          if (response?.data?.status) {
          }
        } catch (error) {
          console.error(error);
        }
        // signOut();
        router.push("/login");
      }
    });
  };

  return (
    <div className="p-3 w-44">
      <h3 className="inter-bold text-black">{session?.user?.name}</h3>
      <p className="inter-normal text-sm text-[#3E3F3E]">
        {session?.user?.role === 1
          ? "Landlord"
          : session?.user?.role === 2
          ? "Property Manager"
          : session?.user?.role === 3
          ? "Property Inspector"
          : "Admin"}
      </p>
      <div className="grid grid-cols-1 gap-1 pt-2">
        <button
          onClick={handleSignOut}
          className="inter-normal text-sm text-red-500 text-left"
        >
          Logout
        </button>
      </div>
    </div>
  );
};
