import axios from "./axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

export async function GET() {
    const authHeader = useAuthHeader();
    try {
        const response = await axios.get(`/request/upcoming-inspection`, {
            headers: {
                Authorization: authHeader,
                "Content-Type": "application/json",
            },
        });
        return response?.data?.data;
    } catch (error: any) {
        throw new Error
    }
}
