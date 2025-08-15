"use client";

import AdminSidebar from "@/components/AdminSidebar";
import { MobileAdminSidebar } from "@/components/MobileAdminSidebar";
import Topbar from "@/components/Topbar";

import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";

// import NextAuth from "@auth-kit/next/NextAuth";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    // <NextAuth fallbackPath="/login">
    // </NextAuth>
    <>
      <Toaster position="top-right" />
      <MobileAdminSidebar />
      <main className="w-full flex">
        <AdminSidebar />
        <section className="w-full lg:w-5/6 p-2 md:p-5 min-h-screen bg-white h-screen overflow-hidden overflow-y-auto">
          <Topbar
            title={
              pathname === "/admin/dashboard"
                ? "Good Day"
                : pathname === "/payments"
                ? "Payments"
                : pathname === "/inspections"
                ? "Inspections"
                : pathname === "/users"
                ? "User Tab"
                : pathname === "/inspectors"
                ? "User Tab"
                : ""
            }
          />
          <div>{children}</div>
        </section>
      </main>
    </>
  );
}
