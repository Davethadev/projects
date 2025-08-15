import { useForm, FieldValues } from "react-hook-form";
import { Button } from "@/components/ui/button";
import axios from "../../axios/axios";
import Swal from "sweetalert2";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [expertiseFields, setExpertiseFields] = useState([]);
  const [expertiseAreas, setExpertiseAreas] = useState<string[]>([]);
  const [titles, setTitles] = useState([]);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    if (checked) {
      setExpertiseAreas((prevAreas) => [...prevAreas, value]);
    } else {
      setExpertiseAreas((prevAreas) =>
        prevAreas.filter((area) => area !== value)
      );
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    try {
      const response = await axios.post("/lecturer", {
        title: data.title,
        firstname: data.firstname,
        lastname: data.lastname,
        expertise_areas: expertiseAreas,
      });
      if (response?.data?.lecturer) {
        Swal.fire({
          title: "Registration Successfull!",
          text: "You have successfully registered",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Go to home",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/lecturers");
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
    console.log({ ...data, expertise_areas: expertiseAreas });
    console.log(errors);
    // console.log({ ...data, required_expertise: requiredExpertise });
  };

  const fetchOptions = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get("/options", { headers });
      setExpertiseFields(response?.data?.options?.expertise_fields);
      setTitles(response?.data?.options?.title);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOptions();
  }, []);

  return (
    <main className="w-[80%] mx-auto py-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <h1 className="raleway-bold text-xl">Welcome</h1>
        <p className="raleway-bold text-sm">
          Fill in your details into the form, register and the system will
          allocate a course to you based on your selected areas of expertise
        </p>
        <div className="grid grid-cols-2 gap-4 place-content-center">
          <div>
            <label htmlFor="first-name" className="raleway-bold text-sm">
              First name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="Please enter first name"
              {...register("firstname", { required: true })}
              className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 open-sans-normal placeholder:open-sans-normal"
            />
          </div>
          <div>
            <label htmlFor="last-name" className="raleway-bold text-sm">
              Last name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Please enter last name"
              {...register("lastname", { required: true })}
              className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 open-sans-normal placeholder:open-sans-normal"
            />
          </div>
        </div>
        <div>
          <label htmlFor="title" className="raleway-bold text-sm">
            Title
          </label>
          <select
            {...register("title", { required: true })}
            className="flex h-10 w-full rounded-sm border border-slate-200 bg-white px-3 py-2 mt-1 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#026432] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 open-sans-normal placeholder:open-sans-normal"
          >
            <option value="" className="raleway-bold text-sm">
              --select title--
            </option>
            {titles.map((item, index) => {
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
          <h2 className="raleway-bold text-sm mb-2">Expertise Fields</h2>
          {/* Render expertise areas */}
          <div className="grid grid-cols-4 gap-2">
            {expertiseFields.map((item, index) => {
              return (
                <div key={index} className="flex items-center gap-2">
                  <input
                    id={item}
                    type="checkbox"
                    value={item}
                    onChange={handleCheckboxChange}
                  />
                  <label className="raleway-bold text-sm" htmlFor={item}>
                    {item}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
        <Button
          type="submit"
          className="bg-[#026432] text-white raleway-bold w-48 mt-4 mx-auto flex justify-center items-center"
        >
          {isSubmitting ? (
            <div>
              <img src="../spinner.svg" alt="" />
            </div>
          ) : (
            "Register"
          )}
        </Button>
      </form>
    </main>
  );
};

export default Register;
