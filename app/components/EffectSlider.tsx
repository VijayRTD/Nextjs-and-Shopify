"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectFade,
  EffectCoverflow,
  EffectCube,
  EffectCards,
  Autoplay,
  Pagination,
  Navigation,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-cube";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function EffectSlider() {
  return (
    <div className="w-full mx-auto">
      <Swiper
        effect="coverflow"   // 👈 Yaha effect change kar sakte ho
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 2000 }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[
          EffectFade,
          EffectCoverflow,
          EffectCube,
          EffectCards,
          Autoplay,
          Pagination,
          Navigation,
        ]}
        className="w-full h-[500px]"
      >
        <SwiperSlide>
          <img src="/images/slider1.png" className="w-full h-full object-cover" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/slider2.png" className="w-full h-full object-cover" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/slider3.jpg" className="w-full h-full object-cover" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
