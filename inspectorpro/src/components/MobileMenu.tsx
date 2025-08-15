"use client";

import { useRouter } from "next/navigation";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../api/axios";
import Swal from "sweetalert2";

type User = {
  name: string;
  role: number;
};

export const MobileMenu = () => {
  const auth = useAuthUser<User>();
  const signOut = useSignOut();
  const router = useRouter();
  const authHeader = useAuthHeader();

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
            Authorization: authHeader,
            "Content-Type": "application/json",
          };
          const response = await axios.post("/logout", {}, { headers });
          if (response?.data?.status) {
          }
          console.log(authHeader);
        } catch (error) {
          console.error(error);
        }
        signOut();
        router.push("/login");
      }
    });
  };

  return (
    <div className="p-3 w-44">
      <h3 className="inter-bold text-black">{auth?.name}</h3>
      <p className="inter-normal text-sm text-[#3E3F3E]">
        {auth?.role === 1
          ? "Landlord"
          : auth?.role === 2
          ? "Property Manager"
          : auth?.role === 3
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
