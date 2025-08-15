import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../api/auth/[...nextauth]/route";

// import { cookies } from "next/headers";
import axios from "../../../../../api/axios";
import Property from "../../../../components/Property";

export async function generateStaticParams() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
  // const accessToken = getAccessTokenFromCookies();
  // console.log("Access Token: ", accessToken);
  // if (!accessToken) throw new Error("Unauthorized");
  const headers = {
    Authorization: `Bearer ${session.user.accessToken}`,
    "Content-Type": "application/json",
  };

  try {
    const response = await axios.get("/request/upcoming-inspection", {
      headers,
    });
    const upcomingInspections = response.data.data;
    return upcomingInspections.map((inspection: { id: string }) => ({
      id: inspection.id,
    }));
  } catch (error) {
    console.error("Error fetching inspections:", error);
    return [];
  }
}

export default async function PropertyInfo({
  params,
}: {
  params: { id: string };
}) {
  // const cookieStore = cookies();
  // const accessToken = cookieStore.get("next-auth.session-token")?.value;
  // const session = await getServerSession(authOptions);
  // console.log("Server Session Access Token: ", session?.user.accessToken);
  return <Property inspectionId={params.id} />;
}

// function getAccessTokenFromCookies() {
//   const cookieStore = cookies();
//   const accessToken = cookieStore.get("next-auth.session-token")?.value;
//   return accessToken || "";
// }
