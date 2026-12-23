import { Link } from "react-router-dom";
import "../App.css";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbed } from "@fortawesome/free-solid-svg-icons";
//이미지
import banner from "../img/banner.png";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./styles.css";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
//이미지
import close from "../img/close.png";
import close05 from "../img/close05.png";
import close02 from "../img/close02.png";
import close03 from "../img/close03.png";
import close04 from "../img/close04.png";
//
function Close({ dog }) {
  const items = dog.filter((item) => item.category === "옷");
  //스와이퍼
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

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
        <div className="slidetxt">
          <h2>시선을 사로잡는 데일리 스타일, 반려견 어패럴</h2>
          <h6>니트·후디·퀼팅 자켓까지 계절과 무드에 맞춘 핏</h6>
        </div>
        <SwiperSlide>
          <img src={close} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={close05} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={close02} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={close03} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={close04} alt="메인 비주얼" />
        </SwiperSlide>
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>

      <div className="banner_out">
        <img className="banner" src={banner}></img>
        <h2>아우터</h2>
      </div>

      <div className="dog">
        {items.map((item) => (
          <Link to={`/detail/${item.id}`} className="view">
            <div className="imgBox">
              <img src={item.img} alt={item.name} />
            </div>
            <h5 className="name">{item.name}</h5>
            <p className="price">{item.price}원</p>
            <p className="sale">할인가 : {item.sale}원</p>
            <p className="shipping">
              <FontAwesomeIcon icon={faCartFlatbed} /> {item.shipping}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Close;
