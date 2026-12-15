import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const students = [
    { id: 1, name: "홍길동", age: 20 },
    { id: 2, name: "mbc", age: 21 },
    { id: 3, name: "김김김", age: 27 },
    { id: 4, name: "이이이", age: 30 },
    { id: 5, name: "박박박", age: 35 },
  ];
  const stu = students.filter((list) => list.name.includes(search));

  return (
    <>
      <h2>학생이름</h2>
      <input
        value={search}
        placeholder="학생이름"
        onChange={(e) => {
          return setSearch(e.target.value);
        }}
      ></input>
      {stu.map((list, i) => {
        return (
          <p key={i}>
            이름:{list.name} / 나이:{list.age}
          </p>
        );
      })}
    </>
  );
}

export default App;
