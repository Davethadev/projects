import Topbar from "./Topbar";
import { Toaster } from "react-hot-toast";
import AdminSidebar from "./AdminSidebar";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { MobileAdminSidebar } from "./MobileAdminSidebar";

const AdminLayout = () => {
  const location = useLocation();

  const paths = [
    "/property/category/add",
    "/inspections/category/add",
    "/admin/dashboard",
  ];

  const showGreeting = paths.some((path) => location.pathname.includes(path));

  return (
    <>
      <Toaster position="top-right" />
      <MobileAdminSidebar />
      <main className="w-full flex">
        <AdminSidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          <Topbar
            title={
              showGreeting
                ? "Good Day"
                : location.pathname === "/payments"
                ? "Payments"
                : location.pathname === "/inspections"
                ? "Inspections"
                : location.pathname === "/users"
                ? "User Tab"
                : location.pathname === "/inspectors"
                ? "User Tab"
                : ""
            }
          />
          <Outlet />
        </section>
      </main>
    </>
  );
};

export default AdminLayout;
