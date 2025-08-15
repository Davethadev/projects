import RequestForm from "@/components/RequestForm";
import { UserInfo } from "@/components/UserInfo";
import { ArrowLeft } from "lucide-react";

const Request = () => {
  return (
    <section className="w-full min-h-screen bg-white px-3 py-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
      <div className="flex items-center justify-between w-full relative">
        <div className="flex items-center gap-4">
          <ArrowLeft
            className="md:hidden"
            color="black"
            onClick={() => history.back()}
          />
          <h1 className="text-lg md:text-2xl text-black inter-bold">
            Property
          </h1>
        </div>
        <UserInfo />
      </div>
      <span className="block h-[1px] w-full mx-auto mt-3 mb-8 bg-[#C3C3C3]"></span>
      <div>
        <RequestForm />
      </div>
    </section>
  );
};

export default Request;
