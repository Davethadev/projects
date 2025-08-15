import { useSheet } from "../hooks/useSheet";
import { useLocation } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { MobileMenu } from "./MobileMenu";
import { UserInfo } from "./UserInfo";

import { AlignJustify, ArrowLeft } from "lucide-react";

const Topbar = ({ title }: { title: string }) => {
  const location = useLocation();
  const { onSheetOpen } = useSheet();

  const paths = [
    "/property",
    "/user/request",
    "/inspection",
    "/properties",
    "/inspection/property",
    "/profile",
    "/request",
    "/report",
    "/account",
    "/payments",
    "/inspections",
    "/users",
    "/inspectors",
  ];

  const showBack = paths.some((path) => location.pathname.includes(path));
  const showTitle = ["/inspection", "/properties"].some((path) =>
    location.pathname.includes(path)
  );
  const showBackLg = ["/property", "/user/request"].some((path) =>
    location.pathname.includes(path)
  );

  return (
    <>
      <div className="flex items-center justify-between w-full pb-4 relative">
        <div className="flex items-center gap-4 w-1/2">
          {showBack && (
            <ArrowLeft
              className={`${
                showBackLg ? "" : "lg:hidden"
              } hover:cursor-pointer`}
              color="black"
              onClick={() => history.back()}
            />
          )}
          {!showTitle && (
            <h1 className="text-lg md:text-2xl text-black inter-bold w-full">
              {title}
            </h1>
          )}
        </div>
        <UserInfo />
        <div className="lg:hidden flex items-center gap-4">
          <button onClick={onSheetOpen} className="inter-bold">
            <AlignJustify color="black" />
          </button>
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <img src="/profile-avatar-2.png" alt="" className="w-16 h-16" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <MobileMenu />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </>
  );
};

export default Topbar;
