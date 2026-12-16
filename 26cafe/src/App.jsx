import "./App.css";
//폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faMugHot,
  faCakeCandles,
} from "@fortawesome/free-solid-svg-icons";
import { faJava } from "@fortawesome/free-brands-svg-icons";
//스와이퍼
import React, { useRef } from "react";
import { Virtual, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./styles.css";
//
import data from "./data";
import Menu from "./com/Menu";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [list, setList] = useState("전체");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((item) => {
      return item.category == list;
    });
  }
  const stu = items.filter((item) => item.name.includes(search));

  const [swiperRef, setSwiperRef] = useState(null);
  // Create array with 500 slides
  const [slides, setSlides] = useState([
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261113083317806.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20260303174535350.png",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261113081505425.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261210171429816.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261215163546280.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261201084213827.png",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261127132147870.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261130091115097.jpg",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261014134821897.png",
    "https://image.istarbucks.co.kr/upload/promotion/WEB_THUM_20261118154936717.jpg",
  ]);

  const slideTo = (index) => {
    swiperRef.slideTo(index - 1, 0);
  };

  return (
    <div>
      <h2>
        <FontAwesomeIcon icon={faJava} /> 카페 메뉴
      </h2>

      <button
        onClick={() => {
          setList("전체");
          setSearch("");
        }}
      >
        <FontAwesomeIcon icon={faHouse} />
        전체
      </button>

      <button
        onClick={() => {
          setList("커피");
          setSearch("");
          // console.log(list)
        }}
      >
        <FontAwesomeIcon icon={faMugHot} />
        커피
      </button>

      <button
        onClick={() => {
          setList("디저트");
          setSearch("");
          // console.log(list)
        }}
      >
        <FontAwesomeIcon icon={faCakeCandles} />
        디저트
      </button>
      <div>
        <input
          value={search}
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
          placeholder="음료 이름을 검색하세요"
        ></input>
      </div>

      <div className="coffee">
        {stu.map((item) => {
          return <Menu item={item} key={item.id} />;
        })}
      </div>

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

      <p className="append-buttons">
        <button onClick={() => slideTo(1)} className="prepend-slide">
          첫페이지
        </button>
        <button onClick={() => slideTo(5)} className="slide-250">
          중간페이지
        </button>
        <button onClick={() => slideTo(10)} className="slide-500">
          마지막페이지
        </button>
      </p>
    </div>
  );
}

export default App;
