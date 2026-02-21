"use client";

import useEmblaCarousel from "embla-carousel-react";

export default function Slider() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="overflow-hidden w-full" ref={emblaRef}>
      <div className="flex">
        <div className="flex-[0_0_100%]">
          <img src="/images/slider1.png" className="w-full h-[500px] object-cover" />
        </div>
        <div className="flex-[0_0_100%]">
          <img src="/images/slider2.png" className="w-full h-[500px] object-cover" />
        </div>
        <div className="flex-[0_0_100%]">
          <img src="/images/slider3.jpg" className="w-full h-[500px] object-cover" />
        </div>
      </div>
    </div>
  );
}
