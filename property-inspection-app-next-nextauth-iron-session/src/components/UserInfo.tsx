"use client";

import { useEffect, useState } from "react";
// import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { getSession } from "../../lib/getSession";

// type User = {
//   name: string;
//   role: number;
// };

export const UserInfo = async () => {
  // const auth = useAuthUser<User>();
  // const { data: session } = getSession();
  const session = await getSession();
  const [name, setName] = useState("");
  const [role, setRole] = useState<number>();

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name);
      setRole(session.user.role);
    }
  }, []);

  return (
    <div className="lg:flex items-center justify-end gap-2 w-full hidden">
      <div>
        <img src="/profile-avatar-2.png" alt="" className="w-16" />
      </div>
      <div className="grid grid-cols-1 gap-0.5">
        <h3 className="inter-bold text-black">{name}</h3>
        <p className="inter-normal text-sm text-[#3E3F3E]">
          {role === 1
            ? "Landlord"
            : role === 2
            ? "Property Manager"
            : role === 3
            ? "Property Inspector"
            : "Admin"}
        </p>
      </div>
    </div>
  );
};
