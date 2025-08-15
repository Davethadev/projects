import Image from "next/image";

export const AboutUs = () => {
  return (
    <div className="w-[85%] mx-auto">
      <h2 className="inter-bold text-center text-lg md:text-xl text-black pt-8">
        About Us
      </h2>
      <div className="flex gap-4 w-full h-auto mt-12">
        <div className="w-[50%] h-full hidden md:block">
          {/* <Image
            width={400}
            height={400}
            className="w-full"
            src="/pro_inspect_logo_green.png"
            alt=""
          /> */}
          <img src="/INP8.jpg" alt="" className="w-full" />
        </div>
        <p className="w-full md:w-[50%] h-full inter-normal text-black text-sm md:text-base text-justify">
          InspectorPro is Nigeria&apos;s premier real estate inspection service.
          We operate with the core belief that the value of real estate is
          unnecessarily depreciated due to a lack of maintenance resulting from
          the absence of regular inspections. In Nigeria, real estate assets
          often deteriorate too quickly, leading to the premature necessity of
          demolition and rebuilding. Even when properties are not rebuilt,
          significant amounts of money are spent on renovations-expenses that
          regular inspections and consistent maintenance could have prevented.
          Our mission at Inspector Pro is to reverse this trend by providing
          comprehensive and regular inspection services to ensure the longevity
          and value of your property investments.
        </p>
      </div>
    </div>
  );
};
