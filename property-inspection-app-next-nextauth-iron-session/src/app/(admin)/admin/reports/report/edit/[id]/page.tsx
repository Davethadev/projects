// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../../../../../../../api/axios";
import EditReport from "@/components/EditReport";
// import { getServerSession } from "next-auth/next";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getSession } from "../../../../../../../../lib/getSession";

export async function generateStaticParams() {
  // const authHeader = useAuthHeader();
  // const session = await getServerSession(authOptions);
  const session = await getSession();
  const headers = {
    Authorization: `Bearer ${session?.user?.accessToken}`,
    "Content-Type": "application/json",
  };
  const response = await axios.get("/admin/getreports", {
    headers,
  });
  const reports: any = await response?.data?.data;
  return reports.map((report: { id: any }) => report.id);
}

export default async function EditReportInfo({
  params,
}: {
  params: { id: string };
}) {
  return <EditReport reportId={params.id} />;
}
