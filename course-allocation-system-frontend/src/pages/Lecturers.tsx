import Sidebar from "@/components/Sidebar";
import axios from "../../axios/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useEffect, useState } from "react";

type AllocatedCoursesType = {
  code: number;
};

type Lecturer = {
  firstname: string;
  lastname: string;
  title: string;
  expertise_areas: string[];
  courses: AllocatedCoursesType[];
};

const Lecturers = () => {
  const [loading, setLoading] = useState(true);
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);

  const fetchLecturers = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/lecturer", { headers });
      console.log(response?.data?.lecturers);
      setLecturers(response?.data?.lecturers);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLecturers();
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
            <section className="w-4/5 p-5 h-screen overflow-auto">
              <h1 className="raleway-bold text-2xl">Lecturers</h1>
              <div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="raleway-bold text-sm">
                        Title
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Last name
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        First name
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Specialization
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Allocated Courses
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lecturers.map((lecturer, index) => {
                      const {
                        title,
                        firstname,
                        lastname,
                        expertise_areas,
                        courses,
                      } = lecturer;
                      return (
                        <TableRow key={index}>
                          <TableCell className="raleway-bold text-sm">
                            {title}
                          </TableCell>
                          <TableCell className="raleway-bold text-sm">
                            {lastname}
                          </TableCell>
                          <TableCell className="raleway-bold text-sm">
                            {firstname}
                          </TableCell>
                          <TableCell className="raleway-bold text-sm">
                            <ul>
                              {expertise_areas.map((item) => {
                                return (
                                  <li className="raleway-bold text-sm">
                                    {item}
                                  </li>
                                );
                              })}
                            </ul>
                          </TableCell>
                          <TableCell className="raleway-bold text-sm">
                            <ul>
                              {courses.map((item) => {
                                const { code } = item;
                                return (
                                  <li className="raleway-bold text-sm">
                                    COS {code}
                                  </li>
                                );
                              })}
                            </ul>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </section>
          </main>
        </>
      )}
    </>
  );
};

export default Lecturers;
