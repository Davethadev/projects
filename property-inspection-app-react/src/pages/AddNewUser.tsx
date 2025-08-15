import { useNavigate } from "react-router-dom";
import { FieldValues, useForm } from "react-hook-form";

import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";

import { useGlobalContext } from "@/context/UserContext";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";

import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AddNewUser = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const form = useForm();
  const onSubmit = async (data: FieldValues) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast({
      description: "User created successfully!!!",
    });
    navigate("/users");
  };
  console.log(form.formState.errors);

  const { isUserInfo, setIsUserInfo } = useGlobalContext();

  return (
    <>
      <Toaster />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full relative">
          <h1 className="text-lg md:text-2xl text-black inter-bold">
            User Tab
          </h1>
          <div onClick={() => setIsUserInfo(!isUserInfo)} className="md:hidden">
            <img src="../profile-avatar-2.png" alt="" className="w-16" />
          </div>
          <UserInfo />
        </div>
        <MobileMenu />
        <div className="space-y-1 py-4">
          <p className="inter-normal text-sm text-[#3E3F3E]">Add New User</p>
          <span className="block h-[1px] w-full bg-[#C3C3C3]"></span>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 w-full md:w-3/4 mx-auto gap-5 md:gap-12 pt-4 md:pt-20">
              <input
                type="text"
                placeholder="First Name"
                {...form.register("first-name", {
                  required: true,
                  min: 2,
                  maxLength: 50,
                })}
                className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                {...form.register("last-name", {
                  required: true,
                  min: 2,
                  maxLength: 50,
                })}
                className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              <FormField
                control={form.control}
                name="sex"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-[#EAF2ED] w-full h-[48px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none">
                          <SelectValue placeholder="Female" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <input
                type="text"
                placeholder="Location"
                {...form.register("location", {})}
                className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                {...form.register("email-address", {})}
                className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone number"
                {...form.register("phone-number", {
                  required: true,
                  maxLength: 11,
                })}
                className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
              />
            </div>
            <button className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] mt-20 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center">
              {form.formState.isSubmitting ? (
                <div className="flex justify-center">
                  <img src="../spinner1-small.svg" alt="" />
                </div>
              ) : (
                "Submit"
              )}
            </button>
          </form>
        </Form>
      </section>
    </>
  );
};

export default AddNewUser;
