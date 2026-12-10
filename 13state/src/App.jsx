import { useState } from "react";
import Login from "./com/Login"
import "./App.css";

function App() {
  const [count, setCount] = useState(true);

  return (
    <>
      <h1>좋아요 기능</h1>
      <p className={count ? "on" : "no"}>
        {count ? "좋아요를 눌렀습니다 ♡" : "좋아요를 취소했습니다"}
      </p>
      <button className={count ? "on" : "off"}
        onClick={() => {
          setCount(!count);
        }}
      >
        {count ? "좋아요 취소" : "좋아요 누르기"}
      </button>

      < Login/>
    </>
  );
}

export default App;
