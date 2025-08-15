import Swal from "sweetalert2";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RequestForm from "../components/RequestForm";

const PaymentSuccessful = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      title: "Payment successful!",
      text: "You have successfully completed payment for your inspection request",
      icon: "success",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "Go to Inspections",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/inspection");
      }
    });
  }, []);
  return (
    <section className="relative">
      <span className="block h-[1px] w-full mx-auto mb-8 bg-[#C3C3C3]"></span>
      <div>
        <RequestForm />
      </div>
    </section>
  );
};

export default PaymentSuccessful;
