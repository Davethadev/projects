import axios from "../../axios/axios";
import { useForm, FieldValues } from "react-hook-form";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Sidebar from "@/components/Sidebar";

type RequiredExpertise = {
  _id: string;
  keyword: string;
};

type Course = {
  _id: string;
  title: string;
  code: number;
  level: string;
  unit: number;
  semester: string;
  required_expertise: RequiredExpertise[];
};

const EditCourse = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course>();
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

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    try {
      const response = await axios.patch(`/course/${id}`, {
        title: data.title,
        code: parseInt(data.code),
        level: parseInt(data.level),
        unit: parseInt(data.unit),
        semester: data.semester,
        required_expertise: requiredExpertise,
      });
      if (response?.data) {
        toast({
          description: "Course updated successfully.",
        });
        navigate("/courses");
      }
      // console.log({ ...data, required_expertise: requiredExpertise });
      console.log(errors.root?.message);
      // console.log({ ...data, required_expertise: requiredExpertise });
    } catch (error) {
      console.error(error);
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

  const fetchCourse = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/course/${id}`, { headers });
      // console.log(response?.data);
      setCourse(response?.data?.course);
    } catch (error) {
      console.error(error);
    } finally {
      console.log(course);
    }
  };

  useEffect(() => {
    fetchOptions();
    fetchCourse();
  }, []);

  setValue("title", course?.title ?? "");
  setValue("code", course?.code);
  setValue("level", course?.level);
  setValue("unit", course?.unit ?? "");
  setValue("semester", course?.semester ?? "");
  //   setValue("required_expertise", course?.required_expertise ?? "");

  return (
    <>
      <Toaster />
      <main className="w-full flex">
        <Sidebar />
        <div className="w-4/5 space-y-4 p-5">
          <h1 className="raleway-bold text-xl">Edit Course</h1>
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
                <label htmlFor="semester" className="raleway-bold text-sm">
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
                    onChange={(e) => handleKeywordChange(index, e.target.value)}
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
                    onChange={(e) => handleWeightChange(index, e.target.value)}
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
                  <img src="./spinner.svg" alt="" />
                </div>
              ) : (
                "Update"
              )}
            </Button>
          </form>
        </div>
      </main>
    </>
  );
};

export default EditCourse;
