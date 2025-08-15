import RescheduleInspectionForm from "@/components/RescheduleInspectionForm";

import { useGlobalContext } from "@/context/UserContext";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";

const RescheduleInspection = () => {
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  return (
    <section className="w-full min-h-screen bg-white px-3 py-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
      <div className="flex items-center justify-between w-full relative">
        <h1 className="text-lg md:text-2xl text-black inter-bold">Property</h1>
        <div onClick={() => setIsUserInfo(!isUserInfo)} className="md:hidden">
          <img src="../profile-avatar-2.png" alt="" className="w-16" />
        </div>
        <UserInfo />
      </div>
      <MobileMenu />
      <span className="block h-[1px] w-full mx-auto mt-3 mb-8 bg-[#C3C3C3]"></span>
      <div>
        <RescheduleInspectionForm />
      </div>
    </section>
  );
};

export default RescheduleInspection;
