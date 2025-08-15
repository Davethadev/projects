import { Toaster } from "react-hot-toast";
import RegistrationForm from "../../components/RegistrationForm";

const SignUp = () => {
  return (
    <main className="w-full min-h-screen bg-white">
      <Toaster position="top-right" />
      <div className="md:w-[80%] px-6 md:px-0 mx-auto">
        <h1 className="text-3xl text-black inter-bold py-4">Welcome</h1>
        <p className="inter-normal text-black">
          Welcome to Inspector Pro. Maintaining Value. Please register with your
          right information.
        </p>
        <RegistrationForm />
      </div>
    </main>
  );
};

export default SignUp;
