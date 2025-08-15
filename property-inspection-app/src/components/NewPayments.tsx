import { useState, useEffect } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

// import { formatDateFn } from "../utils/formatDateFn";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Skeleton } from "@/components/ui/skeleton";

// import { PaginationComponent } from "../components/Pagination";

import toast from "react-hot-toast";
import axios from "../api/axios";

type TransactionDataType = {
  id: number;
  amount: string;
  status: number;
  transaction_reference: string;
  payment_method: string;
  created_at: string;
};

const NewPayments = () => {
  const authHeader = useAuthHeader();
  const [totalAmountSpent, setTotalAmountSpent] = useState<number | null>();
  const [transactionsData, setTransactionsData] =
    useState<TransactionDataType[]>();
  const [isLoading, setIsLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  //   const filteredPayments = paymentsData?.filter(
  //     (payment) =>
  //       payment.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       payment.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       payment.inspector?.name
  //         .toLowerCase()
  //         .includes(searchQuery.toLowerCase()) ||
  //       payment.inspection_date.includes(searchQuery)
  //   );

  //   const [currentPage, setCurrentPage] = useState(1);
  //   const recordsPerPage = 10;
  //   const lastIndex = currentPage * recordsPerPage;
  //   const firstindex = lastIndex - recordsPerPage;
  //   const paginatedPayments = filteredPayments?.slice(firstindex, lastIndex);
  //   const nPage = Math.ceil(filteredPayments?.length / recordsPerPage);
  //   const numbers = [...Array(nPage + 1).keys()].slice(1);

  const fetchTotalAmountSpent = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/request/total-spent", {
        headers,
      });
      if (response) {
        setTotalAmountSpent(response?.data?.data?.total_amount);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactionsData = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/request/transactions", {
        headers,
      });
      if (response) {
        setTransactionsData(response?.data?.data?.data);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTotalAmountSpent();
    fetchTransactionsData();
  }, []);

  return (
    <section className="relative h-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-content-center gap-4">
        <article className="relative h-32 border-[1px] border-[#C3C3C3] rounded-md p-2 space-y-2">
          <div className="flex items-center justify-between">
            <p className="inter-normal text-black text-sm">
              Total Amount Spent
            </p>
            <div className="bg-[#EAF2ED] p-2 rounded-full">
              <img src={`/icon_money.svg`} alt="" />
            </div>
          </div>
          <h1 className="h-[36px] w-full text-3xl text-black inter-bold absolute left-2.5 bottom-2">
            {isLoading ? (
              <Skeleton className="w-1/2 h-full" />
            ) : (
              !isLoading && totalAmountSpent && `₦${totalAmountSpent}`
            )}
          </h1>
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
            <img src="/search.svg" alt="" />
          </span>
        </div>
      </div>
      <div className="relative">
        {isLoading ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            Loading...
          </p>
        ) : transactionsData && transactionsData.length === 0 ? (
          <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
            No payments found
          </p>
        ) : (
          <Table
            className={
              isLoading || (transactionsData && transactionsData.length === 0)
                ? "min-h-96"
                : "min-h-auto"
            }
          >
            <TableHeader>
              <TableRow>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Reference no.
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Payment Method
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Amount
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Payment Date
                </TableHead>
                <TableHead className="inter-bold text-sm md:text-base text-black">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactionsData?.map((transaction) => {
                const {
                  id,
                  transaction_reference,
                  payment_method,
                  amount,
                  status,
                  created_at,
                } = transaction;
                return (
                  <TableRow key={id}>
                    <TableCell className="inter-normal text-black">
                      {transaction_reference}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {payment_method}
                    </TableCell>

                    <TableCell className="inter-normal text-black">
                      ₦{amount}
                    </TableCell>
                    <TableCell className="inter-normal text-black">
                      {created_at.slice(0, 10)}
                    </TableCell>
                    <TableCell>
                      <div
                        className={`inter-normal text-[12px] md:text-sm ${
                          status === 2 ? "text-[#008000]" : "text-black"
                        } ${
                          status === 1
                            ? "bg-[#F9F7EA]"
                            : status === 2
                            ? "bg-[#EAF2ED]"
                            : "bg-[#F7E9E9]"
                        } px-4 py-1 rounded-3xl flex items-center gap-3 w-fit`}
                      >
                        <div
                          className={`w-[9px] h-[9px] ${
                            status === 1
                              ? "bg-[#C6AC28]"
                              : status === 2
                              ? "bg-[#2D7F48]"
                              : "bg-[#AE1E1E]"
                          } rounded-full`}
                        ></div>
                        {status === 1
                          ? "Pending"
                          : status === 2
                          ? "Successful"
                          : status === 3
                          ? "Failed"
                          : "Cancelled"}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
        {/* {paymentsData.length > 10 && (
          <div className="pt-5">
            <PaginationComponent
              currentPage={currentPage}
              nPage={nPage}
              numbers={numbers}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )} */}
      </div>
    </section>
  );
};

export default NewPayments;
