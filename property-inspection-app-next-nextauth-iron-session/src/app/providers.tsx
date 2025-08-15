// "use client";

// import React from "react";
// import AuthProvider from "react-auth-kit/AuthProvider";

// import { store } from "@/store/authStore";

// const Providers = ({ children }: { children: React.ReactNode }) => {
//   return <AuthProvider store={store}>{children}</AuthProvider>;
// };

// export default Providers;

"use client";

import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
