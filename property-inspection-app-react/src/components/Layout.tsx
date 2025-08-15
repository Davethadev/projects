import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <main className="w-full flex">
      <Sidebar />
      <section className="w-full lg:w-5/6">
        <Outlet />
      </section>
    </main>
  );
};

export default Layout;
