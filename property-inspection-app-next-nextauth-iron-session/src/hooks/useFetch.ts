import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const useFetch = (fn: () => any) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const res = await fn();
            setData(res);
        } catch (error: any) {
            toast.error(error.response.data?.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return { data, isLoading };
};

export default useFetch;