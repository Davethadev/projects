import InspectorSidebar from "./InpectorSidebar";
import { Outlet } from "react-router-dom";

const InspectorLayout = () => {
  return (
    <main className="w-full flex">
      <InspectorSidebar />
      <section className="w-full lg:w-5/6">
        <Outlet />
      </section>
    </main>
  );
};

export default InspectorLayout;
