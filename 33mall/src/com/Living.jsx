import { Link } from "react-router-dom";
import "../App.css";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbed } from "@fortawesome/free-solid-svg-icons";
//이미지
import banner02 from "../img/banner02.png";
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
import living from "../img/living.png";
import living01 from "../img/living01.png";
import living02 from "../img/living02.png";
import living03 from "../img/living03.png";
import living04 from "../img/living04.png";
//
function Living({ dog }) {
  //스와이퍼
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

  //
  const items = dog.filter((item) => item.category === "리빙");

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
        {" "}
        <div className="slidetxt">
          <h2>우리 집의 가장 행복한 공간, 반려견 리빙 컬렉션</h2>
          <h6>베드·식기·스텝·티피까지 일상이 머무는 홈 아이템</h6>
        </div>
        <SwiperSlide>
          <img src={living} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={living01} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={living02} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={living03} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={living04} alt="메인 비주얼" />
        </SwiperSlide>
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
      <div className="banner_out">
        <img className="banner" src={banner02}></img>
        <h2>리빙용품</h2>
      </div>

      <div className="dog">
        {items.map((item) => (
          <Link to={`/detail/${item.id}`} className="view">
            <div className="imgBox">
              <img src={item.img} />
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

export default Living;
