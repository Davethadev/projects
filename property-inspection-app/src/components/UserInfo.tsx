import useAuthUser from "react-auth-kit/hooks/useAuthUser";

type User = {
  name: string;
  role: number | null;
};

export const UserInfo = () => {
  const auth = useAuthUser<User>();

  return (
    <div className="lg:flex items-center justify-end gap-2 w-full hidden">
      <div>
        <img src="/profile-avatar-2.png" alt="" className="w-16" />
      </div>
      <div className="grid grid-cols-1 gap-0.5">
        <h3 className="inter-bold text-black">{auth?.name}</h3>
        <p className="inter-normal text-sm text-[#3E3F3E]">
          {auth?.role === 1
            ? "Landlord"
            : auth?.role === 2
            ? "Property Manager"
            : auth?.role === 3
            ? "Property Inspector"
            : "Admin"}
        </p>
      </div>
    </div>
  );
};
