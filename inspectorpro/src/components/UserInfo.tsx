"use client";

// import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
// import useAuthUser from "react-auth-kit/hooks/useAuthUser";

// type User = {
//   name: string;
//   role: number;
// };

export const UserInfo = () => {
  const { data: session } = useSession();
  // const auth = useAuthUser<User>();
  // const [name, setName] = useState("");
  // const [role, setRole] = useState<number | null>(null);

  // useEffect(() => {
  //   if (auth) {
  //     setName(auth.name);
  //     setRole(auth.role);
  //   }
  // }, []);

  useEffect(() => {
    console.log("user: ", session?.user);
  }, []);

  return (
    <div className="lg:flex items-center justify-end gap-2 w-full hidden">
      <div>
        <img src="/profile-avatar-2.png" alt="" className="w-16" />
      </div>
      <div className="grid grid-cols-1 gap-0.5">
        <h3 className="inter-bold text-black">{session?.user.name}</h3>
        <p className="inter-normal text-sm text-[#3E3F3E]">
          {session?.user.role === 1
            ? "Landlord"
            : session?.user.role === 2
            ? "Property Manager"
            : session?.user.role === 3
            ? "Property Inspector"
            : "Admin"}
        </p>
      </div>
    </div>
  );
};
