import Menu from "./Menu";
import Best from "./Best";
import "../App.css";
import { useState } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";

// Import Swiper styles
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./styles.css";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
//이미지
import visual from "../img/visual.png";
import visual01 from "../img/visual01.png";
import visual02 from "../img/visual02.png";
import visual03 from "../img/visual03.png";
import visual04 from "../img/visual04.png";
import ba from "../img/ba.png";
import ba01 from "../img/ba01.png";
import ba02 from "../img/ba02.png";

//이미지
import banner00 from "../img/banner00.png";
//
function All({ dog }) {
  //스와이퍼
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  //배너
  const banner = [ba, ba01, ba02];
  // console.log(banner.length); //배너 수량
  // console.log(Math.floor(Math.random())); //랜덤수 생성
  // console.log(banner[1]); //배너 배열의 첫번쨰

  const total = banner.length;
  const random = Math.floor(Math.random() * total);
  // console.log(random);

  const [randomBanner] = useState(banner[random]);

  return (
    <section>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        className="mySwiper"
      >
        <SwiperSlide>
          
          <div className="slidetxt">
            <h2>우리 집의 가장 행복한 공간, 반려견 라이프스타일 컬렉션</h2>
            <h6>쿠션·하네스·노즈워크까지 하루를 채우는 필수 아이템</h6>
          </div>
          <img src={visual} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="slidetxt">
            <h2>햇살 가득한 산책길을 위한 아웃도어 기어</h2>
            <h6>가벼운 하네스, 휴대용 급수기, 방수 재킷으로 더 멀리</h6>
          </div>
          <img src={visual01} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="slidetxt">
            <h2>매일의 한 끼를 건강하게, 키친 & 푸드 셀렉션</h2>
            <h6>원목 식기부터 영양 간식, 슬로우 피더까지 한자리에</h6>
          </div>
          <img src={visual02} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="slidetxt">
            <h2>목욕 시간이 기다려지는 스파 & 그루밍 케어</h2>
            <h6>저자극 샴푸, 극세사 타월, 빗질 도구로 산뜻한 마무리</h6>
          </div>
          <img src={visual03} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="slidetxt">
            <h2>구름 위를 걷는 듯한 포근한 휴식</h2>
            <h6>관절을 지켜주는 스텝과 폭신한 쿠션·하우스 모음</h6>
          </div>
          <img src={visual04} alt="메인 비주얼" />
        </SwiperSlide>
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
      <Best />
      <div className="banner_out">
        <img className="banner" src={randomBanner}></img>
        <h2>전체상품</h2>
      </div>
      <ul className="dog">
        {dog.map((item) => (
          <Menu item={item} key={item.id} />
        ))}
      </ul>
    </section>
  );
}
export default All;
