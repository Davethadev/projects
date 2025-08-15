// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../../../../api/axios";
import ViewReportPDF from "@/components/ViewReportPDF";
import { getSession } from "../../../../../lib/getSession";
// import { getServerSession } from "next-auth/next";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function generateStaticParams() {
  const session = await getSession();
  // const authHeader = useAuthHeader();
  // const session = await getServerSession(authOptions);
  const headers = {
    Authorization: `Bearer ${session?.user?.accessToken}`,
    "Content-Type": "application/json",
  };
  const response = await axios.get("/reports/getreports", {
    headers,
  });
  const reports: any = await response?.data?.data;
  return reports.map((report: { id: any }) => report.id);
}

export default async function ViewReport({
  params,
}: {
  params: { id: string };
}) {
  return <ViewReportPDF reportId={params.id} />;
}
