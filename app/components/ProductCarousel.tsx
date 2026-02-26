"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";   // ✅ IMPORTANT

import { Navigation, Autoplay, Pagination } from "swiper/modules";
import AddToCartButton from "@/app/components/AddToCartButton";

export default function ProductCarousel({ products }: any) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Featured Products
      </h2>

      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        spaceBetween={20}
        loop={true}                       // ✅ Infinite scroll
        navigation
        pagination={{ clickable: true }}  // ✅ Dot navigation

        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {products?.map((product: any) => (
          <SwiperSlide key={product.id}>
            <div className="bg-white rounded-xl productshadow1 p-5 flex flex-col">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-56 object-cover rounded-lg mb-4"
                />
              )}

              <h3 className="text-lg font-semibold mb-2">
                <Link
                  href={`/product/${product.handle}`}
                  className="text-blue-600 hover:underline"
                >
                  {product.title}
                </Link>
              </h3>

              <p className="text-gray-600 text-sm mb-4 flex-grow">
                {product.description?.slice(0, 80)}...
              </p>

              {product.variantId && (
                <AddToCartButton variantId={product.variantId} />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}