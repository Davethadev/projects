import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <div
      className="hero min-h-[90vh]"
      style={{
        backgroundImage:
          "url(https://www.performancesuretybonds.com/blog/wp-content/uploads/2020/11/What-is-home-inspector-bond.jpg)",
      }}
    >
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-center text-neutral-content mx-auto">
        <div className="max-w-lg mx-auto">
          <h1 className="text-4xl leading-tight text-white inter-boldest">
            Maintain The Value of Your Real Estate
          </h1>
          <p className="text-lg md:text-xl text-white inter-normal pt-1">
            Sign Up or Sign In to Request <br /> Inspection
          </p>
          <Link to={"/login"}>
            <button className="bg-[#174024] px-6 py-2 mt-8 rounded text-white text-sm inter-normal">
              Schedule Inspection
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
