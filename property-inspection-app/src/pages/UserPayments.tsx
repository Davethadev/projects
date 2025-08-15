import { useState } from "react";

import PaymentHistory from "../components/PaymentHistory";
import NewPayments from "../components/NewPayments";

const UserPayments = () => {
  const [isNewPayments, setIsNewPayments] = useState(true);
  const [isPaymentHistory, setIsPaymentHistory] = useState(false);

  const showPaymentHistory = () => {
    setIsPaymentHistory(true);
    setIsNewPayments(false);
  };

  const showNewPayments = () => {
    setIsNewPayments(true);
    setIsPaymentHistory(false);
  };

  return (
    <section className="relative">
      <div className="md:flex items-center justify-between">
        <ul className="flex items-center gap-2 md:gap-6">
          <li
            className={`hover:cursor-pointer relative`}
            onClick={showNewPayments}
          >
            <p
              className={`${
                isNewPayments ? "text-[#2D7F48]" : "text-black"
              } inter-normal text-sm md:text-base`}
            >
              Recent Payments
            </p>
            {isNewPayments && (
              <span className="block h-[2px] w-full mx-auto mt-1.5 bg-[#2D7F48] absolute top-6"></span>
            )}
          </li>
          <li
            className={`hover:cursor-pointer relative`}
            onClick={showPaymentHistory}
          >
            <p
              className={`${
                isPaymentHistory ? "text-[#2D7F48]" : "text-black"
              } inter-normal text-sm md:text-base`}
            >
              Payment History
            </p>
            {isPaymentHistory && (
              <span className="block h-[2px] w-full mx-auto mt-1.5 bg-[#2D7F48] absolute top-6"></span>
            )}
          </li>
        </ul>
        <span className="block h-[1px] w-full mx-auto my-3 bg-[#C3C3C3] md:hidden"></span>
      </div>
      <span className="md:block h-[1px] w-full mx-auto my-2 bg-[#C3C3C3] hidden"></span>
      {/* Inspectors */}
      {isNewPayments && <NewPayments />}
      {/* New Signups */}
      {isPaymentHistory && <PaymentHistory />}
      {/* <div className="pt-5 hidden md:block">
        <PaginationComponent />
      </div> */}
    </section>
  );
};

export default UserPayments;
