"use client";

import { useEffect, useState } from "react";
import { getSession } from "../../lib/getSession";
import { useDialog } from "../hooks/useDialog";
import { formatDateFn } from "../utils/formatDateFn";
// import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Skeleton } from "@/components/ui/skeleton";
import { PaginationComponent } from "./Pagination";
import { IconDotsVertical } from "@tabler/icons-react";

import axios from "../../api/axios";
import toast from "react-hot-toast";

type Inspector = {
  id: number;
  name: string;
  first_name: string;
  last_name: string;
  home_address: string;
  phone_number: string;
  email: string;
  created_at: string;
  account_status: number;
  cost_per_inspection: number;
};

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
};

type ActiveInspectorProps = {
  id?: number;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  email?: string;
};

const Inspectors = async () => {
  // const authHeader = useAuthHeader();
  // const { data: session } = getSession();
  const session = await getSession();
  const { isOpen, onOpen, onClose } = useDialog();
  const [inspectors, setInspectors] = useState<Inspector[]>([]);
  const [inspectorData, setInspectorData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  });
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);
  const [activeInspector, setActiveInspector] = useState<ActiveInspectorProps>(
    {}
  );
  const [activeInspectors, setActiveInspectors] = useState<number | null>(null);
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredInspectors = inspectors.filter(
    (inspector) =>
      inspector.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspector.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspector.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspectors = filteredInspectors.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredInspectors.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const handleEditModal = (inspector: Inspector) => {
    setActiveInspector(inspector);
    setInspectorData((prevData) => ({
      ...prevData,
      firstName: inspector.first_name ?? "",
      lastName: inspector.last_name ?? "",
      email: inspector.email ?? "",
      phoneNumber: inspector.phone_number ?? "",
    }));
    setErrors({
      first_name: "",
      last_name: "",
      phone_number: "",
      email: "",
    });
    setPhoneNumberValid(true);
    onOpen();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/edit-user/${activeInspector.id}`,
        {
          first_name: inspectorData.firstName,
          last_name: inspectorData.lastName,
          email: inspectorData.email,
          phone_number: inspectorData.phoneNumber,
        },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        onClose();
        toast.success("User data updated successfully");
        fetchInspectorsData();
      }
    } catch (error: any) {
      if (error.response.data.errors.email) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors.phone_number) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors.first_name) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors.last_name) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuspendInspector = async (id: number) => {
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/suspend-user/${id}`,
        {
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
        },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        setInspectors((prevInspectors) => {
          const updatedInspectors = prevInspectors.map((inspector) =>
            inspector.id === id
              ? { ...inspector, account_status: 3 }
              : inspector
          );
          return updatedInspectors;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const handleDeleteInspector = async (id: number) => {
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.delete(`/admin/delete-user/${id}`, {
        headers,
      });
      if (response?.data?.status) {
        setInspectors((prevInspectors) => {
          const updatedInspectors = prevInspectors.map((inspector) =>
            inspector.id === id
              ? { ...inspector, account_status: 4 }
              : inspector
          );
          return updatedInspectors;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const fetchInspectorsData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/getinspectors", { headers });
      if (response) {
        setInspectors(response?.data?.data?.inspectors);
        setActiveInspectors(response?.data?.data?.active);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setInspectorData({ ...inspectorData, firstName: value });
    setErrors({ ...errors, first_name: "" });
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setInspectorData({ ...inspectorData, lastName: value });
    setErrors({ ...errors, last_name: "" });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setInspectorData({ ...inspectorData, phoneNumber: value });
      setPhoneNumberValid(true);
    } else {
      setInspectorData({ ...inspectorData, phoneNumber: "" });
      setPhoneNumberValid(false);
    }
    setErrors({ ...errors, phone_number: "" });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setInspectorData({ ...inspectorData, email: value });
    setErrors({ ...errors, email: "" });
  };

  useEffect(() => {
    if (!isLoading) {
      setActiveInspectors(inspectors.length);
    }
  }, [inspectors]);

  useEffect(() => {
    fetchInspectorsData();
  }, []);

  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4 pt-4">
        <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
          <div className="flex items-center justify-between">
            <p className="inter-normal text-black text-sm">Total Inspectors</p>
            <div className="bg-[#EAF2ED] p-2 rounded-full">
              <img src="/icon-officer.svg" alt="" className="h-4 w-4" />
            </div>
          </div>
          <h1 className="text-3xl text-black inter-bold">
            {isLoading ? (
              <Skeleton className="w-1/2 h-[36px]" />
            ) : (
              inspectors?.length
            )}
          </h1>
          <div className="inter-normal text-[10px] text-black">
            {isLoading ? (
              <Skeleton className="w-[40%] h-[10px]" />
            ) : (
              `${inspectors?.length} registered inspectors`
            )}
          </div>
        </article>
        <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
          <div className="flex items-center justify-between">
            <p className="inter-normal text-black text-sm">
              Total Active Inspectors
            </p>
            <div>
              <img src="/icon_officer.svg" alt="" />
            </div>
            <div className="bg-[#EAF2ED] p-1 rounded-full">
              <div className={`bg-[#2D7F48] h-4 w-4 rounded-full`}></div>
            </div>
          </div>
          <h1 className="text-3xl text-black inter-bold">
            {isLoading ? (
              <Skeleton className="w-1/2 h-[36px]" />
            ) : (
              activeInspectors
            )}
          </h1>
          <div className="inter-normal text-[10px] text-black">
            {isLoading ? (
              <Skeleton className="w-[40%] h-[10px]" />
            ) : (
              `${activeInspectors} active inspectors`
            )}
          </div>
        </article>
        <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
          <div className="flex items-center justify-between">
            <p className="inter-normal text-black text-sm">
              Total Inactive Inspectors
            </p>
            <div>
              <img src="/icon_officer.svg" alt="" />
            </div>
            <div className="bg-[#EAF2ED] p-1 rounded-full">
              <div className={`bg-[#C3C3C3] h-4 w-4 rounded-full`}></div>
            </div>
          </div>
          <h1 className="text-3xl text-black inter-bold">
            {isLoading ? <Skeleton className="w-1/2 h-[36px]" /> : 0}
          </h1>
          <div className="inter-normal text-[10px] text-black">
            {isLoading ? (
              <Skeleton className="w-[40%] h-[10px]" />
            ) : (
              `0 active inspectors`
            )}
          </div>
        </article>
      </div>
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
        ) : filteredInspectors && filteredInspectors.length === 0 ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            No inspectors found
          </p>
        ) : (
          <Table
            className={
              isLoading ||
              (filteredInspectors && filteredInspectors.length === 0)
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
                  Cost/Inspection
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Active
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedInspectors.map((inspector) => {
                return (
                  <TableRow key={inspector.id}>
                    <TableCell className="inter-normal text-black">
                      {`${inspector.first_name} ${inspector.last_name}`}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {inspector.home_address}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {inspector.phone_number}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {inspector.email}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {formatDateFn(inspector.created_at.slice(0, 10))}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {inspector.cost_per_inspection}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      <div
                        className={`inter-normal text-sm text-black flex items-center gap-3`}
                      >
                        <div
                          className={`w-[9px] h-[9px] ${
                            inspector.account_status === 1
                              ? "bg-[#2D7F48]"
                              : "bg-[#C3C3C3]"
                          } rounded-full`}
                        ></div>
                        {inspector.account_status === 1
                          ? "Yes"
                          : inspector.account_status === 2
                          ? "No"
                          : inspector.account_status === 3
                          ? "Suspended"
                          : "Deleted"}
                      </div>
                    </TableCell>
                    <TableCell className="inter-bold text-black">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          disabled={inspector.account_status === 4}
                        >
                          <IconDotsVertical
                            color={
                              inspector.account_status === 4 ? "gray" : "black"
                            }
                          />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="p-3 w-[150px]">
                          <div className="space-y-2 w-[90%] mx-auto">
                            <button
                              onClick={() => handleEditModal(inspector)}
                              className="inter-normal text-black text-sm text-left w-full"
                            >
                              Edit
                            </button>
                            <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                            <button
                              onClick={() =>
                                handleSuspendInspector(inspector.id)
                              }
                              className="inter-normal text-black text-sm text-left w-full"
                            >
                              {inspector.account_status === 1
                                ? "Suspend"
                                : "Unsuspend"}
                            </button>
                            <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                            <button
                              onClick={() =>
                                handleDeleteInspector(inspector.id)
                              }
                              className="inter-normal text-[#AE1E1E] text-sm text-left w-full"
                            >
                              Delete
                            </button>
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Dialog
                        open={isOpen}
                        defaultOpen={isOpen}
                        onOpenChange={onClose}
                        modal
                      >
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="inter-bold text-lg text-black">
                              Edit Inspector&apos;s Information
                            </DialogTitle>
                            <DialogDescription></DialogDescription>
                          </DialogHeader>
                          <form onSubmit={(e) => handleSubmit(e)}>
                            <div className="grid grid-cols-1 md:grid-cols-2 py-6 w-full mx-auto gap-5">
                              <div>
                                <input
                                  type="text"
                                  name="first_name"
                                  placeholder="First Name"
                                  onChange={handleFirstNameChange}
                                  value={inspectorData.firstName}
                                  className="bg-[#EAF2ED] w-full h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                                />
                                {errors.first_name && (
                                  <span className="inter-normal text-xs text-red-500 block pt-1">
                                    {errors.first_name}
                                  </span>
                                )}
                              </div>
                              <div>
                                <input
                                  name="last_name"
                                  type="text"
                                  placeholder="Last Name"
                                  onChange={handleLastNameChange}
                                  value={inspectorData.lastName}
                                  className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                                />
                                {errors.last_name && (
                                  <span className="inter-normal text-xs text-red-500 block pt-1">
                                    {errors.last_name}
                                  </span>
                                )}
                              </div>
                              <div>
                                <input
                                  name="email"
                                  type="email"
                                  placeholder="Email Address"
                                  onChange={handleEmailChange}
                                  value={inspectorData.email}
                                  className="bg-[#EAF2ED] w-full h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                                />
                                {errors.email && (
                                  <span className="inter-normal text-xs text-red-500 block pt-1">
                                    {errors.email}
                                  </span>
                                )}
                              </div>
                              <div>
                                <input
                                  type="tel"
                                  placeholder="Phone Number"
                                  onChange={handlePhoneChange}
                                  value={inspectorData.phoneNumber}
                                  className="bg-[#EAF2ED] w-full md:w-auto h-[48px] rounded inter-bold text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none"
                                />
                                {errors.phone_number && (
                                  <span className="inter-normal text-xs text-red-500 block pt-1">
                                    {errors.phone_number}
                                  </span>
                                )}
                                {phoneNumberValid ? null : (
                                  <p className="inter-normal text-xs text-red-500 block pt-1">
                                    Please enter a valid phone number
                                  </p>
                                )}
                              </div>
                            </div>
                            <button className="w-full md:w-[160px] px-4 py-1 mx-auto text-sm md:text-base text-center h-[40px] bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center mt-4">
                              {isSubmitting ? (
                                <div className="flex justify-center">
                                  <img src="/spinner.svg" alt="" />
                                </div>
                              ) : (
                                "Edit"
                              )}
                            </button>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
        {inspectors.length > 10 && (
          <div className="pt-5">
            <PaginationComponent
              currentPage={currentPage}
              nPage={nPage}
              numbers={numbers}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Inspectors;
