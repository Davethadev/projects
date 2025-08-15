import { stats } from "../constants/data";

export const Stats = () => {
  return (
    <div className="w-full mt-2 md:mt-12 bg-[#C0D9C8]">
      <div className="flex items-center justify-center gap-4 md:gap-0 md:justify-between w-full md:w-[70%] mx-auto h-auto md:h-[206px] py-4 md:py-0">
        {stats.map((stat, index) => {
          const { amount, title } = stat;
          return (
            <article
              key={index}
              className="text-center text-black grid grid-cols-1 gap-1 md:gap-3 place-content-center"
            >
              <p className="text-lg lg:text-5xl text-black inter-normal">
                {amount}
              </p>
              <p className="inter-normal text-[12px] md:text-base">{title}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
};
