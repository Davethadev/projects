"use client";

import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { reviews } from "../constants/data";

export const Reviews = () => {
  return (
    <div className="w-[85%] mx-auto">
      <h2 className="text-center text-lg md:text-xl text-black inter-bold pt-8">
        What are Our Customers saying
      </h2>
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation
        autoplay
        breakpoints={{
          1024: {
            slidesPerView: 2,
          },
        }}
      >
        {reviews.map((review, index) => {
          const { avatar, text, rating, role, name } = review;
          return (
            <SwiperSlide key={index} className="py-16">
              <article className="bg-white p-8 rounded-md">
                <div className="flex items-center gap-6">
                  <div className="w-[90px] h-[90px]">
                    <img src={`/${avatar}`} alt="" className="w-full h-full" />
                  </div>
                  <div>
                    <p className="inter-bold text-black">{name}</p>
                    <p className="py-1 inter-normal text-black text-sm md:text-base">
                      {role}
                    </p>
                    <div className="w-[136px] h-[24px]">
                      <img
                        src={`/${rating}`}
                        alt=""
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                <p className="pt-4 inter-normal text-black text-sm md:text-base">
                  {text}
                </p>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};
