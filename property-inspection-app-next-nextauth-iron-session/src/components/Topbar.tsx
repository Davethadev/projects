"use client";

import { useSheet } from "../hooks/useSheet";
import { usePathname } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { MobileMenu } from "./MobileMenu";
import { UserInfo } from "./UserInfo";

import { AlignJustify, ArrowLeft } from "lucide-react";

import Image from "next/image";

const Topbar = ({ title }: { title: string }) => {
  const pathname = usePathname();
  const { onSheetOpen } = useSheet();

  const paths = [
    "/property",
    "/user/request",
    "/inspection",
    "/inspection/property",
    "/profile",
    "/request",
    "/property-inspector/report",
    "/account",
    "/payments",
    "/inspections",
    "/users",
    "/inspectors",
  ];

  const includedPaths = ["/property", "/user/request"];

  const showBack = paths.some((path) => pathname.includes(path));
  const showBackLg = includedPaths.some((path) => pathname.includes(path));

  return (
    <>
      {pathname !== "/inspection" && (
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
            <h1 className="text-lg md:text-2xl text-black inter-bold w-full">
              {title}
            </h1>
          </div>
          <UserInfo />
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={onSheetOpen} className="inter-bold">
              <AlignJustify color="black" />
            </button>
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Image
                    src="/profile-avatar-2.png"
                    alt=""
                    width={64}
                    height={64}
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <MobileMenu />
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Topbar;
