"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/thumbs";

interface Image {
  id: string;
  url: string;
}

export default function ProductImageGallery({ images }: { images: Image[] }) {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  return (
    <div>
      {/* Main Image Slider */}
      <Swiper
        modules={[Thumbs]}
        thumbs={{ swiper: thumbsSwiper }}
        className="mb-4"
      >
        {images.map((img) => (
          <SwiperSlide key={img.id}>
            <img
              src={img.url}
              className="w-full h-[450px] object-cover rounded-xl"
              alt=""
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail Slider */}
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
      >
        {images.map((img) => (
          <SwiperSlide key={img.id}>
            <img
              src={img.url}
              className="w-full h-24 object-cover rounded-lg cursor-pointer border"
              alt=""
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
