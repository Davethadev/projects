import { useEffect, useState } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import axios from "../api/axios";
import toast from "react-hot-toast";

import Paginate from "./Paginate";

type TransactionDataType = {
  id: number;
  amount: string;
  status: number;
  transaction_reference: string;
  payment_method: string;
  created_at: string;
};

const PaymentHistory = () => {
  const authHeader = useAuthHeader();
  const [transactionsData, setTransactionsData] =
    useState<TransactionDataType[]>();
  const [isLoading, setIsLoading] = useState(false);
  // const [searchQuery, setSearchQuery] = useState<string>("");

  const [pagination, setPagination] = useState({});
  const [, setPageNumber] = useState(0);

  //   const filteredPayments = paymentsData?.filter(
  //     (payment) =>
  //       payment.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       payment.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       payment.inspector?.name
  //         .toLowerCase()
  //         .includes(searchQuery.toLowerCase()) ||
  //       payment.inspection_date.includes(searchQuery)
  //   );

  const nextPage = (nextPageNumber: number) => {
    setPageNumber(nextPageNumber);
    fetchTransactionsData(generateUrl(nextPageNumber));
  };

  const previousPage = (previousPageNumber: number) => {
    setPageNumber(previousPageNumber);
    fetchTransactionsData(generateUrl(previousPageNumber));
  };

  const generateUrl = (pageNumber = 0, searchQuery = "") => {
    const url = new URL("https://request/transactions");

    if (pageNumber > 0) {
      url.searchParams.append("page", pageNumber as unknown as string);
    }

    if (searchQuery.length > 3) {
      url.searchParams.append("query", searchQuery);
    }

    return url.href.split("://")[1];
  };

  const fetchTransactionsData = async (url: string) => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(url, {
        headers,
      });
      let data = response.data.data;
      if (data) {
        setTransactionsData(data?.data);
        setPagination({
          next_page_url: data.next_page_url,
          previous_page_url: data.prev_page_url,
          current_page: data.current_page,
          total: data.total,
          to: data.to,
        });
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactionsData(generateUrl());
  }, []);

  return (
    <section className="relative">
      <div className="pt-8 pb-5">
        <h2 className="inter-bold text-base md:text-lg text-black pb-4 md:pb-0">
          Payments
        </h2>
        {/* <div className="relative">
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
        </div> */}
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
      </div>
      {transactionsData?.length && (
        <Paginate
          pagination={pagination}
          nextPage={nextPage}
          previousPage={previousPage}
        />
      )}
    </section>
  );
};

export default PaymentHistory;
