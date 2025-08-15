"use client";

import { useState, useEffect } from "react";
import { getSession } from "../../lib/getSession";
import { formatDateFn } from "../utils/formatDateFn";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { IconDotsVertical } from "@tabler/icons-react";

import axios from "../../api/axios";
import toast from "react-hot-toast";
import Link from "next/link";

type NewSignup = {
  id: number;
  name: string;
  home_address: string;
  phone_number: string;
  email: string;
  created_at: string;
  certificate: string;
};

const NewSignups = async () => {
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
  const [newSignups, setNewSignups] = useState<NewSignup[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredNewSignups = newSignups.filter(
    (newSignup) =>
      newSignup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      newSignup.home_address
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      newSignup.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      newSignup.phone_number.includes(searchQuery) ||
      newSignup.created_at.includes(searchQuery)
  );

  const fetchNewSignups = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/newsignups", { headers });
      if (response) {
        setNewSignups(response?.data?.data);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApproveInspector = async (id: number) => {
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/approve-inspector/${id}`,
        {},
        {
          headers,
        }
      );
      if (response?.data?.status) {
        setNewSignups((prevData) => {
          const updatedData = prevData.map((item) =>
            item.id === id ? { ...item, is_approved: 1 } : item
          );
          return updatedData;
        });
        toast.success("Action was successfull");
      }
      fetchNewSignups();
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const handleRejectInspector = async (id: number) => {
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/reject-inspector/${id}`,
        {},
        {
          headers,
        }
      );
      if (response?.data?.status) {
        setNewSignups((prevData) => {
          const updatedData = prevData.map((item) =>
            item.id === id ? { ...item, is_approved: 0 } : item
          );
          return updatedData;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  useEffect(() => {
    fetchNewSignups();
  }, []);

  return (
    <section>
      <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 pb-5">
        <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
          Inspectors Information
        </h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search here"
            className="w-full md:w-[340px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-3xl text-black text-sm placeholder:text-sm md:text-base md:placeholder:text-base placeholder:inter-bold placeholder:text-black focus:outline-none indent-12 py-2"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="absolute left-4 top-2 md:top-3">
            <img src="/search.svg" alt="" />
          </span>
        </div>
      </div>
      <div className="relative">
        {isLoading ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            Loading...
          </p>
        ) : filteredNewSignups && filteredNewSignups.length === 0 ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            No new signups found
          </p>
        ) : (
          <Table
            className={
              isLoading ||
              (filteredNewSignups && filteredNewSignups.length === 0)
                ? "min-h-96"
                : "min-h-auto"
            }
          >
            <TableHeader>
              <TableRow>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Name
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Location
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Phone number
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Email
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Created Date
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Uploaded Doc
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNewSignups.map((newSignup) => {
                const {
                  id,
                  name,
                  home_address,
                  phone_number,
                  email,
                  created_at,
                  certificate,
                } = newSignup;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {home_address}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {phone_number}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {email}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {formatDateFn(created_at.slice(0, 10))}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      <Link href={certificate} target="_blank">
                        <div
                          className={`inter-normal text-sm text-[#2D7F48] bg-[#EAF2ED] px-4 py-1 rounded-3xl w-fit mx-auto`}
                        >
                          View
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="inter-bold text-black">
                      <DropdownMenu>
                        <DropdownMenuTrigger>
                          <IconDotsVertical />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="p-3 w-[150px]">
                          <div className="space-y-2 w-[90%] mx-auto">
                            <button
                              onClick={() => handleApproveInspector(id)}
                              className="inter-normal text-black text-sm text-left w-full"
                            >
                              Approve
                            </button>
                            <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                            <button
                              onClick={() => handleRejectInspector(id)}
                              className="inter-normal text-[#AE1E1E] text-sm text-left w-full"
                            >
                              Decline
                            </button>
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </section>
  );
};

export default NewSignups;
