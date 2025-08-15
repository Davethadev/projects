import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { MobileSidebar } from "./MobileSidebar";

const Layout = () => {
  const location = useLocation();
  return (
    <>
      <Toaster position="top-right" />
      <MobileSidebar />
      <main className="w-full flex">
        <Sidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          {location.pathname !== "/update-password" && (
            <Topbar
              title={
                location.pathname === "/home"
                  ? "Good Day"
                  : location.pathname === "/user/payments"
                  ? "Payments"
                  : location.pathname === "/profile"
                  ? "Profile"
                  : "Property"
              }
            />
          )}
          <Outlet />
        </section>
      </main>
    </>
  );
};

export default Layout;
