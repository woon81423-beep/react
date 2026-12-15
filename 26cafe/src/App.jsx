import "./App.css";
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
      // console.log(item)

      return item.category == list;
    });

    // console.log(itmes)
  }
  const stu = items.filter((item) => item.name.includes(search));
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
    </div>
  );
}

export default App;
