import Section from "./Section";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function VideoCarousel() {
  return (
    <Section>
      <h3 className="font-semibold mb-4 text-lg">
        Activities & Learning Moments
      </h3>

      <Swiper spaceBetween={16} slidesPerView={1}>
        {[1, 2].map((i) => (
          <SwiperSlide key={i}>
            <video
              autoPlay
              muted
              loop
              className="rounded w-full h-56 md:h-72 bg-black"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}
