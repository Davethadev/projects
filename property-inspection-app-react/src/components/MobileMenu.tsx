import { useGlobalContext } from "@/context/UserContext";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import Swal from "sweetalert2";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useNavigate } from "react-router-dom";
import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

type User = {
  name: string;
  role: number;
};

export const MobileMenu = () => {
  const auth = useAuthUser<User>();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const authHeader = useAuthHeader();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();

  const handleNavigate = () => {
    setIsUserInfo(false);
    navigate(
      `${auth?.role === 1 || auth?.role === 2 ? "/profile" : "/account"}`
    );
  };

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
        navigate("/login");
      }
    });
  };

  return (
    <>
      {isUserInfo && (
        <div className="grid grid-cols-1 gap-0.5 bg-white rounded-md shadow-xl p-3 mt-1 w-44 absolute right-0 z-20">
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
              onClick={handleNavigate}
              className="inter-normal text-sm text-black text-left"
            >
              Profile
            </button>
            <button
              onClick={handleSignOut}
              className="inter-normal text-sm text-red-500 text-left"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
};
