import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PaginationComponent } from "@/components/Pagination";

import { useGlobalContext } from "@/context/UserContext";
import { UserInfo } from "@/components/UserInfo";
import { MobileMenu } from "@/components/MobileMenu";
import { MobileAdminSidebar } from "@/components/MobileAdminSidebar";

import axios from "@/api/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import toast, { Toaster } from "react-hot-toast";
import { useSheet } from "@/hooks/useSheet";
import { formatDateFn } from "@/utils/formatDateFn";
import { AlignCenter, ArrowLeft } from "lucide-react";

type DashboardDataType = {
  revenue?: number;
  completed?: number;
  outstanding?: number;
};

type PaymentsDataType = {
  id: number;
  owner_name: string;
  email: string;
  location: string;
  inspection_date: string;
  transaction: number;
  inspector: InspectorProps;
};

type InspectorProps = {
  name: string;
  first_name: string;
  last_name: string;
};

const Payment = () => {
  const authHeader = useAuthHeader();
  const { onSheetOpen } = useSheet();
  const { isUserInfo, setIsUserInfo } = useGlobalContext();
  const [paymentDashboardData, setPaymentDashboardData] =
    useState<DashboardDataType>({});
  const [paymentsData, setPaymentsData] = useState<PaymentsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPayments = paymentsData.filter(
    (payment) =>
      payment.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.inspector?.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      payment.inspection_date.includes(searchQuery)
  );

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstindex = lastIndex - recordsPerPage;
  const paginatedPayments = filteredPayments.slice(firstindex, lastIndex);
  const nPage = Math.ceil(filteredPayments.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchPaymentDashboardData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/payment-dashboard", { headers });
      if (response) {
        setPaymentDashboardData(response?.data?.data);
        setPaymentsData(response?.data?.data?.payments);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentDashboardData();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <MobileAdminSidebar />
      <section className="w-full min-h-screen bg-white p-2 md:p-5 relative h-screen overflow-hidden overflow-y-auto">
        <div className="flex items-center justify-between w-full py-4 relative">
          <div className="flex items-center gap-4">
            <ArrowLeft
              className="lg:hidden"
              color="black"
              onClick={() => history.back()}
            />
            <h2 className="inter-bold text-black text-lg md:text-2xl">
              Payments
            </h2>
          </div>
          <div className="lg:hidden flex items-center justify-end gap-4 w-full">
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
              <p className="inter-normal text-black text-sm">Total Revenue</p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_money.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {paymentDashboardData?.revenue ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in total revenue
            </p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Completed Payment
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_credit-card.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {paymentDashboardData?.completed ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-increase.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              +10% increase in property registered
            </p>
          </div> */}
          </article>
          <article className="border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
            <div className="flex items-center justify-between">
              <p className="inter-normal text-black text-sm">
                Outstanding Payment
              </p>
              <div className="bg-[#EAF2ED] p-2 rounded-full">
                <img src={`../icon_credit-card.svg`} alt="" />
              </div>
            </div>
            <h1 className="text-3xl text-black inter-bold">
              {paymentDashboardData?.outstanding ?? (
                <Skeleton className="w-1/2 h-[36px]" />
              )}
            </h1>
            {/* <div className="flex items-center gap-2">
            <span>
              <img src={`../arrow-decrease.svg`} alt="" />
            </span>
            <p className="inter-normal text-[10px] text-black">
              -1% in completed inspection
            </p>
          </div> */}
          </article>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 pb-5">
          <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
            Payments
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
            isLoading || (filteredPayments && filteredPayments.length === 0)
              ? "min-h-96"
              : "min-h-auto"
          }
        >
          <TableHeader>
            <TableRow>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Owner's Name
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Property Location
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Email Address
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Inspector's Name
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Inspection Date
              </TableHead>
              <TableHead className="inter-bold text-sm md:text-base text-black">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="relative h-full">
            {isLoading ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                Loading...
              </p>
            ) : filteredPayments && filteredPayments.length === 0 ? (
              <p className="inter-bold text-sm text-black absolute w-full h-full grid grid-cols-1 place-items-center place-content-center">
                No payments found
              </p>
            ) : (
              paginatedPayments.map((payment) => {
                const {
                  id,
                  owner_name,
                  location,
                  email,
                  transaction,
                  inspection_date,
                  inspector,
                } = payment;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {owner_name}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {location}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {email}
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
                          transaction === 2 ? "text-[#008000]" : "text-black"
                        } ${
                          transaction === 1
                            ? "bg-[#F9F7EA]"
                            : transaction === 2
                            ? "bg-[#EAF2ED]"
                            : "bg-[#F7E9E9]"
                        } px-4 py-1 rounded-3xl flex items-center gap-3 w-fit`}
                      >
                        <div
                          className={`w-[9px] h-[9px] ${
                            transaction === 1
                              ? "bg-[#C6AC28]"
                              : transaction === 2
                              ? "bg-[#2D7F48]"
                              : "bg-[#AE1E1E]"
                          } rounded-full`}
                        ></div>
                        {transaction === 1
                          ? "Pending"
                          : transaction === 2
                          ? "Successful"
                          : transaction === 3
                          ? "Failed"
                          : "Cancelled"}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
        {paymentsData.length > 10 && (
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

export default Payment;
