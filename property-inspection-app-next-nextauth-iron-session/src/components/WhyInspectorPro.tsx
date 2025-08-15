import { reasons } from "../constants/data";

export const WhyInspectorPro = () => {
  return (
    <div className="w-full mt-12">
      <div className="w-[85%] mx-auto">
        <h2 className="inter-bold text-center text-lg md:text-xl text-black">
          Why InspectorPro?
        </h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 place-content-center mt-12 w-full">
          {reasons.slice(0, 3).map((reason, index) => {
            const { icon, title, text } = reason;
            return (
              <article
                key={index}
                className="w-[90%] mx-auto md:w-[390px] h-auto p-3 text-center"
              >
                <div className="w-20 mx-auto h-20 bg-[#2D7F48] rounded-full flex justify-center items-center">
                  <span>
                    <img className="w-full h-full" src={`/${icon}`} alt="" />
                  </span>
                </div>
                <h2 className="text-base md:text-xl text-black inter-bold py-4">
                  {title}
                </h2>
                <p className="inter-normal text-black text-sm md:text-base">
                  {text}
                </p>
              </article>
            );
          })}
        </div>
        <div className="flex flex-col xl:flex-row gap-6 pt-6 w-fit mx-auto">
          {reasons.slice(3, reasons.length + 1).map((reason, index) => {
            const { icon, title, text } = reason;
            return (
              <article
                key={index}
                className="w-[90%] mx-auto md:w-[390px] h-auto text-center"
              >
                <div className="w-20 mx-auto h-20 bg-[#2D7F48] rounded-full flex justify-center items-center">
                  <span>
                    <img className="w-full h-full" src={`/${icon}`} alt="" />
                  </span>
                </div>
                <h2 className="text-base md:text-xl text-black inter-bold py-4 w-full md:w-3/4 mx-auto">
                  {title}
                </h2>
                <p className="inter-normal text-black text-sm md:text-base">
                  {text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
