import { useEffect, useState } from "react";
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
} from "@/components/ui/dialog";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useDialog } from "@/hooks/useDialog";

import { IconDotsVertical } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";

import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileAdminSidebar } from "@/components/MobileAdminSidebar";
import { useGlobalContext } from "../context/UserContext";
import { formatDateFn } from "@/utils/formatDateFn";
import { AlignCenter, ArrowLeft } from "lucide-react";
import { PaginationComponent } from "@/components/Pagination";

type User = {
  id: number;
  name: string;
  first_name: string;
  last_name: string;
  home_address: string;
  phone_number: string;
  email: string;
  created_at: string;
  account_status: number;
};

type ErrorProps = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
};

type ActiveUserProps = {
  id?: number;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  email?: string;
};

const Users: React.FC = () => {
  const { onSheetOpen } = useSheet();
  const { isOpen, onOpen, onClose } = useDialog();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const authHeader = useAuthHeader();
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [activeUser, setActiveUser] = useState<ActiveUserProps>({});
  const [activeUsers, setActiveUsers] = useState<number | null>(null);
  const [errors, setErrors] = useState<ErrorProps>({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
  });
  const [phoneNumberValid, setPhoneNumberValid] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredUsers = users.filter(
    (user) =>
      user.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.home_address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedUsers = filteredUsers.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredUsers.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const handleEditModal = (user: User) => {
    setActiveUser(user);
    setUserData((prevData) => ({
      ...prevData,
      firstName: user.first_name ?? "",
      lastName: user.last_name ?? "",
      email: user.email ?? "",
      phoneNumber: user.phone_number ?? "",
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
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/edit-user/${activeUser.id}`,
        {
          first_name: userData.firstName,
          last_name: userData.lastName,
          email: userData.email,
          phone_number: userData.phoneNumber,
        },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        onClose();
        toast.success("User data updated successfully");
        fetchUsersData();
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

  const handleSuspendUser = async (id: number) => {
    try {
      const headers = {
        Authorization: authHeader,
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
        setUsers((prevUsers) => {
          const updatedUsers = prevUsers.map((user) =>
            user.id === id ? { ...user, account_status: 3 } : user
          );
          return updatedUsers;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const handleActivateUser = async (id: number) => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/activate-user/${id}`,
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
        setUsers((prevUsers) => {
          const updatedUsers = prevUsers.map((user) =>
            user.id === id ? { ...user, account_status: 1 } : user
          );
          return updatedUsers;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const handleDeleteUser = async (id: number) => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.delete(`/admin/delete-user/${id}`, {
        headers,
      });
      if (response?.data?.status) {
        setUsers((prevUsers) => {
          const updatedUsers = prevUsers.map((user) =>
            user.id === id ? { ...user, account_status: 4 } : user
          );
          return updatedUsers;
        });
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const fetchUsersData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/getusers", { headers });
      if (response) {
        setUsers(response?.data?.data?.users);
        setActiveUsers(response?.data?.data?.active);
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
    setUserData({ ...userData, firstName: value });
    setErrors({ ...errors, first_name: "" });
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setUserData({ ...userData, lastName: value });
    setErrors({ ...errors, last_name: "" });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setUserData({ ...userData, phoneNumber: value });
      setPhoneNumberValid(true);
    } else {
      setUserData({ ...userData, phoneNumber: "" });
      setPhoneNumberValid(false);
    }
    setErrors({ ...errors, phone_number: "" });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setUserData({ ...userData, email: value });
    setErrors({ ...errors, email: "" });
  };

  useEffect(() => {
    fetchUsersData();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      setActiveUsers(users.length);
    }
  }, [users]);

  return (
    <>
      <Toaster position="top-right" />
      <MobileAdminSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4 w-full">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              User Tab
            </h2>
          </div>
          <div className="lg:hidden flex items-center gap-4 w-full justify-end">
            <button onClick={onSheetOpen} className="inter-bold">
              <AlignCenter color="black" />
            </button>
            <div onClick={() => setIsUserInfo(!isUserInfo)}>
              <img src="../profile-avatar-2.png" alt="" className="w-16" />
            </div>
          </div>
          <UserInfo />
        </div>
        <MobileMenu />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Active Users
              </p>
              <div className="bg-[#EAF2ED] p-1 rounded-full">
                <div className={`h-4 w-4 rounded-full bg-[#2D7F48]`}></div>
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? <Skeleton className="w-1/2 h-9" /> : activeUsers}
            </h1>
            <div className="flex items-center gap-2">
              <span>
                <img src={``} alt="" />
              </span>
              <p className="inter-normal text-[10px] text-black"></p>
            </div>
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Total Inactive Users
              </p>
              <div className="bg-[#EAF2ED] p-1 rounded-full">
                <div className={`h-4 w-4 rounded-full bg-[#C3C3C3]`}></div>
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? <Skeleton className="w-1/2 h-9" /> : 0}
            </h1>
            <div className="flex items-center gap-2">
              <span>
                <img src={``} alt="" />
              </span>
              <p className="inter-normal text-[10px] text-black"></p>
            </div>
          </article>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 pb-5">
          <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
            Users Information
          </h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search here"
              className="w-full md:w-[340px] h-auto border-[2px] bg-white border-[#C3C3C3] focus:border-black rounded-3xl text-black text-sm md:text-base placeholder:text-sm md:placeholder:text-base placeholder:inter-bold placeholder:text-black focus:outline-none indent-12 py-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-4 top-2 md:top-3">
              <img src="../search.svg" alt="" />
            </span>
          </div>
        </div>
        <Table
          className={
            isLoading || (filteredUsers && filteredUsers.length === 0)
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
                Active
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="relative h-full">
            {isLoading ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                Loading...
              </p>
            ) : filteredUsers && filteredUsers.length === 0 ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                No users found
              </p>
            ) : (
              paginatedUsers.map((user, index) => (
                <TableRow key={index}>
                  <TableCell className="inter-normal text-black">
                    {`${user.first_name} ${user.last_name}`}
                  </TableCell>
                  <TableCell className="inter-normal text-black">
                    {user.home_address}
                  </TableCell>
                  <TableCell className="inter-normal text-black">
                    {user.phone_number}
                  </TableCell>
                  <TableCell className="inter-normal text-black">
                    {user.email}
                  </TableCell>
                  <TableCell className="inter-normal text-black">
                    {formatDateFn(user.created_at.slice(0, 10))}
                  </TableCell>
                  <TableCell className="inter-normal text-black">
                    <div
                      className={`inter-normal text-sm text-black flex items-center gap-3`}
                    >
                      <div
                        className={`w-[9px] h-[9px] ${
                          user.account_status === 1
                            ? "bg-[#2D7F48]"
                            : "bg-[#C3C3C3]"
                        } rounded-full`}
                      ></div>
                      {user.account_status === 1
                        ? "Yes"
                        : user.account_status === 2
                        ? "No"
                        : user.account_status === 3
                        ? "Suspended"
                        : "Deleted"}
                    </div>
                  </TableCell>
                  <TableCell className="inter-bold text-black hover:cursor-pointer">
                    <DropdownMenu>
                      <DropdownMenuTrigger disabled={user.account_status === 4}>
                        <IconDotsVertical
                          color={user.account_status === 4 ? "gray" : "black"}
                        />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="p-3 w-[150px]">
                        <div className="space-y-2 w-[90%] mx-auto">
                          <button
                            onClick={() => handleEditModal(user)}
                            className="inter-normal text-black text-sm text-left w-full"
                          >
                            Edit
                          </button>
                          <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                          <button
                            onClick={
                              user.account_status === 1
                                ? () => handleSuspendUser(user.id)
                                : () => handleActivateUser(user.id)
                            }
                            className="inter-normal text-black text-sm text-left w-full"
                          >
                            {user.account_status === 1
                              ? "Suspend"
                              : "Unsuspend"}
                          </button>
                          <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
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
                            Edit User's Information
                          </DialogTitle>
                        </DialogHeader>
                        <form onSubmit={(e) => handleSubmit(e)}>
                          <div className="grid grid-cols-1 md:grid-cols-2 py-6 w-full mx-auto gap-5">
                            <div>
                              <input
                                type="text"
                                name="first_name"
                                placeholder="First Name"
                                onChange={handleFirstNameChange}
                                value={userData.firstName}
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
                                value={userData.lastName}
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
                                value={userData.email}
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
                                value={userData.phoneNumber}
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
                                <img src="../spinner1-small.svg" alt="" />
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
              ))
            )}
          </TableBody>
        </Table>
        {users.length > 10 && (
          <div className="pt-5">
            <PaginationComponent
              currentPage={currentPage}
              nPage={nPage}
              numbers={numbers}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )}
      </section>
    </>
  );
};

export default Users;
