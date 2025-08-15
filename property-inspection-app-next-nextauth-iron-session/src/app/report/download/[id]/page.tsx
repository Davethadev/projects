// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../../../../api/axios";
import DownloadReport from "@/components/ReportDownload";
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
  const response = await axios.get("/request/request-history-propertymanager", {
    headers,
  });
  const requests: any = await response?.data?.data?.history;
  const filteredRequests = requests.filter(
    (request: { status: number }) => request.status === 4
  );
  return filteredRequests.map((request: { id: any }) => request.id);
}

export default async function ViewReport({
  params,
}: {
  params: { id: string };
}) {
  return <DownloadReport requestId={params.id} />;
}
