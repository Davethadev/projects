"use client";

import { usePathname } from "next/navigation";

import { Toaster } from "react-hot-toast";

import Topbar from "@/components/Topbar";
import InspectorSidebar from "../../components/InpectorSidebar";
import { MobileInspectorSidebar } from "@/components/MobileInspectorSidebar";

// import NextAuth from "@auth-kit/next/NextAuth";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const pathnames = [
    "/property-inspector/report/create",
    "/account/update-password",
  ];
  const excludedPaths = pathnames.some((path) => pathname.includes(path));

  return (
    // <NextAuth fallbackPath="/login">
    // </NextAuth>
    <>
      <Toaster position="top-right" />
      <MobileInspectorSidebar />
      <main className="w-full flex">
        <InspectorSidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          {!excludedPaths && (
            <Topbar
              title={
                pathname === "/dashboard"
                  ? "Good Day"
                  : pathname === "/profile"
                  ? "Profile"
                  : pathname === "/request"
                  ? "Request"
                  : pathname === "/property-inspector/report"
                  ? "Report"
                  : pathname === "/account"
                  ? "Profile"
                  : ""
              }
            />
          )}
          <div>{children}</div>
        </section>
      </main>
    </>
  );
}
