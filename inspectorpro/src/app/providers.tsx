"use client";

import React from "react";
// import AuthProvider from "react-auth-kit/AuthProvider";

// import { store } from "@/store/authStore";
import { SessionProvider } from "next-auth/react";
const Providers = ({ children }: { children: React.ReactNode }) => {
  return <SessionProvider>{children}</SessionProvider>;
};

export default Providers;
