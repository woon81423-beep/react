import { useState } from "react";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [add, setAdd] = useState(0);

  return (
    <>
      <h1>숫자 세기</h1>
      <h2>{add}</h2>
      <button
        onClick={() => {
          setAdd(add + 1);
        }}
      >
        증가
      </button>
      <button
        onClick={() => {
          setAdd(add - 1);
        }}
      >
        감소
      </button>
      <button
        onClick={() => {
          setAdd(0);
        }}
      >
        초기화
      </button>
    </>
  );
}

export default App;
