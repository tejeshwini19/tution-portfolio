import Section from "./Section";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function ImageCarousel() {
  return (
    <Section>
      <h3 className="font-semibold mb-4 text-lg">Academy Moments</h3>

      <Swiper
        spaceBetween={16}
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,     // 2.5 seconds per slide
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {[1, 2, 3].map((i) => (
          <SwiperSlide key={i}>
            <div className="h-56 md:h-72 bg-slate-200 rounded flex items-center justify-center">
              Image {i}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}
