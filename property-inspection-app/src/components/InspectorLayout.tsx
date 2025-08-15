import Topbar from "./Topbar";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import InspectorSidebar from "./InpectorSidebar";
import { MobileInspectorSidebar } from "./MobileInspectorSidebar";

const InspectorLayout = () => {
  const location = useLocation();

  const pathnames = [
    "/report/create",
    "/account/update-password",
  ];
  const excludedPaths = pathnames.some((path) =>
    location.pathname.includes(path)
  );

  return (
    <>
      <Toaster position="top-right" />
      <MobileInspectorSidebar />
      <main className="w-full flex">
        <InspectorSidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          {!excludedPaths && (
            <Topbar
              title={
                location.pathname === "/dashboard"
                  ? "Good Day"
                  : location.pathname === "/profile"
                  ? "Profile"
                  : location.pathname === "/request"
                  ? "Request"
                  : location.pathname === "/report"
                  ? "Report"
                  : location.pathname === "/account"
                  ? "Profile"
                  : ""
              }
            />
          )}
          <Outlet />
        </section>
      </main>
    </>
  );
};

export default InspectorLayout;
