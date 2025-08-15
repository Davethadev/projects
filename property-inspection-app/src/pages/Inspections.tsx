import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { useDialog } from "../hooks/useDialog";
import { FieldValues, useForm } from "react-hook-form";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useRescheduleDialog } from "../hooks/useRescheduleDialog";

import { formatDateFn } from "../utils/formatDateFn";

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
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar } from "@/components/ui/calendar";

import { IconDotsVertical } from "@tabler/icons-react";
import { Calendar as CalendarIcon } from "lucide-react";
import { PaginationComponent } from "../components/Pagination";

import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

type DashboardDataType = {
  completed?: number;
  upcoming?: number;
};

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

type InspectorDashboardDataType = {
  total?: number;
  completed?: number;
  rejected?: number;
  upcoming?: number;
};

type Inspection = {
  id: number;
  owner_name: string;
  unit_name: string;
  location: string;
  inspection_date: string;
  status: number;
  inspector: Inspector;
};

type ActiveInspectionProps = {
  id?: number;
  location?: string;
  owner_name?: string;
  inspection_date?: string;
  status?: number;
};

type ErrorProps = {
  inspection_id: string;
  first_date: string;
  second_date: string;
};

const Inspections = () => {
  const authHeader = useAuthHeader();
  const { isOpen, onOpen, onClose } = useDialog();
  const { isRescheduleOpen, onRescheduleOpen, onRescheduleClose } =
    useRescheduleDialog();
  const [overlay, setOverlay] = useState(false);
  const [, setIsReport] = useState(false);
  const [inspectors, setInspectors] = useState<Inspector[]>([]);
  const [inspectionDashboardData, setInspectionDashboardData] =
    useState<InspectorDashboardDataType>({});
  const [adminDashboardData, setAdminDashboardData] =
    useState<DashboardDataType>({});
  const [inspectionsData, setInspectionsData] = useState<Inspection[]>([]);
  const [activeInspection, setActiveInspection] =
    useState<ActiveInspectionProps>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [, setInspectionId] = useState<string>("");
  const [firstDate, setFirstDate] = useState<Date | null>(null);
  const [secondDate, setSecondDate] = useState<Date | null>(null);

  const [errors, setErrors] = useState<ErrorProps>({
    inspection_id: "",
    first_date: "",
    second_date: "",
  });

  const closeReport = () => {
    setIsReport(false);
    setOverlay(false);
  };

  const updateInspectionId = (value: string) => {
    setInspectionId(value);
  };

  const filteredInspections = inspectionsData.filter(
    (inspection) =>
      inspection.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.inspection_date.includes(searchQuery)
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedInspections = filteredInspections.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredInspections.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const form = useForm();

  const handleFirstDateSelect = (date: Date | undefined) => {
    setFirstDate(date ?? null);
  };

  const handleSecondDateSelect = (date: Date | undefined) => {
    setSecondDate(date ?? null);
  };

  const formatDate = (date: Date | null): string => {
    return date ? format(date, "yyyy-MM-dd'T'HH:mm:ss") : "";
  };

  const handleAssignInspectorModal = (inspection: Inspection) => {
    setActiveInspection(inspection);
    onOpen();
  };

  const handleRescheduleInspectionModal = (inspection: Inspection) => {
    setActiveInspection(inspection);
    updateInspectionId("");
    setFirstDate(null);
    setSecondDate(null);
    onRescheduleOpen();
  };

  const onSubmit = async (data: FieldValues) => {
    const { assigned_inspector_id } = data;
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/assigninspector/${activeInspection.id}/${assigned_inspector_id}`,
        {},
        {
          headers,
        }
      );
      if (response?.data?.status) {
        onClose();
        toast.success("Action was successfull");
        fetchInspections();
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const onRescheduleInspection = async () => {
    const formattedFirstDate = formatDate(firstDate);
    const formattedSecondDate = formatDate(secondDate);

    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      await axios.patch(
        `/admin/reschedule-inspection/${activeInspection.id}`,
        {
          first_date: formattedFirstDate,
          second_date: formattedSecondDate,
          inspection_id: activeInspection.id,
        },
        {
          headers,
        }
      );
      onRescheduleClose;
      toast.success("Action was successfull");
      setFirstDate(null);
      setSecondDate(null);
      setInspectionId("");
      fetchInspections();
    } catch (error: any) {
      if (error.response.data.errors?.first_date) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.second_date) {
        setErrors(error.response.data.errors);
      } else if (error.response.data.errors?.inspection_id) {
        setErrors(error.response.data.errors);
      } else {
        toast.error(error.response.data?.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInspectionPayment = async (id: number) => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/make-inspection-payments/${id}`,
        {},
        {
          headers,
        }
      );
      if (response?.data?.status) {
        toast.success("Action was successfull");
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    }
  };

  const fetchInspections = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/inspections", { headers });
      if (response) {
        setInspectionDashboardData(response?.data?.data);
        setInspectionsData(response?.data?.data?.inspections);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchInspectorsData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/getinspectors", { headers });
      if (response) {
        setInspectors(response?.data?.data?.inspectors);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/dashboard", { headers });
      if (response) {
        setAdminDashboardData(response?.data?.data);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInspections();
    fetchInspectorsData();
    fetchDashboardData();
  }, []);

  return (
    <>
      <section className="relative">
        <div
          onClick={closeReport}
          className={`${overlay ? "dark-overlay z-20" : ""}`}
        ></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">Total Request</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`/house-search.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {isLoading ? (
                <Skeleton className="w-1/2 h-[36px]" />
              ) : (
                inspectionDashboardData?.total
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`./arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in total request received
            </p>
          </div> */}
          </article>
          <Link to={"completed-inspections"}>
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Total Completed
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/icon_completed.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  adminDashboardData?.completed
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`./arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +1% Completed inspection request
            </p>
          </div> */}
            </article>
          </Link>
          <Link to={"upcoming-inspections"}>
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Upcoming Inspection
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/icon_upcoming_event.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  adminDashboardData?.upcoming
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`./arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% Upcoming inspection
            </p>
          </div> */}
            </article>
          </Link>
          <Link to={"rejected-inspections"}>
            <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
              <div className="flex items-center justify-between">
                <p className="inter-normal text-black text-sm">
                  Rejected Inspection
                </p>
                <div className="bg-[#EAF2ED] p-2 rounded-full">
                  <img src={`/icon_rejection.svg`} alt="" />
                </div>
              </div>
              <h1 className="text-3xl text-black inter-bold">
                {isLoading ? (
                  <Skeleton className="w-1/2 h-[36px]" />
                ) : (
                  inspectionDashboardData?.rejected
                )}
              </h1>
              {/* <div className="flex items-center gap-2">
            <span>
              <Image src={`./arrow-decrease.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              -5% rejected Inspection
            </p>
          </div> */}
            </article>
          </Link>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 pb-5">
          <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
            Inspections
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
              <img src="/search.svg" alt="" />
            </span>
          </div>
        </div>
        <div className="relative">
          {isLoading ? (
            <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
              Loading...
            </p>
          ) : filteredInspections && filteredInspections.length === 0 ? (
            <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
              No inspections found
            </p>
          ) : (
            <Table
              className={
                isLoading ||
                (filteredInspections && filteredInspections.length === 0)
                  ? "min-h-96"
                  : "min-h-auto"
              }
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Owner&apos;s Name
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Property Location
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Inspector&apos;s Name
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Inspection Date
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Status
                  </TableHead>
                  <TableHead className="inter-bold text-sm md:text-base text-black">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedInspections.map((inspection) => {
                  const {
                    id,
                    owner_name,
                    location,
                    status,
                    inspection_date,
                    inspector,
                  } = inspection;
                  return (
                    <TableRow key={id}>
                      <TableCell className="inter-normal text-black">
                        {owner_name}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {location}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {inspector ? inspector?.name : "None"}
                      </TableCell>
                      <TableCell className="inter-normal text-black">
                        {formatDateFn(inspection_date)}
                      </TableCell>
                      <TableCell>
                        <div
                          className={`inter-normal text-[12px] md:text-sm ${
                            status === 2 || status === 4
                              ? "text-[#008000]"
                              : "text-black"
                          } ${
                            status === 2 || status === 4
                              ? "bg-[#EAF2ED]"
                              : status === 1
                              ? "bg-[#F9F7EA]"
                              : "bg-[#F7E9E9]"
                          } px-4 py-1 rounded-3xl flex items-center gap-3 w-fit`}
                        >
                          <div
                            className={`w-[9px] h-[9px] ${
                              status === 1
                                ? "bg-[#C6AC28]"
                                : status === 2
                                ? "bg-[#2D7F48]"
                                : status === 3
                                ? "bg-[#AE1E1E]"
                                : "bg-[#2D7F48]"
                            } rounded-full`}
                          ></div>
                          {status === 1
                            ? "Pending"
                            : status === 2
                            ? "Approved"
                            : status === 3
                            ? "Rejected"
                            : "Completed"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger
                          // disabled={inspector && status === 4}
                          >
                            <IconDotsVertical />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="p-3 w-44">
                            <div className="w-[90%] mx-auto">
                              {!inspector ||
                                (status !== 4 && (
                                  <button
                                    onClick={() =>
                                      handleAssignInspectorModal(inspection)
                                    }
                                    className="inter-normal text-black text-sm text-left w-full"
                                  >
                                    {inspector?.account_status
                                      ? "Re-assign Inspector"
                                      : "Assign Inspector"}
                                  </button>
                                ))}
                              {status !== 4 && <DropdownMenuSeparator />}
                              {status !== 4 && (
                                <button
                                  onClick={() =>
                                    handleRescheduleInspectionModal(inspection)
                                  }
                                  className="inter-normal text-black text-sm text-left w-full"
                                >
                                  Reschedule
                                </button>
                              )}
                              {status !== 4 && <DropdownMenuSeparator />}
                              {status !== 4 && (
                                <button
                                  onClick={() => handleInspectionPayment(id)}
                                  className="inter-normal text-black text-sm text-left w-full"
                                >
                                  Pay now
                                </button>
                              )}
                              {status === 4 && (
                                <Link to={`/admin/reports/report/view/${id}`}>
                                  <button
                                    // onClick={() => handleViewReportModal(id)}
                                    className="inter-normal text-black text-sm text-left w-full"
                                  >
                                    View Report
                                  </button>
                                </Link>
                              )}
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
                                Assign Inspector
                              </DialogTitle>
                              <DialogDescription></DialogDescription>
                            </DialogHeader>
                            <Form {...form}>
                              <form onSubmit={form.handleSubmit(onSubmit)}>
                                <FormField
                                  control={form.control}
                                  name="assigned_inspector_id"
                                  render={({ field }) => (
                                    <FormItem>
                                      <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                      >
                                        <FormControl>
                                          <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[457px] h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold focus:outline-none">
                                            <SelectValue placeholder="Inspector" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {inspectors?.map((inspector) => {
                                            const { id, name } = inspector;
                                            return (
                                              <SelectItem
                                                key={id}
                                                value={`${id}`}
                                              >
                                                {name}
                                              </SelectItem>
                                            );
                                          })}
                                        </SelectContent>
                                      </Select>
                                    </FormItem>
                                  )}
                                />
                                <button className="w-full md:w-[160px] px-4 py-1 mx-auto text-sm text-center h-[40px] bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center mt-4">
                                  {form.formState.isSubmitting ? (
                                    <div className="flex justify-center">
                                      <img src="/spinner.svg" alt="" />
                                    </div>
                                  ) : (
                                    "Assign"
                                  )}
                                </button>
                              </form>
                            </Form>
                          </DialogContent>
                        </Dialog>
                        <Dialog
                          open={isRescheduleOpen}
                          defaultOpen={isRescheduleOpen}
                          onOpenChange={onRescheduleClose}
                          modal
                        >
                          <DialogContent>
                            <Form {...form}>
                              <DialogHeader>
                                <DialogTitle className="inter-bold text-lg text-black">
                                  Reschedule Inspection
                                </DialogTitle>
                                <DialogDescription></DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="space-y-1">
                                  <span className="text-sm text-black inter-normal">
                                    Select 2 new days in 2 weeks
                                  </span>
                                  <div>
                                    <Popover>
                                      <PopoverTrigger asChild>
                                        <Button
                                          variant={"outline"}
                                          className={cn(
                                            "bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none flex justify-start",
                                            !firstDate &&
                                              "text-muted-foreground"
                                          )}
                                        >
                                          <CalendarIcon className="h-4 w-4" />
                                          {firstDate ? (
                                            format(firstDate, "PPP")
                                          ) : (
                                            <span className="text-sm text-black inter-bold">
                                              Select Date 1
                                            </span>
                                          )}
                                        </Button>
                                      </PopoverTrigger>
                                      <PopoverContent className="w-auto p-0">
                                        <Calendar
                                          mode="single"
                                          selected={firstDate as Date}
                                          onSelect={handleFirstDateSelect}
                                          initialFocus
                                        />
                                      </PopoverContent>
                                    </Popover>
                                    {errors.first_date && (
                                      <span className="inter-normal text-sm text-red-500 block pt-1">
                                        {errors.first_date}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <Button
                                        variant={"outline"}
                                        className={cn(
                                          "bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-normal text-black text-sm indent-4 placeholder:text-black placeholder:inter-bold focus:outline-none flex justify-start",
                                          !secondDate && "text-muted-foreground"
                                        )}
                                      >
                                        <CalendarIcon className="h-4 w-4" />
                                        {secondDate ? (
                                          format(secondDate, "PPP")
                                        ) : (
                                          <span className="text-sm text-black inter-bold">
                                            Select Date 2
                                          </span>
                                        )}
                                      </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                      <Calendar
                                        mode="single"
                                        selected={secondDate as Date}
                                        onSelect={handleSecondDateSelect}
                                        initialFocus
                                      />
                                    </PopoverContent>
                                  </Popover>
                                  {errors.second_date && (
                                    <span className="inter-normal text-sm text-red-500 block pt-1">
                                      {errors.second_date}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div>
                                <FormField
                                  control={form.control}
                                  name="inspection_id"
                                  render={({ field }) => (
                                    <FormItem className="w-full">
                                      <Select
                                        onValueChange={(value) => {
                                          field.onChange(value);
                                          updateInspectionId(value);
                                        }}
                                        // defaultValue={field.value}
                                      >
                                        <FormControl>
                                          <SelectTrigger className="bg-[#EAF2ED] w-full md:w-[420px] h-[40px] rounded inter-bold text-black text-sm placeholder:text-black placeholder:inter-bold focus:outline-none">
                                            <SelectValue placeholder="Inspection Request" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {inspectionsData.map((inspection) => {
                                            const { id, unit_name } =
                                              inspection;
                                            return (
                                              <SelectItem
                                                key={id}
                                                value={`${id}`}
                                              >
                                                {unit_name}
                                              </SelectItem>
                                            );
                                          })}
                                        </SelectContent>
                                      </Select>
                                    </FormItem>
                                  )}
                                />
                                {errors.inspection_id && (
                                  <span className="inter-normal text-sm text-red-500 block pt-1">
                                    {errors.inspection_id}
                                  </span>
                                )}
                              </div>
                            </Form>
                            <button
                              onClick={onRescheduleInspection}
                              className="w-full md:w-[160px] px-4 py-1 mx-auto text-sm text-center h-[40px] bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center mt-4"
                            >
                              {isSubmitting ? (
                                <div className="flex justify-center">
                                  <img src="/spinner.svg" alt="" />
                                </div>
                              ) : (
                                "Reschedule"
                              )}
                            </button>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
        {inspectionsData.length > 10 && (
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

export default Inspections;
