"use client";

import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { MobileSidebar } from "../../components/MobileSidebar";

// import NextAuth from "@auth-kit/next/NextAuth";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    // <NextAuth fallbackPath="/login">
    // </NextAuth>
    <>
      <Toaster position="top-right" />
      <MobileSidebar />
      <main className="w-full flex">
        <Sidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          {pathname !== "/profile/update-password" && (
            <Topbar
              title={
                pathname === "/home"
                  ? "Good Day"
                  : pathname === "/profile"
                  ? "Profile"
                  : "Property"
              }
            />
          )}
          <div>{children}</div>
        </section>
      </main>
    </>
  );
}
