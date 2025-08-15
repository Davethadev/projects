// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import axios from "../../../../../api/axios";
import Property from "@/components/Property";
// import { getServerSession } from "next-auth/next";
// import { authOptions } from "../../../api/auth/[...nextauth]/route";
import { getSession } from "../../../../../lib/getSession";
export default async function generateStaticParams() {
  // const authHeader = useAuthHeader();
  // const session = await getServerSession(authOptions);
  const session = await getSession();
  if (!session || !session.user?.accessToken) {
    console.log("No session or access token");
    return [];
  }

  console.log("Session found:", session.user.email);
  const headers = {
    Authorization: `Bearer ${session?.user?.accessToken}`,
    "Content-Type": "application/json",
  };
  const response = await axios.get("/request/upcoming-inspection", { headers });
  const upcomingInspections: any = await response?.data?.data;
  return upcomingInspections.map((inspection: { id: string }) => inspection.id);
}

export async function PropertyInfo({ params }: { params: { id: string } }) {
  return <Property inspectionId={params.id} />;
}
