// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../../../../../api/axios";
import Inspection from "@/components/Inspection";
// import { getServerSession } from "next-auth/next";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getSession } from "../../../../../../lib/getSession";

export default async function generateStaticParams() {
  // const session = await getServerSession(authOptions);
  // const authHeader = useAuthHeader();
  const session = await getSession();
  const headers = {
    Authorization: `Bearer ${session?.user?.accessToken}`,
    "Content-Type": "application/json",
  };
  const response = await axios.get("/request/request-history-propertymanager", {
    headers,
  });
  const requestHistory: any = await response?.data?.data?.history;
  return requestHistory.map((request: { id: any }) => request.id);
}

export async function RequestDetails({ params }: { params: { id: string } }) {
  return <Inspection requestId={params.id} />;
}
