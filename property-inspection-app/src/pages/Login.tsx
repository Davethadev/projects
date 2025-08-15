import LoginForm from "../components/LoginForm";

const Login = () => {
  return (
    <main className="w-full bg-white h-screen">
      <div className="w-full md:w-[457px] mx-auto px-6 md:px-0 pb-6 pt-20">
        <h1 className="text-3xl text-black inter-bold py-4">Welcome</h1>
        <p className="inter-normal text-black">
          Welcome to Inspector Pro. Maintaining Value. Please sign in with your
          right information.
        </p>
        <LoginForm />
      </div>
    </main>
  );
};

export default Login;
