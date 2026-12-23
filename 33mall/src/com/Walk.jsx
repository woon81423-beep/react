import { Link } from "react-router-dom";
import "../App.css";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbed } from "@fortawesome/free-solid-svg-icons";
//이미지
import banner01 from "../img/banner01.png";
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
import walk from "../img/walk.png";
import walk01 from "../img/walk01.png";
import walk02 from "../img/walk02.png";

//

function Walk({ dog }) {
  const items = dog.filter((item) => item.category === "산책");
  //스와이퍼
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  //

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
          <h2>가벼운 발걸음을 만드는 아웃도어 기어</h2>
          <h6>하네스·리드줄·보틀·파우치 디테일을 담은 산책 라인</h6>
        </div>
        <SwiperSlide>
          <img src={walk} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={walk01} alt="메인 비주얼" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={walk02} alt="메인 비주얼" />
        </SwiperSlide>

        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
      <div className="banner_out">
        <img className="banner" src={banner01}></img>
        <h2>산책용품</h2>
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

export default Walk;
