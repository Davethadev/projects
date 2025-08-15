import { useForm, FieldValues } from "react-hook-form";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";
import { useDialog } from "@/hooks/useDialog";
import axios from "../../axios/axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

// Define a type for the expertise area object
type RequiredExpertise = {
  _id: string;
  keyword: string;
};

type Lecturer = {
  _id: string;
  title: string;
  name: string;
};

// Update the Course type to include required_expertise as an array of ExpertiseArea
type Course = {
  _id: string;
  title: string;
  code: number;
  level: string;
  unit: number;
  semester: string;
  required_expertise: RequiredExpertise[];
  lecturer: Lecturer[];
};

type User = {
  firstname: string;
  lastname: string;
  role: string;
  email: string;
  username: string;
};

const Courses = () => {
  const auth = useAuthUser<User>();
  const { toast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [allocatedCourses, setAllocatedCourses] = useState<Course[]>([]);
  const [submitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expertiseFields, setExpertiseFields] = useState([]);
  const [requiredExpertise, setRequiredExpertise] = useState([
    {
      keyword: "",
      weight: parseInt(""),
    },
  ]);

  const addRequiredExpertise = () => {
    setRequiredExpertise([
      ...requiredExpertise,
      { keyword: "", weight: parseInt("") },
    ]);
  };

  const handleKeywordChange = (index: any, value: any) => {
    const newAreas = [...requiredExpertise];
    newAreas[index].keyword = value;
    setRequiredExpertise(newAreas);
  };

  const handleWeightChange = (index: any, value: any) => {
    const newAreas = [...requiredExpertise];
    newAreas[index].weight = value;
    setRequiredExpertise(newAreas);
  };
  const { isOpen, onOpen, onClose } = useDialog();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    try {
      const response = await axios.post("/course", {
        title: data.title,
        code: parseInt(data.code),
        level: parseInt(data.level),
        unit: parseInt(data.unit),
        semester: data.semester,
        required_expertise: requiredExpertise,
      });
      if (response?.data) {
        onClose();
        toast({
          description: "Course added successfully.",
        });
        setCourses([response?.data?.course, ...courses]);
        setValue("title", "");
        setValue("code", "");
        setValue("level", "");
        setValue("unit", "");
        setValue("semester", "");
        setRequiredExpertise([
          {
            keyword: "",
            weight: parseInt(""),
          },
        ]);
      }
      // console.log({ ...data, required_expertise: requiredExpertise });
      console.log(errors.root?.message);
      // console.log({ ...data, required_expertise: requiredExpertise });
    } catch (error) {
      console.error(error);
      toast({
        description: "Course already exists",
      });
    }
  };

  const fetchOptions = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/options", { headers });
      setExpertiseFields(response?.data?.options?.expertise_fields);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCourses = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/course", { headers });
      // console.log(response?.data);
      setCourses(response?.data?.courses);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseAllocation = async () => {
    setIsSubmitting(true);
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/course/allocate", { headers });
      setAllocatedCourses(response?.data);
      // console.log(response?.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCourseRemoval = async (id: string) => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.delete(`/course/${id}`, { headers });
      if (response?.status) {
        setCourses((prevItems) => prevItems.filter((item) => item._id !== id));
        toast({
          description: "Action was successful",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOptions();
    fetchCourses();
  }, []);

  return (
    <>
      <Toaster />
      {loading ? (
        <div className="h-screen w-screen flex justify-center items-center">
          <div className="loader"></div>
        </div>
      ) : (
        <>
          <main className="w-full flex">
            <Sidebar />
            <section className="w-4/5 p-5 h-screen overflow-auto">
              <div className="flex justify-between items-center">
                <h1 className="raleway-bold text-2xl">Courses</h1>
                {auth && (
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={onOpen}
                      className="raleway-bold text-sm text-center text-white px-3 py-2 rounded-md bg-black flex items-center gap-3"
                    >
                      <span className="text-xl">+</span> Add New Course
                    </Button>
                    <Button
                      onClick={handleCourseAllocation}
                      disabled={isSubmitting}
                      className="raleway-bold text-sm text-center text-white w-48 py-2 rounded-md bg-[#026432] flex items-center gap-3"
                    >
                      {submitting ? (
                        <div>
                          <img src="../spinner.svg" alt="" />
                        </div>
                      ) : (
                        "Allocate courses"
                      )}
                    </Button>
                  </div>
                )}
              </div>
              <Dialog
                open={isOpen}
                onOpenChange={onClose}
                defaultOpen={isOpen}
                modal
              >
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="raleway-bold text-black text-xl">
                      Add New Course
                    </DialogTitle>
                    <DialogDescription className="raleway-bold">
                      Enter course details to add new course
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label htmlFor="title" className="raleway-bold text-sm">
                        Title
                      </label>
                      <input
                        id="title"
                        type="text"
                        placeholder="Enter course title"
                        {...register("title", { required: true })}
                        className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 place-content-center">
                      <div>
                        <label htmlFor="code" className="raleway-bold text-sm">
                          Code
                        </label>
                        <input
                          id="code"
                          type="text"
                          placeholder="Enter course code"
                          {...register("code", {
                            required: true,
                            maxLength: 3,
                          })}
                          className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal"
                        />
                      </div>
                      <div>
                        <label htmlFor="level" className="raleway-bold text-sm">
                          Level
                        </label>
                        <select
                          {...register("level", { required: true })}
                          className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal"
                        >
                          <option value="" className="raleway-bold text-sm">
                            --select level--
                          </option>
                          <option value="100">100 LEVEL</option>
                          <option value="200">200 LEVEL</option>
                          <option value="300">300 LEVEL</option>
                          <option value="400">400 LEVEL</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 place-content-center">
                      <div>
                        <label htmlFor="unit" className="raleway-bold text-sm">
                          Unit
                        </label>
                        <input
                          id="unit"
                          type="text"
                          placeholder="Enter course unit"
                          {...register("unit", { required: true })}
                          className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="semester"
                          className="raleway-bold text-sm"
                        >
                          Semester
                        </label>
                        <select
                          {...register("semester", { required: true })}
                          className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal"
                        >
                          <option value="" className="raleway-bold text-sm">
                            --select semester--
                          </option>
                          <option value="first">FIRST SEMESTER</option>
                          <option value="second">SECOND SEMESTER</option>
                        </select>
                      </div>
                    </div>
                    {/* Render expertise areas */}
                    {requiredExpertise.map((area, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-2 place-content-center gap-4"
                      >
                        <div>
                          <label className="raleway-bold text-sm">
                            Required Expertise Area {index + 1}
                          </label>
                          <select
                            onChange={(e) =>
                              handleKeywordChange(index, e.target.value)
                            }
                            value={area.keyword}
                            className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-5 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal" // You can adjust the class as needed
                          >
                            {/* Render expertise options */}
                            <option value="" className="raleway-bold text-sm">
                              --select expertise area--
                            </option>
                            {expertiseFields.map((item, index) => {
                              return (
                                <option
                                  key={index}
                                  value={item}
                                  className="raleway-bold text-sm"
                                >
                                  {item}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        <div>
                          <label className="raleway-bold text-sm">
                            Weight
                            <span className="raleway-normal text-xs block">
                              (Higher values indicate more relevance)
                            </span>
                          </label>
                          <select
                            onChange={(e) =>
                              handleWeightChange(index, e.target.value)
                            }
                            value={area.weight}
                            className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 raleway-normal placeholder:raleway-normal" // You can adjust the class as needed
                          >
                            {/* Render weight options */}
                            <option value="" className="raleway-bold text-sm">
                              --select weight--
                            </option>
                            <option value="5">5</option>
                            <option value="4">4</option>
                            <option value="3">3</option>
                            <option value="2">2</option>
                            <option value="1">1</option>
                          </select>
                        </div>
                      </div>
                    ))}
                    <Button
                      type="button"
                      className="bg-black text-white text-xs raleway-bold w-auto py-1 mt-2"
                      onClick={addRequiredExpertise}
                    >
                      + Add Expertise Area
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#026432] text-white raleway-bold w-24 mt-4 ml-auto flex justify-center items-center"
                    >
                      {isSubmitting ? (
                        <div>
                          <img src="../spinner.svg" alt="" />
                        </div>
                      ) : (
                        "Add"
                      )}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
              <div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="raleway-bold text-sm">
                        Course title
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Course code
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Level
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Unit
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Semester
                      </TableHead>
                      <TableHead className="raleway-bold text-sm">
                        Scope
                      </TableHead>
                      {allocatedCourses && allocatedCourses.length > 0 && (
                        <TableHead className="raleway-bold text-sm">
                          Lecturer(s)
                        </TableHead>
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allocatedCourses && allocatedCourses.length > 0
                      ? allocatedCourses.map((course) => {
                          const {
                            _id,
                            title,
                            code,
                            level,
                            unit,
                            semester,
                            required_expertise,
                            lecturer,
                          } = course;
                          return (
                            <TableRow key={_id}>
                              <TableCell className="raleway-bold text-sm">
                                {title}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                COS {code}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                {level}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                {unit}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm uppercase">
                                {semester}
                              </TableCell>
                              <TableCell>
                                <ul>
                                  {required_expertise.map((item) => {
                                    const { _id, keyword } = item;
                                    return (
                                      <li
                                        key={_id}
                                        className="raleway-bold text-sm"
                                      >
                                        {keyword}
                                      </li>
                                    );
                                  })}
                                </ul>
                              </TableCell>
                              <TableCell>
                                {lecturer?.map((item) => {
                                  const { _id, name, title } = item;
                                  return (
                                    <li
                                      key={_id}
                                      className="raleway-bold text-sm"
                                    >
                                      {`${title} ${name}`}
                                    </li>
                                  );
                                })}
                              </TableCell>
                            </TableRow>
                          );
                        })
                      : courses.map((course) => {
                          const {
                            _id,
                            title,
                            code,
                            level,
                            unit,
                            semester,
                            required_expertise,
                            // lecturer,
                          } = course;
                          return (
                            <TableRow key={_id}>
                              <TableCell className="raleway-bold text-sm">
                                {title}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                COS {code}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                {level}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm">
                                {unit}
                              </TableCell>
                              <TableCell className="raleway-bold text-sm uppercase">
                                {semester}
                              </TableCell>
                              <TableCell>
                                <ul>
                                  {required_expertise.map((item) => {
                                    const { _id, keyword } = item;
                                    return (
                                      <li
                                        key={_id}
                                        className="raleway-bold text-sm"
                                      >
                                        {keyword}
                                      </li>
                                    );
                                  })}
                                </ul>
                              </TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger>
                                    <div className="w-1 h-1">
                                      <img
                                        src="../ellipsis-vertical-solid.svg"
                                        alt=""
                                      />
                                    </div>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="p-3 mt-2 w-[150px]">
                                    <div className="space-y-2 w-[90%] mx-auto">
                                      <Link to={`course/${_id}/edit`}>
                                        <button className="raleway-bold text-black text-sm text-left w-full">
                                          Edit
                                        </button>
                                      </Link>
                                      <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                                      <button
                                        onClick={() => handleCourseRemoval(_id)}
                                        className="raleway-bold text-[#AE1E1E] text-sm text-left w-full"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  </DropdownMenuContent>
                                </DropdownMenu>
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

export default Courses;
