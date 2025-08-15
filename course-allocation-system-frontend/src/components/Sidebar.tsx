import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

type AuthUser = {
  firstname: string;
  lastname: string;
  role: string;
  email: string;
  username: string;
};

type User = {
  user: AuthUser;
};

const Sidebar: React.FC = () => {
  const auth = useAuthUser<User>();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const handleSignOut = () => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        signOut();
        navigate("/");
      }
    });
  };

  return (
    <aside className="w-1/5 bg-[#026432] space-y-4 h-screen sidebar">
      <h2 className="raleway-bold text-sm text-white uppercase w-[85%] mt-4 mx-auto px-2">
        Main Menu
      </h2>
      <ul className="w-[85%] mx-auto">
        {auth && (
          <NavLink
            to={"/dashboard"}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            <li className="raleway-bold text-sm text-white w-full px-2 py-2 rounded-md hover:bg-[#f6f7f9] hover:text-[#026432] block">
              Dashboard
            </li>
          </NavLink>
        )}
        {auth && (
          <NavLink
            to={"/courses"}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            <li className="raleway-bold text-sm text-white w-full px-2 py-2 mt-4 rounded-md hover:bg-[#f6f7f9] hover:text-[#026432] block">
              Courses
            </li>
          </NavLink>
        )}
        <NavLink
          to={"/lecturers"}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          <li className="raleway-bold text-sm text-white w-full px-2 py-2 mt-4 rounded-md hover:bg-[#f6f7f9] hover:text-[#026432] block">
            Lecturers
          </li>
        </NavLink>
        {auth && (
          <li
            onClick={handleSignOut}
            className="raleway-bold text-sm text-white w-full px-2 py-2 rounded-md mt-28 hover:bg-[#f6f7f9] hover:text-[#026432] hover:cursor-pointer"
          >
            Logout
          </li>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
