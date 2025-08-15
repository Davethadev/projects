import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// import { Providers } from "./providers";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "InspectorPro",
  description: "Maintaining the Value of your Real Estate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const queryClient = new QueryClient();
  return (
    // <QueryClientProvider client={queryClient}>
    // </QueryClientProvider>

    <html lang="en">
      <body className={inter.className}>
        {/* <Providers></Providers> */}
        {children}
      </body>
    </html>
  );
}
