import { useState } from "react";
function Sub2() {
  const [name, setName] = useState("리액트");

  return (
    <>
      <p>여기는 {name == true ? "리액트" : "자바스크립트"} 배우는 중</p>
      <button
        onClick={() => {
          setName (!name);
        }}
      >
        Click
      </button>
    </>
  );
}
export default Sub2;
