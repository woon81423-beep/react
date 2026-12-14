import "./App.css";

import data from "./data";

import Menu from "./com/Menu";

import { useState } from "react";

function App() {
  // const products = [

  //   { id: 1, name: "아메리카노", price: 3500, category: "커피", src : "https://image.istarbucks.co.kr/upload/store/skuimg/2024/09/[9200000005514]_20240919154516963.jpg" },

  //   { id: 2, name: "카페라떼", price: 5500, category: "커피" ,src : "https://image.istarbucks.co.kr/upload/store/skuimg/2025/10/[9200000006343]_20251029141705796.jpg"},

  //   { id: 3, name: "초코케이크", price: 2500, category: "디저트" ,src : "https://image.istarbucks.co.kr/upload/store/skuimg/2026/10/[9300000006287]_20261029162310671.jpg" },

  //   { id: 4, name: "치즈케이크", price: 3500, category: "디저트" ,src : "https://image.istarbucks.co.kr/upload/store/skuimg/2026/11/[9300000004969]_20261106134711628.jpg"},

  // ];

  const [list, setList] = useState("전체");

  let items = [];

  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((item) => {
      // console.log(item)

      return item.category == list;
    });

    // console.log(itmes)
  }

  return (
    <div>
      <h2>카페 메뉴</h2>

      <button
        onClick={() => {
          setList("전체");

          // console.log(list)
        }}
      >
        전체
      </button>

      <button
        onClick={() => {
          setList("커피");

          // console.log(list)
        }}
      >
        커피
      </button>

      <button
        onClick={() => {
          setList("디저트");

          // console.log(list)
        }}
      >
        디저트
      </button>

      <div className="coffee">
        {items.map((item) => {
          return <Menu item={item} key={item.id} />;
        })}
      </div>
    </div>
  );
}

export default App;
