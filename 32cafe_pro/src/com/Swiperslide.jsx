// 스와이퍼
import { Virtual, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// 스와이퍼 CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

function Swiperslide() {
  return (
    <Swiper
      modules={[Virtual, Navigation, Pagination]}
      onSwiper={setSwiperRef}
      slidesPerView={3}
      centeredSlides={true}
      spaceBetween={30}
      pagination={{
        type: "fraction",
      }}
      navigation={true}
      virtual
    >
      {slides.map((slideContent, index) => (
        <SwiperSlide key={index} virtualIndex={index}>
          <img src={slideContent} alt={`카페 메뉴 ${index + 1}`} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
export default Swiperslide;
