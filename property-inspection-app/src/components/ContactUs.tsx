export const ContactUs = () => {
  return (
    <div className="w-[85%] mx-auto">
      <h2 className="inter-bold text-center text-lg md:text-xl text-black pt-8">
        Contact Us
      </h2>
      <div className="w-full pt-5 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 place-content-between place-items-start w-full md:w-1/2 mx-auto">
          <ul className="space-y-5">
            <li className="flex items-center gap-2">
              <span>
                <img src="/telephone.svg" alt="" className="h-8 w-8" />
              </span>
              <a
                href="tel:+234 701 234 4567"
                className="inter-normal text-black text-sm"
              >
                +234 701 234 4567
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>
                <img src="/mail.svg" alt="" className="h-8 w-8" />
              </span>
              <a
                href="mailto:inspectpro@gmail.com"
                className="inter-normal text-black text-sm"
              >
                inspectpro@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2 inter-normal text-black text-sm">
              <span>
                <img src="/contact-location.svg" alt="" className="h-8 w-8" />
              </span>
              Lorem ipsum dolor sit amet consectetur. <br /> Euismod orci arcu
              sed enim purus .
            </li>
          </ul>
          <ul className="space-y-0 md:space-y-5 flex flex-row md:flex-col justify-center items-center md:items-start w-full mt-12 md:ml-24 md:mt-0 gap-4 md:gap-0">
            <li className="md:flex items-center gap-2">
              <span>
                <img src="/instagram-filled.svg" alt="" className="h-8 w-8" />
              </span>
              <small className="hidden md:block inter-normal text-black text-sm">
                @loremipsum
              </small>
            </li>
            <li className="md:flex items-center gap-2">
              <span>
                <img src="/fa_facebook.svg" alt="" className="h-8 w-8" />
              </span>
              <small className="hidden md:block inter-normal text-black text-sm">
                @loremipsum
              </small>
            </li>
            <li className="flex items-center gap-2">
              <span>
                <img src="/icons_x.svg" alt="" className="h-8 w-8" />
              </span>
              <small className="hidden md:block inter-normal text-black text-sm">
                @Inspectorprong
              </small>
            </li>
            <li className="flex items-center gap-2">
              <span className="border-[1px] border-[#2D7F48] rounded-full h-8 w-8 p-2">
                <img src="/icon_linkedin.svg" alt="" className="w-full" />
              </span>
              <small className="hidden md:block inter-normal text-black text-sm">
                @Inspectorpro
              </small>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
