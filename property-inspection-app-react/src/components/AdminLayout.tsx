import AdminSidebar from "./AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <main className="w-full flex">
      <AdminSidebar />
      <section className="w-full lg:w-5/6">
        <Outlet />
      </section>
    </main>
  );
};

export default AdminLayout;
