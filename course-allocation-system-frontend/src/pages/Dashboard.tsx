import Sidebar from "@/components/Sidebar";
import axios from "../../axios/axios";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import { useState, useEffect } from "react";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

type User = {
  firstname: string;
  lastname: string;
  role: string;
  email: string;
  username: string;
};

const Dashboard = () => {
  const auth = useAuthUser<User>();
  const [loading, setLoading] = useState(true);
  const [totalCourses, setTotalCourses] = useState(null);
  const [totalLecturers, setTotalLecturers] = useState(null);

  const fetchTotal = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/dashboard", { headers });
      // console.log(response?.data?.dashboard);
      setTotalCourses(response?.data?.total_courses);
      setTotalLecturers(response?.data?.total_lecturers);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTotal();
  }, []);

  return (
    <>
      {loading ? (
        <div className="h-screen w-screen flex justify-center items-center">
          <div className="loader"></div>
        </div>
      ) : (
        <>
          <main className="w-full flex">
            <Sidebar />
            <section className="w-4/5 p-5">
              <div className="flex justify-between items-center">
                <h1 className="raleway-bold text-2xl">Dashboard</h1>
                <div className="grid grid-cols-1 gap-0.5">
                  <h2 className="raleway-bold text-base">{`${auth?.firstname} ${auth?.lastname}`}</h2>
                  <p className="raleway-normal text-sm">{auth?.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 w-3/4 mt-4">
                <Card className="border-[#026432] border-l-4">
                  <CardHeader>
                    <CardTitle className="raleway-bold text-xl">
                      Total Courses
                    </CardTitle>
                  </CardHeader>
                  <CardFooter className="flex justify-end">
                    <p className="raleway-bold text-2xl">{totalCourses}</p>
                  </CardFooter>
                </Card>
                <Card className="border-[#026432] border-l-4">
                  <CardHeader>
                    <CardTitle className="raleway-bold text-xl">
                      Total Lecturers
                    </CardTitle>
                  </CardHeader>
                  <CardFooter className="flex justify-end">
                    <p className="raleway-bold text-2xl">{totalLecturers}</p>
                  </CardFooter>
                </Card>
              </div>
            </section>
          </main>
        </>
      )}
    </>
  );
};

export default Dashboard;
