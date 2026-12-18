import { Routes, Route, Link } from "react-router-dom";

import All from "./com/All";
import Banner02 from "./com/Banner02";
import Banner from "./com/Banner";

import "./App.css";
//폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faMugHot,
  faCakeCandles,
  faWhiskeyGlass,
} from "@fortawesome/free-solid-svg-icons";
import { faJava } from "@fortawesome/free-brands-svg-icons";
//스와이퍼
import React, { useRef } from "react";
import { Virtual, Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./styles.css";
//
import data from "./data";
import Menu from "./com/Menu";
import Detail from "./com/Detail";
import { useState } from "react";
import slides from "./slides";
////

function App() {
  //top메뉴

  //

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

  const slideTo = (index) => {
    swiperRef.slideTo(index - 1, 0);
  };

  return (
    <div>
      <div className="logo_menu">
        <h1>
          <Link
            to="/"
            onClick={() => {
              setList("전체");
              setSearch("");
            }}
          >
            <img src="/img/logo.png" />
          </Link>
        </h1>
        <ul className="logo">
          <li>
            <Link
              to="/coffee"
              onClick={() => {
                setList("커피");
                setSearch("");
              }}
            >
              커피
            </Link>
          </li>
          <li>
            <Link
              to="/coffee"
              onClick={() => {
                setList("블렌디드");
                setSearch("");
              }}
            >
              블렌디드
            </Link>
          </li>

          <li>
            <Link
              to="/desert"
              onClick={() => {
                setList("디저트");
                setSearch("");
              }}
            >
              디저트
            </Link>
          </li>
        </ul>
      </div>

      <h2>
       Drip & Co.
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
          setList("블렌디드");
          setSearch("");
          // console.log(list)
        }}
      >
        <FontAwesomeIcon icon={faWhiskeyGlass} />
        블렌디드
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
      <div className="menu">
        <input
          type="text"
          className="form-control"
          id="usr"
          value={search}
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
          placeholder="음료 이름을 검색하세요"
        ></input>
      </div>

      <Routes>
        <Route path="/" element={<All stu={stu} />} />
        <Route path="/coffee" element={<All stu={stu} />} />
        <Route path="/desert" element={<All stu={stu} />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>

      <Banner />
      <Swiper
        modules={[Virtual, Navigation, Pagination, Autoplay]}
        onSwiper={setSwiperRef}
        slidesPerView={3}
        centeredSlides={true}
        spaceBetween={30}
        pagination={{
          type: "fraction",
        }}
        navigation={true}
        virtual
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        rewind={true}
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

      <Banner02 />
    </div>
  );
}

export default App;
