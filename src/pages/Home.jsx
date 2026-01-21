import Hero from "../components/Hero";
import HighlightCards from "../components/HighlightCards";
import ImageCarousel from "../components/ImageCarousel";
import WhyUs from "../components/WhyUs";
import VideoCarousel from "../components/VideoCarousel";
import CoursesTabs from "../components/CoursesTabs";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <HighlightCards />
      <ImageCarousel />
      <WhyUs />
      <VideoCarousel />
      <CoursesTabs preview />
      <CTASection />
    </>
  );
}
