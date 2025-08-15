import { LoginForm } from "@/components/LoginForm";

const Login = () => {
  return (
    <main className="w-full bg-white h-screen flex justify-center items-center">
      <div className="w-[35%]">
        <h1 className="text-2xl text-center open-sans-bold mt-4">Welcome</h1>
        <small className="open-sans-normal text-xs text-center text-gray-500 my-4 block">
          Login as admin to access system features
        </small>
        <LoginForm />
      </div>
    </main>
  );
};

export default Login;
